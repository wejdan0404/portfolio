// Service-request form (React island). Three fields: service type, project idea, contact method.
// Sends to the owner-approved Web3Forms endpoint with the public access key and shows success only when the
// server answers { success: true }. Without a key it is a preview: it never claims anything was sent.
// Nothing the visitor types goes into the URL; the only query value read is ?service=<service id>.
import { useEffect, useRef, useState } from "react";
import { iconSvg } from "../../lib/icons";
const Ic = ({ n, s = 18, d }) => <span className="ic" aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconSvg(n, s, d ? "icon-dir" : "") }} />;

const ENDPOINT = "https://api.web3forms.com/submit";
const TIMEOUT_MS = 15000;
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const isPhone = (v) => { const d = v.replace(/[\s\-()]/g, ""); return /^\+?\d{8,15}$/.test(d); };

export default function ContactForm({ t, email, formKey }) {
  const preview = !formKey;
  const [service, setService] = useState("");
  const [idea, setIdea] = useState("");
  const [method, setMethod] = useState("email"); // email | whatsapp
  const [value, setValue] = useState("");
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle"); // idle | sending | sent | failed | previewed
  const lock = useRef(false);
  const formRef = useRef(null);
  const statusRef = useRef(null);

  // Arriving from a service button (?service=<id>): preselect it. It stays editable.
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("service");
    if (id && t.services.some((s) => s.id === id)) setService(id);
  }, []);

  const validate = () => {
    const e = {};
    if (!service) e.service = t.errService;
    if (idea.trim().length < 10) e.idea = t.errIdea;
    if (method === "email" ? !isEmail(value) : !isPhone(value)) e.value = method === "email" ? t.errEmail : t.errPhone;
    return e;
  };

  const focusFirst = (e) => {
    const order = ["service", "idea", "value"];
    const first = order.find((k) => e[k]);
    if (!first) return false;
    const el = first === "service" ? formRef.current.querySelector('input[name="service"]') : formRef.current.elements[first === "idea" ? "idea" : "contactValue"];
    // Wait for the validation messages to take up space before locating the field.
    requestAnimationFrame(() => {
      if (!el?.isConnected) return;
      el.focus({ preventScroll: true });
      const target = el.closest(".cf-chip, .cf-field") || el;
      target.scrollIntoView({ block: "center", behavior: "instant" });
    });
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
      requestAnimationFrame(() => statusRef.current?.focus());
      return;
    }

    lock.current = true;
    setState("sending");
    const label = t.services.find((s) => s.id === service)?.label ?? service;
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: ctl.signal,
        body: JSON.stringify({
          access_key: formKey,
          subject: `${t.subjectPrefix}: ${label}`,
          from_name: "wejdan.info",
          service: label, idea: idea.trim(), contact_method: method === "email" ? "email" : "whatsapp", contact: value.trim(),
          ...(method === "email" ? { email: value.trim() } : {}),
          locale: t.locale,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success !== true) throw new Error("send failed");
      setState("sent");
      setService(""); setIdea(""); setValue(""); setMethod("email");
    } catch {
      setState("failed"); // inputs stay as they were so the visitor can retry
    } finally {
      clearTimeout(timer);
      lock.current = false;
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  if (state === "sent") {
    return (
      <div className="cf-done" role="status" tabIndex={-1} ref={statusRef}>
        <svg className="cf-done-star" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 0C12.55 7.1 16.9 11.45 24 12C16.9 12.55 12.55 16.9 12 24C11.45 16.9 7.1 12.55 0 12C7.1 11.45 11.45 7.1 12 0Z" />
        </svg>
        <h2 className="cf-done-h">{t.sentTitle}</h2>
        <p className="cf-done-p">{t.sentBody}</p>
        <button type="button" className="cf-ghost" onClick={() => setState("idle")}>{t.another}</button>
      </div>
    );
  }

  const describe = (k, extra) => [errors[k] ? `cf-${k}-err` : null, extra].filter(Boolean).join(" ") || undefined;
  const Err = ({ id }) => errors[id] ? <p className="cf-err" id={`cf-${id}-err`}>{errors[id]}</p> : null;
  const clear = (k) => errors[k] && setErrors((p) => ({ ...p, [k]: undefined }));
  const busy = state === "sending";

  return (
    <form ref={formRef} className="cf" noValidate onSubmit={onSubmit} aria-describedby="cf-req">
      {preview && <p className="cf-preview" role="note"><b>{t.previewBadge}</b> {t.previewText}</p>}
      <p className="cf-note" id="cf-req">{t.required}</p>

      <fieldset className="cf-topics" aria-describedby={describe("service")} aria-invalid={errors.service ? "true" : undefined}>
        <legend>{t.serviceLabel}</legend>
        <div className="cf-chips">
          {t.services.map((s) => (
            <label key={s.id} className="cf-chip">
              <input type="radio" name="service" aria-describedby={describe("service")} value={s.id} checked={service === s.id} onChange={() => { setService(s.id); clear("service"); }} />
              <span>{s.label}</span>
            </label>
          ))}
        </div>
        <Err id="service" />
      </fieldset>

      <div className="cf-field">
        <label htmlFor="cf-idea">{t.ideaLabel}</label>
        <p className="cf-hint" id="cf-idea-hint">{t.ideaHint}</p>
        <textarea id="cf-idea" name="idea" rows={5} required value={idea} placeholder={t.ideaPh}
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

      <div className="cf-hp" aria-hidden="true">
        <label>botcheck<input type="checkbox" name="botcheck" tabIndex={-1} /></label>
      </div>

      <div className="cf-actions">
        <button type="submit" className="cf-submit" disabled={busy} aria-disabled={busy}>
          {busy ? t.sending : t.send}<Ic n="send" d />
        </button>
        <p className="cf-note" id="cf-note">{t.note}</p>
      </div>

      {state === "failed" && (
        <p className="cf-fail" role="alert" tabIndex={-1} ref={statusRef}>
          {t.failed} <a href={`mailto:${email}`} dir="ltr">{email}</a>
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
