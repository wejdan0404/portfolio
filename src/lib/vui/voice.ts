/* Voice input and output for the drive-thru assistant (browser only).
   Timeouts come from the VUI specification (p.18): end of speech 1.5 s, no speech 10 s, too much speech 7 s.
   Barge-in is enabled in the specification (p.17); here it works by voice (with an echo filter, because
   the microphone also hears the assistant) and by touching the orb.
   Speech recognition is the browser's own Web Speech API, standing in for the engine named in the spec. */
import { norm, type Lang } from "./engine";

export const END_OF_SPEECH_MS = 1500;
export const NO_SPEECH_MS = 10000;
export const TOO_MUCH_SPEECH_MS = 7000;

export type VoiceState = "idle" | "speaking" | "listening" | "hearing" | "paused";
/** "needs-tap": the browser only opens the microphone from a tap, so each turn starts with one. */
export type MicProblem = "denied" | "unsupported" | "network" | "no-mic" | "needs-tap";

export interface VoiceHooks {
  state(s: VoiceState): void;
  interim(text: string): void;
  utterance(text: string, meta: { long: boolean; bargedIn: boolean }): void;
  noSpeech(): void;
  bargeIn(): void;
  /** Milliseconds for the live timeline; -1 means that clock is not running. */
  clock(c: { silence: number; speech: number; gap: number }): void;
  micProblem(kind: MicProblem): void;
  micLive(on: boolean): void;
}

export interface VoiceOptions {
  lang: Lang;
  /** The driver may cut in while the assistant speaks. */
  bargeIn: boolean;
  /** Cut in by voice (needs the microphone open while the assistant speaks). */
  voiceBargeIn: boolean;
  /** Read replies out loud. */
  speak: boolean;
  /** Use the microphone. */
  mic: boolean;
}

/* Minimal typings: the Web Speech recognition API is not in TypeScript's DOM library. */
interface RecAlternative { transcript: string }
interface RecResult { readonly length: number; isFinal: boolean; [i: number]: RecAlternative }
interface RecEvent { resultIndex: number; results: { readonly length: number; [i: number]: RecResult } }
interface RecErrorEvent { error: string }
interface Recognition {
  lang: string; continuous: boolean; interimResults: boolean; maxAlternatives: number;
  onstart: (() => void) | null; onend: (() => void) | null;
  onresult: ((e: RecEvent) => void) | null; onerror: ((e: RecErrorEvent) => void) | null;
  start(): void; stop(): void; abort(): void;
}
type RecognitionCtor = new () => Recognition;

function recognitionCtor(): RecognitionCtor | undefined {
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}
export const micSupported = () => typeof window !== "undefined" && !!recognitionCtor();
export const ttsSupported = () => typeof window !== "undefined" && "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
export const isTouchDevice = () =>
  typeof window !== "undefined" && (window.matchMedia("(pointer: coarse)").matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent));

export class VoiceIO {
  state: VoiceState = "idle";
  opts: VoiceOptions;
  private hooks: VoiceHooks;
  private rec: Recognition | null = null;
  private recRunning = false;
  private wantRec = false;
  private restarts: number[] = [];
  private parts: string[] = [];
  private session = "";
  private lastHeardText = "";
  private prompt = new Set<string>();
  private audible = false;
  private bargedIn = false;
  private speechStart = 0;
  private lastHeard = 0;
  private silenceStart = 0;
  private silenceHeld = false;
  private ticker = 0;
  private speakTimer = 0;
  private voice: SpeechSynthesisVoice | null = null;
  private disposed = false;
  private everStarted = false;
  private dropSession = false;
  /** Tap-to-talk: the microphone opens only from a tap on the orb. */
  tapMode = false;

  constructor(opts: VoiceOptions, hooks: VoiceHooks) {
    this.opts = opts;
    this.hooks = hooks;
    this.pickVoice();
    if (ttsSupported()) window.speechSynthesis.addEventListener?.("voiceschanged", this.pickVoice);
    this.ticker = window.setInterval(() => this.tick(), 100);
  }

  /** True once the microphone has opened at least once. */
  get micOpened(): boolean { return this.everStarted; }
  /** True when replies can actually be heard on this device. */
  get hasVoice(): boolean { return !!this.voice; }

  private pickVoice = (): void => {
    if (!ttsSupported()) return;
    const want = this.opts.lang === "ar" ? "ar" : "en";
    const all = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(want));
    const prefer = this.opts.lang === "ar" ? ["ar-sa", "ar_sa"] : ["en-us", "en_us", "en-gb", "en_gb"];
    this.voice = all.find((v) => prefer.some((p) => v.lang.toLowerCase().startsWith(p))) ?? all[0] ?? null;
  };

  /** Call from a tap: unlocks audio on phones and asks for the microphone while the gesture is fresh. */
  unlock(): void {
    if (ttsSupported()) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(" ");
        u.volume = 0;
        window.speechSynthesis.speak(u);
      } catch { /* audio stays locked; replies still show as text */ }
    }
    this.pickVoice();
    // with voice barge-in the microphone stays open during the greeting, so open it while the tap is fresh
    if (this.opts.mic && micSupported() && this.opts.bargeIn && this.opts.voiceBargeIn) this.startRec();
  }

  /** A tap on the orb opens the microphone (tap-to-talk, or after the browser refused to open it by itself). */
  tapToTalk(): void {
    if (!micSupported()) return;
    this.opts.mic = true;
    this.fromTap = true;
    if (this.state !== "listening" && this.state !== "hearing") { this.silenceStart = performance.now(); this.setState("listening"); }
    this.startRec();
  }
  private fromTap = false;

  /** Speak a reply, then hand the turn to the driver (or stop, for the last line of an order). */
  say(text: string, listenAfter = true): void {
    if (this.disposed) return;
    this.stopSpeaking();
    this.listenAfter = listenAfter;
    this.bargedIn = false;
    this.resetBuffers();
    this.prompt = new Set(norm(text).split(" "));
    this.setState("speaking");
    this.hooks.clock({ silence: -1, speech: -1, gap: -1 });

    const micDuringSpeech = listenAfter && !this.tapMode && this.opts.mic && this.opts.bargeIn && this.opts.voiceBargeIn;
    if (micDuringSpeech) this.startRec(); else this.stopRec();

    this.audible = false;
    const estimate = Math.min(15000, Math.max(1500, text.length * 90));
    if (this.opts.speak && this.voice && ttsSupported()) {
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.voice = this.voice;
        u.lang = this.voice.lang;
        u.rate = 1;
        u.onend = () => this.finishSpeaking(u);
        u.onerror = () => this.finishSpeaking(u);
        this.current = u;
        this.audible = true;
        window.speechSynthesis.speak(u);
        this.speakTimer = window.setTimeout(() => this.finishSpeaking(u), estimate + 2500);
        return;
      } catch { this.audible = false; }
    }
    // no voice on this device: keep the rhythm of speech so barge-in and timeouts still make sense
    const token = {};
    this.current = token;
    this.speakTimer = window.setTimeout(() => this.finishSpeaking(token), Math.min(5000, Math.max(900, text.length * 55)));
  }
  private current: object | null = null;
  private listenAfter = true;

  private finishSpeaking(token: object): void {
    if (this.current !== token || this.state !== "speaking") return;
    this.current = null;
    window.clearTimeout(this.speakTimer);
    if (this.listenAfter) this.openTurn();
    else { this.stopRec(); this.resetBuffers(); this.setState("paused"); }
  }

  private stopSpeaking(): void {
    this.current = null;
    window.clearTimeout(this.speakTimer);
    if (ttsSupported()) { try { window.speechSynthesis.cancel(); } catch { /* nothing to cancel */ } }
  }

  /** The driver's turn: listen and start the 10-second silence clock. */
  private openTurn(): void {
    const hadEcho = this.audible && this.recRunning;
    this.resetBuffers();
    this.silenceStart = performance.now();
    this.silenceHeld = false;
    this.setState("listening");
    if (this.opts.mic && !this.tapMode) {
      // what the microphone heard of the assistant must not count as the driver's words
      if (hadEcho) this.restartRec(); else this.startRec();
    }
  }

  /** The driver cuts in by touch (or by typing) while the assistant is speaking. */
  interrupt(): boolean {
    if (this.state !== "speaking" || !this.opts.bargeIn || !this.listenAfter) return false;
    this.stopSpeaking();
    this.bargedIn = true;
    this.hooks.bargeIn();
    this.openTurn();
    return true;
  }

  /** Typed or tapped input takes the turn. Returns whether it cut the assistant off. */
  takeTurn(): boolean {
    const cut = this.state === "speaking";
    if (cut) { this.stopSpeaking(); this.hooks.bargeIn(); }
    this.stopRec();
    this.resetBuffers();
    this.setState("idle");
    this.hooks.clock({ silence: -1, speech: -1, gap: -1 });
    return cut;
  }

  /** While the driver is typing, the silence clock waits. */
  holdSilence(hold: boolean): void {
    this.silenceHeld = hold;
    if (!hold) this.silenceStart = performance.now();
  }

  pause(): void {
    this.stopSpeaking();
    this.stopRec();
    this.resetBuffers();
    this.setState("paused");
    this.hooks.clock({ silence: -1, speech: -1, gap: -1 });
  }

  setMic(on: boolean): void {
    this.opts.mic = on && micSupported();
    if (!this.opts.mic) this.stopRec();
    else if (this.state === "listening" || this.state === "hearing") this.startRec();
  }

  destroy(): void {
    this.disposed = true;
    window.clearInterval(this.ticker);
    this.stopSpeaking();
    this.stopRec();
    if (ttsSupported()) window.speechSynthesis.removeEventListener?.("voiceschanged", this.pickVoice);
  }

  /* ----- clocks ----- */
  private tick(): void {
    const now = performance.now();
    if (this.state === "hearing") {
      const speech = now - this.speechStart, gap = now - this.lastHeard;
      this.hooks.clock({ silence: -1, speech, gap });
      if (speech >= TOO_MUCH_SPEECH_MS) this.commit(true);
      else if (gap >= END_OF_SPEECH_MS) this.commit(false);
    } else if (this.state === "listening") {
      if (this.silenceHeld) { this.silenceStart = now; this.hooks.clock({ silence: 0, speech: -1, gap: -1 }); return; }
      const silence = now - this.silenceStart;
      this.hooks.clock({ silence, speech: -1, gap: -1 });
      if (silence >= NO_SPEECH_MS) {
        this.stopRec();
        this.setState("idle");
        this.hooks.noSpeech();
      }
    }
  }

  private commit(long: boolean): void {
    let text = this.heard();
    if (this.bargedIn && this.audible) text = this.stripEcho(text) || text;
    const bargedIn = this.bargedIn;
    this.stopRec();
    this.resetBuffers();
    this.setState("idle");
    this.hooks.clock({ silence: -1, speech: -1, gap: -1 });
    this.hooks.interim("");
    if (text) this.hooks.utterance(text, { long, bargedIn });
    else this.openTurn();
  }

  private heard(): string {
    return [...this.parts, this.session].join(" ").replace(/\s+/g, " ").trim();
  }
  private resetBuffers(): void { this.parts = []; this.session = ""; this.lastHeardText = ""; }

  /** Words of the assistant's own sentence, picked up by the microphone. */
  private stripEcho(text: string): string {
    const words = text.split(" ");
    let i = 0;
    while (i < words.length && this.prompt.has(norm(words[i]))) i++;
    return words.slice(i).join(" ");
  }
  private isEcho(text: string): boolean {
    const words = norm(text).split(" ").filter(Boolean);
    if (!words.length) return true;
    const own = words.filter((w) => this.prompt.has(w)).length;
    return own / words.length >= 0.6;
  }

  /* ----- recognition ----- */
  private makeRec(): Recognition | null {
    const Ctor = recognitionCtor();
    if (!Ctor) return null;
    const r = new Ctor();
    r.lang = this.opts.lang === "ar" ? "ar-SA" : "en-US";
    r.continuous = !isTouchDevice();
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onstart = () => { this.recRunning = true; this.everStarted = true; this.fromTap = false; this.dropSession = false; this.hooks.micLive(true); };
    r.onend = () => {
      this.recRunning = false;
      this.hooks.micLive(false);
      if (this.session && !this.dropSession) this.parts.push(this.session);
      this.session = "";
      this.dropSession = false;
      if (this.wantRec && !this.disposed) {
        const now = Date.now();
        this.restarts = this.restarts.filter((t) => now - t < 4000);
        if (this.restarts.length >= 8) { this.micFailed("network"); return; }
        this.restarts.push(now);
        window.setTimeout(() => { if (this.wantRec && !this.recRunning) this.startRec(); }, 120);
      }
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        // some phones refuse a microphone that was not opened by a tap: fall back to tap-to-talk once
        if (!this.fromTap && !this.tapMode) { this.tapMode = true; this.wantRec = false; this.hooks.micProblem("needs-tap"); }
        else this.micFailed("denied");
      }
      else if (e.error === "audio-capture") this.micFailed("no-mic");
      else if (e.error === "network") this.micFailed("network");
      // "no-speech" and "aborted" are part of normal turn-taking
    };
    r.onresult = (e) => this.onResult(e);
    return r;
  }

  private onResult(e: RecEvent): void {
    if (this.dropSession) return;
    let text = "";
    for (let i = 0; i < e.results.length; i++) text += `${e.results[i][0].transcript} `;
    this.session = text.replace(/\s+/g, " ").trim();
    let heard = this.heard();
    if (!heard || heard === this.lastHeardText) return;

    if (this.state === "speaking") {
      if (!this.opts.bargeIn || !this.opts.voiceBargeIn) return;
      if (this.audible && this.isEcho(heard)) return;
      // the driver is talking over the assistant: stop and listen
      this.stopSpeaking();
      this.bargedIn = true;
      this.hooks.bargeIn();
      this.speechStart = performance.now();
      this.setState("hearing");
    } else if (this.state === "listening") {
      this.speechStart = performance.now();
      this.setState("hearing");
    } else if (this.state !== "hearing") return;

    if (this.bargedIn && this.audible) {
      const stripped = this.stripEcho(heard);
      if (stripped) heard = stripped;
    }
    this.lastHeardText = this.heard();
    this.lastHeard = performance.now();
    this.hooks.interim(heard);
  }

  private startRec(): void {
    if (!this.opts.mic || this.disposed) return;
    this.wantRec = true;
    if (!this.rec) this.rec = this.makeRec();
    if (!this.rec) { this.micFailed("unsupported"); return; }
    if (this.recRunning) return;
    try { this.rec.start(); } catch { /* already starting */ }
  }
  private stopRec(): void {
    this.wantRec = false;
    if (this.rec && this.recRunning) { this.dropSession = true; try { this.rec.abort(); } catch { this.dropSession = false; } }
  }
  private restartRec(): void {
    if (this.rec && this.recRunning) {
      this.wantRec = true; // onend starts it again with an empty transcript
      this.dropSession = true;
      try { this.rec.abort(); } catch { this.dropSession = false; this.startRec(); }
    } else this.startRec();
  }
  private micFailed(kind: MicProblem): void {
    this.opts.mic = false;
    this.tapMode = false;
    this.wantRec = false;
    try { this.rec?.abort(); } catch { /* not running */ }
    this.hooks.micProblem(kind);
  }

  private setState(s: VoiceState): void {
    if (this.state === s) return;
    this.state = s;
    this.hooks.state(s);
  }
}
