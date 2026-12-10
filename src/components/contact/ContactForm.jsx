// Contact form island. Sends through Web3Forms when a key is configured;
// without a key it opens the visitor's email app with the message filled in.
// Inline errors, a hidden honeypot field, and a success state that replaces the form.
import { useRef, useState } from "react";
import { iconSvg } from "../../lib/icons";
const Ic = ({ n, s = 18, d }) => <span className="ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(n, s, d ? "icon-dir" : "") }} />;

const ENDPOINT = "https://api.web3forms.com/submit";
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export default function ContactForm({ t, email, formKey }) {
  const [topic, setTopic] = useState(t.topics[0]);
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | drafted | failed
  const formRef = useRef(null);
  const statusRef = useRef(null);
  const liveRef = useRef(null);

  const validate = (fd) => {
    const e = {};
    if (!fd.get("name").trim()) e.name = t.errName;
    if (!isEmail(fd.get("email"))) e.email = t.errEmail;
    if (fd.get("message").trim().length < 10) e.message = t.errMessage;
    return e;
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const form = formRef.current;
    const fd = new FormData(form);
    if (fd.get("botcheck")) return; // honeypot filled: silently drop
    const e = validate(fd);
    setErrors(e);
    const keys = Object.keys(e);
    const first = keys[0];
    if (first) {
      form.elements[first]?.focus();
      // Focusing the first field reads only its own error. When there is more than one,
      // a polite live region lists every field to fix, queued after the focus announcement.
      const live = liveRef.current;
      if (live) {
        live.textContent = "";
        if (keys.length > 1) setTimeout(() => { live.textContent = t.errSummary + keys.map((k) => t[k]).join(t.listSep) + "."; }, 250);
      }
      return;
    }

    const name = fd.get("name").trim();
    const subject = `${t.subjectPrefix}: ${topic} · ${name}`;

    if (!formKey) {
      const body = `${fd.get("message").trim()}\n\n${name}\n${fd.get("email").trim()}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setState("drafted");
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: formKey, subject, from_name: "wejdan.info",
          name, email: fd.get("email").trim(), topic, message: fd.get("message").trim(), locale: t.locale,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error("send failed");
      setState("sent");
      form.reset();
    } catch {
      setState("failed");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  if (state === "sent" || state === "drafted") {
    return (
      <div className="cf-done" role="status" tabIndex={-1} ref={statusRef}>
        <svg className="cf-done-star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z" />
        </svg>
        <h2 className="cf-done-h">{state === "sent" ? t.sentTitle : t.draftTitle}</h2>
        <p className="cf-done-p">{state === "sent" ? t.sentBody : t.draftBody}</p>
        <button type="button" className="cf-ghost" onClick={() => setState("idle")}>{t.another}</button>
      </div>
    );
  }

  const field = (id) => ({
    id: `cf-${id}`, name: id, required: true,
    "aria-invalid": errors[id] ? "true" : undefined,
    "aria-describedby": errors[id] ? `cf-${id}-err` : undefined,
    onInput: () => errors[id] && setErrors((p) => ({ ...p, [id]: undefined })),
  });
  const Err = ({ id }) => errors[id] ? <p className="cf-err" id={`cf-${id}-err`}>{errors[id]}</p> : null;

  return (
    <form ref={formRef} className="cf" noValidate onSubmit={onSubmit} aria-describedby="cf-req cf-note">
      {/* WCAG 3.3.2: say up front that every field is required; `required` below exposes it to screen readers.
          noValidate stays so the custom inline errors replace the browser's bubbles. */}
      <p className="cf-note" id="cf-req">{t.required}</p>
      <p className="sr-only" aria-live="polite" ref={liveRef}></p>
      <div className="cf-row">
        <div className="cf-field">
          <label htmlFor="cf-name">{t.name}</label>
          <input type="text" autoComplete="name" placeholder={t.namePh} {...field("name")} />
          <Err id="name" />
        </div>
        <div className="cf-field">
          <label htmlFor="cf-email">{t.email}</label>
          <input type="email" dir="ltr" autoComplete="email" inputMode="email" placeholder="name@example.com" {...field("email")} />
          <Err id="email" />
        </div>
      </div>

      <fieldset className="cf-topics">
        <legend>{t.topic}</legend>
        <div className="cf-chips">
          {t.topics.map((tp) => (
            <label key={tp} className="cf-chip">
              <input type="radio" name="topic" value={tp} checked={topic === tp} onChange={() => setTopic(tp)} />
              <span>{tp}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="cf-field">
        <label htmlFor="cf-message">{t.message}</label>
        <textarea rows={6} placeholder={t.messagePh} {...field("message")} />
        <Err id="message" />
      </div>

      <div className="cf-hp" aria-hidden="true">
        <label>botcheck<input type="checkbox" name="botcheck" tabIndex={-1} /></label>
      </div>

      <div className="cf-actions">
        <button type="submit" className="cf-submit" disabled={state === "sending"}>
          {state === "sending" ? t.sending : t.send}<Ic n="send" d />
        </button>
        <p className="cf-note" id="cf-note">{formKey ? t.noteSend : t.noteDraft}</p>
      </div>

      {state === "failed" && (
        <p className="cf-fail" role="alert" tabIndex={-1} ref={statusRef}>
          {t.failed} <a href={`mailto:${email}`} dir="ltr" lang="en">{email}</a>
        </p>
      )}
    </form>
  );
}
