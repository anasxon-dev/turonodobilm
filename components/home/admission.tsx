"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, ChevronDown, Phone, Send } from "lucide-react";
import { branches, officialContact } from "@/lib/site-data";
import { Reveal } from "@/components/site/reveal";
import { useSite } from "@/components/site/language-provider";

export function AdmissionInfo() {
  const { t } = useSite();
  const info = t.admissionInfo;
  return (
    <section id="qabul" className="section section-paper admission-info" aria-labelledby="admission-title">
      <div className="container admission-info-grid">
        <Reveal className="price-card">
          <p className="eyebrow">{info.label}</p>
          <h2 id="admission-title" className="display-3">
            {info.title}
          </h2>
          <p>{info.text}</p>
          <p className="price-factors-title">{info.factorsTitle}</p>
          <ul className="chips">
            {info.factors.map((factor) => (
              <li key={factor}>{factor}</li>
            ))}
          </ul>
          <div className="price-actions">
            <a className="btn btn-dark" href={officialContact.phoneHref}>
              <Phone size={17} aria-hidden="true" /> {officialContact.phone}
            </a>
            <a className="btn btn-outline" href={officialContact.telegram} target="_blank" rel="noreferrer">
              <Send size={17} aria-hidden="true" /> Telegram
            </a>
          </div>
        </Reveal>

        <div className="admission-side">
          <Reveal>
            <h3 className="side-title">{info.stepsTitle}</h3>
            <ol className="steps">
              {info.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal>
            <h3 className="side-title">{info.faqTitle}</h3>
            <div className="faq">
              {info.faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type Status = "idle" | "sending" | "success" | "error";

export function AdmissionForm() {
  const { t } = useSite();
  const f = t.form;
  const [status, setStatus] = useState<Status>("idle");
  const [sent, setSent] = useState({ name: "", phone: "" });
  const successRef = useRef<HTMLDivElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    try {
      const response = await fetch("/api/admission", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("submit failed");
      setSent({ name: data.parentName?.trim() ?? "", phone: data.phone?.trim() ?? "" });
      setStatus("success");
      form.reset();
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="ariza" className="section section-night form-section" aria-labelledby="form-title">
      <div className="form-glow" aria-hidden="true" />
      <div className="container form-layout">
        <Reveal className="form-intro">
          <p className="eyebrow">{t.admissionInfo.label}</p>
          <h2 id="form-title" className="display-2">
            {f.title}
          </h2>
          <p className="lead">{f.text}</p>
          <a className="form-phone" href={officialContact.phoneHref}>
            <Phone size={18} aria-hidden="true" /> {officialContact.phone}
          </a>
        </Reveal>

        <div className="form-card">
          {status === "success" ? (
            <div className="form-success" ref={successRef} tabIndex={-1} role="status">
              <span className="success-mark" aria-hidden="true">
                <Check size={34} strokeWidth={2.4} />
              </span>
              <h3>{f.successTitle.replace("{name}", sent.name)}</h3>
              <p>{f.successText.replace("{phone}", sent.phone)}</p>
              <p className="muted">{f.successNext}</p>
              <div className="success-actions">
                <a className="btn btn-gold" href={officialContact.telegram} target="_blank" rel="noreferrer">
                  <Send size={17} aria-hidden="true" /> {officialContact.telegramHandle}
                </a>
                <button type="button" className="btn btn-ghost" onClick={() => setStatus("idle")}>
                  {f.another}
                </button>
              </div>
            </div>
          ) : (
            <form className="apply-form" onSubmit={submit} noValidate={false}>
              <label className="field">
                <span>
                  {f.parent} <abbr title={f.required}>*</abbr>
                </span>
                <input name="parentName" required autoComplete="name" maxLength={120} />
              </label>
              <label className="field">
                <span>
                  {f.phone} <abbr title={f.required}>*</abbr>
                </span>
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={f.phonePlaceholder}
                  pattern="[+0-9 ()\-]{7,}"
                  required
                />
              </label>
              <fieldset className="field">
                <legend>
                  {f.branch} <abbr title={f.required}>*</abbr>
                </legend>
                <div className="choice-row">
                  {branches.map((branch, index) => (
                    <label key={branch.name} className="choice">
                      <input type="radio" name="branch" value={branch.name} defaultChecked={index === 0} required />
                      <span>{branch.name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <details className="more-fields">
                <summary>
                  {f.more}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <div className="more-grid">
                  <label className="field">
                    <span>{f.child}</span>
                    <input name="childName" autoComplete="off" maxLength={120} />
                  </label>
                  <label className="field">
                    <span>{f.grade}</span>
                    <select name="grade" defaultValue="">
                      <option value="">{f.select}</option>
                      {Array.from({ length: 11 }, (_, index) => (
                        <option key={index + 1} value={String(index + 1)}>
                          {index + 1}
                        </option>
                      ))}
                    </select>
                  </label>
                  <fieldset className="field more-wide">
                    <legend>{f.language}</legend>
                    <div className="choice-row">
                      {(["Uzbek", "Russian"] as const).map((value, index) => (
                        <label key={value} className="choice">
                          <input type="radio" name="language" value={value} />
                          <span>{f.languages[index]}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <label className="field more-wide">
                    <span>{f.message}</span>
                    <textarea name="message" rows={3} maxLength={500} />
                  </label>
                </div>
              </details>

              {/* Honeypot: hidden from people, bots fill it in. */}
              <div className="hp" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <button className="btn btn-gold btn-lg btn-block" disabled={status === "sending"}>
                {status === "sending" ? f.sending : f.send}
                <ArrowRight size={18} aria-hidden="true" />
              </button>
              {status === "error" && (
                <p role="alert" className="form-error">
                  {f.error}{" "}
                  <a href={officialContact.phoneHref}>{officialContact.phone}</a>
                </p>
              )}
              <p className="form-privacy">{f.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
