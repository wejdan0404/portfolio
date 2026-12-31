// Contact form (React island). First question: a role, a project or a question. Then name, message and contact
// method; the service type is asked only for a project.
// Sends to the owner-approved Web3Forms endpoint with the public access key and shows success only when the
// server answers { success: true }. Without a key it is a preview: it never claims anything was sent.
// Nothing the visitor types goes into the URL; the only query values read are ?service=<service id>,
// ?level=1|2|3 (from /services/) and ?check=<ids> (from /site-check/), all matched against fixed lists.
import { useEffect, useRef, useState } from "react";
import { iconSvg } from "../../lib/icons";
const Ic = ({ n, s = 18, d }) => <span className="ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(n, s, d ? "icon-dir" : "") }} />;

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 15000;
// An Arabic keyboard types ٠-٩, and a number or address copied from a contact card carries hidden direction marks.
// Both are cleaned here, so they neither block the visitor nor reach the inbox as a broken address.
const clean = (v) => v.replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g, "")
  .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) & 15)).trim();
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isPhone = (v) => { const d = v.replace(/[\s\-()]/g, ""); return /^\+?\d{8,15}$/.test(d); };

export default function ContactForm({ t, email, formKey, privacyHref }) {
  const preview = !formKey;
  const [kind, setKind] = useState(""); // job | project | question
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [level, setLevel] = useState(0); // 1..3 when a level was picked on /services/, else 0
  const [idea, setIdea] = useState("");
  const [method, setMethod] = useState("email"); // email | whatsapp
  const [value, setValue] = useState("");
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed | previewed
  const [ready, setReady] = useState(false); // false until the page script runs; the browser must not submit the form itself
  const lock = useRef(false);
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const liveRef = useRef(null);

  // Arriving from a service button (?service=<id>): it is a project, with that service preselected. Both stay editable.
  useEffect(() => {
    setReady(true);
    const q = new URLSearchParams(location.search);
    const id = q.get("service");
    const picked = id && t.services.find((s) => s.id === id);
    if (!picked) return;
    setKind("project"); setService(id);
    const n = Number(q.get("level"));
    if (picked.levels?.[n - 1]) setLevel(n);
    // From the quick check: the findings start the message, and stay editable.
    const found = (q.get("check") || "").split(",").filter((k) => Object.hasOwn(t.checks, k)).map((k) => `- ${t.checks[k]}`);
    if (found.length) setIdea((v) => v || `${t.checkIntro}\n${[...new Set(found)].join("\n")}\n`);
  }, []);

  // Move focus once the new state is on the page. A requestAnimationFrame after setState could run before React
  // had drawn the message, and then the result was never read out.
  const again = useRef(false);
  useEffect(() => {
    if (state === "sent" || state === "failed" || state === "previewed") statusRef.current?.focus();
    else if (state === "idle" && again.current) { again.current = false; formRef.current?.querySelector('input[name="kind"]')?.focus(); }
  }, [state]);

  const validate = () => {
    const e = {};
    if (!kind) e.kind = t.errKind;
    if (kind === "project" && !service) e.service = t.errService;
    if (name.trim().length < 2) e.name = t.errName;
    if (idea.trim().length < 10) e.idea = t.errIdea;
    const contact = clean(value);
    if (method === "email" ? !isEmail(contact) : !isPhone(contact)) e.value = method === "email" ? t.errEmail : t.errPhone;
    return e;
  };

  const focusFirst = (e) => {
    const order = ["kind", "service", "name", "idea", "value"];
    const first = order.find((k) => e[k]);
    if (!first) return false;
    const el = first === "kind" || first === "service" ? formRef.current.querySelector(`input[name="${first}"]`) : formRef.current.elements[first === "value" ? "contactValue" : first === "name" ? "visitorName" : "idea"];
    el?.focus();
    // Focus reads only the first field's own error. When more than one needs fixing, a polite live region
    // lists them all, queued after the focus announcement.
    const bad = order.filter((k) => e[k]);
    if (liveRef.current) {
      liveRef.current.textContent = "";
      const names = { kind: t.kindLabel, service: t.serviceLabel, name: t.nameLabel, idea: t.message[kind || "question"].label, value: method === "email" ? t.email : t.phone };
      if (bad.length > 1) setTimeout(() => { if (liveRef.current) liveRef.current.textContent = `${t.errSummary} ${bad.map((k) => names[k]).join(t.listSep)}.`; }, 250);
    }
    return true;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    if (lock.current) return; // no double submit
    const fd = new FormData(formRef.current);
    if (fd.get("botcheck")) return; // honeypot filled: silently drop
    const e = validate();
    setErrors(e);
    if (focusFirst(e)) return;

    if (preview) {
      setState("previewed");
      return;
    }

    lock.current = true;
    setState("sending");
    const kindLabel = t.kinds.find((k) => k.id === kind)?.label ?? kind;
    const label = kind === "project" ? t.services.find((s) => s.id === service)?.label ?? service : "";
    const contact = clean(value);
    const size = kind === "project" && level ? t.services.find((s) => s.id === service)?.levels?.[level - 1] ?? "" : "";
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: ctl.signal,
        body: JSON.stringify({
          access_key: formKey,
          subject: `${t.subjectPrefix}: ${kindLabel}${label ? ` (${label})` : ""}`,
          from_name: "wejdan.info",
          topic: kindLabel, name: name.trim(), ...(label ? { service: label } : {}), ...(size ? { level: size } : {}), message: idea.trim(), contact_method: method === "email" ? "email" : "whatsapp", contact,
          ...(method === "email" ? { email: contact } : {}),
          locale: t.locale,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) throw new Error("send failed");
      setState("sent");
      setKind(""); setName(""); setService(""); setLevel(0); setIdea(""); setValue(""); setMethod("email");
    } catch {
      setState("failed"); // inputs stay as they were so the visitor can retry
    } finally {
      clearTimeout(timer);
      lock.current = false;
    }
  };

  if (state === "sent") {
    return (
      <div className="cf-done" role="status" tabIndex={-1} ref={statusRef}>
        <svg className="cf-done-star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z" />
        </svg>
        <h2 className="cf-done-h">{t.sentTitle}</h2>
        <p className="cf-done-p">{t.sentBody}</p>
        <button type="button" className="cf-ghost" onClick={() => { again.current = true; setState("idle"); }}>{t.another}</button>
      </div>
    );
  }

  const describe = (k, extra) => [errors[k] ? `cf-${k}-err` : null, extra].filter(Boolean).join(" ") || undefined;
  const Err = ({ id }) => errors[id] ? <p className="cf-err" id={`cf-${id}-err`}>{errors[id]}</p> : null;
  const clear = (k) => errors[k] && setErrors((p) => ({ ...p, [k]: undefined }));
  const busy = state === "sending";
  const copy = t.message[kind || "question"];

  return (
    <form ref={formRef} className="cf" noValidate onSubmit={onSubmit} aria-describedby="cf-req">
      {preview && <p className="cf-preview" role="note"><b>{t.previewBadge}</b> {t.previewText}</p>}
      <p className="cf-note" id="cf-req">{t.required}</p>
      <p className="sr-only" aria-live="polite" ref={liveRef}></p>

      <fieldset className="cf-topics" aria-describedby={describe("kind")} data-invalid={errors.kind ? "" : undefined}>
        <legend>{t.kindLabel}</legend>
        <div className="cf-chips">
          {t.kinds.map((k) => (
            <label key={k.id} className="cf-chip">
              <input type="radio" name="kind" value={k.id} required aria-invalid={errors.kind ? "true" : undefined} checked={kind === k.id} onChange={() => { setKind(k.id); setErrors((p) => ({ ...p, kind: undefined, service: undefined })); }} />
              <span>{k.label}</span>
            </label>
          ))}
        </div>
        <Err id="kind" />
      </fieldset>

      {kind === "project" && <fieldset className="cf-topics" aria-describedby={describe("service")} data-invalid={errors.service ? "" : undefined}>
        <legend>{t.serviceLabel}</legend>
        <div className="cf-chips">
          {t.services.map((s) => (
            <label key={s.id} className="cf-chip">
              <input type="radio" name="service" value={s.id} required aria-invalid={errors.service ? "true" : undefined} checked={service === s.id} onChange={() => { if (s.id !== service) setLevel(0); setService(s.id); clear("service"); }} />
              <span>{s.label}</span>
            </label>
          ))}
        </div>
        {level > 0 && <p className="cf-level"><Ic n="check" /> <span>{t.levelLabel} <b>{t.services.find((s) => s.id === service)?.levels?.[level - 1]}</b></span>
          <button type="button" onClick={() => { setLevel(0); formRef.current?.querySelector('input[name="service"]:checked')?.focus(); }}>{t.levelClear}</button></p>}
        <Err id="service" />
      </fieldset>}

      <div className="cf-field">
        <label htmlFor="cf-name">{t.nameLabel}</label>
        <input id="cf-name" name="visitorName" type="text" autoComplete="name" required value={name}
          aria-invalid={errors.name ? "true" : undefined} aria-describedby={describe("name")}
          onChange={(e) => { setName(e.target.value); clear("name"); }} />
        <Err id="name" />
      </div>

      <div className="cf-field">
        <label htmlFor="cf-idea">{copy.label}</label>
        <p className="cf-hint" id="cf-idea-hint">{copy.hint}</p>
        <textarea id="cf-idea" name="idea" rows={5} required value={idea}
          aria-invalid={errors.idea ? "true" : undefined} aria-describedby={describe("idea", "cf-idea-hint")}
          onChange={(e) => { setIdea(e.target.value); clear("idea"); }} />
        <Err id="idea" />
      </div>

      <fieldset className="cf-topics">
        <legend>{t.methodLabel}</legend>
        <div className="cf-chips">
          {[["email", t.methodEmail], ["whatsapp", t.methodWhatsapp]].map(([id, label]) => (
            <label key={id} className="cf-chip">
              <input type="radio" name="method" value={id} checked={method === id} onChange={() => { setMethod(id); setValue(""); clear("value"); }} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <div className="cf-field">
          <label htmlFor="cf-value">{method === "email" ? t.email : t.phone}</label>
          <input id="cf-value" name="contactValue" required dir="ltr" value={value}
            type={method === "email" ? "email" : "tel"} autoComplete={method === "email" ? "email" : "tel"} inputMode={method === "email" ? "email" : "tel"}
            placeholder={method === "email" ? "name@example.com" : "+966 5X XXX XXXX"}
            aria-invalid={errors.value ? "true" : undefined} aria-describedby={describe("value")}
            onChange={(e) => { setValue(e.target.value); clear("value"); }} />
          <Err id="value" />
        </div>
      </fieldset>

      <div className="cf-hp" aria-hidden="true" hidden>
        <input type="checkbox" name="botcheck" tabIndex={-1} />
      </div>

      <div className="cf-actions">
        <button type="submit" className="cf-submit" disabled={busy || !ready} aria-disabled={busy || !ready}>
          {busy ? t.sending : t.send}<Ic n="send" d />
        </button>
        <p className="cf-note" id="cf-note">{t.note} <a className="cf-privacy" href={privacyHref}>{t.privacy}</a></p>
      </div>

      {state === "failed" && (
        <p className="cf-fail" role="alert" tabIndex={-1} ref={statusRef}>
          {t.failed} <a href={`mailto:${email}`} dir="ltr" lang="en">{email}</a>
        </p>
      )}
      {state === "previewed" && (
        <p className="cf-preview" role="status" tabIndex={-1} ref={statusRef}>
          <b>{t.previewBadge}</b> {t.previewSent}
        </p>
      )}
    </form>
  );
}
