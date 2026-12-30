import { useState } from "react";
import { profile } from "../../../shared/content.js";
import Icon from "../ui/Icon.jsx";
import Reveal from "../ui/Reveal.jsx";

const fieldsList = [
  { name: "name", label: "Your name", autoComplete: "name", maxLength: 80 },
  { name: "email", label: "Your email", type: "email", autoComplete: "email", maxLength: 160 },
  { name: "message", label: "Your message", as: "textarea", rows: 5, minLength: 10, maxLength: 4000 },
];

export default function Contact() {
  const [state, setState] = useState({ status: "idle", fields: {} });

  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ status: "sending", fields: {} });
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) return setState({ status: "error", error: data.error, fields: data.fields ?? {} });
      form.reset();
      setState({ status: "sent", fields: {} });
    } catch {
      setState({ status: "error", fields: {} });
    }
  };

  const { status, error, fields } = state;
  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <h2>Have something to build?</h2>
          <p>Tell me about the role or the project. You can also write to me directly.</p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        </Reveal>
        <Reveal as="form" delay={0.1} onSubmit={send}>
          {fieldsList.map(({ as: Tag = "input", label, name, ...rest }) => (
            <label key={name}>
              {label}
              <Tag name={name} required aria-invalid={!!fields[name]} aria-describedby={fields[name] ? `${name}-error` : undefined} {...rest} />
              {fields[name] && <span className="field-error" id={`${name}-error`}>{fields[name]}</span>}
            </label>
          ))}
          <input className="sr" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
          <p className="form-status" role="status">
            {status === "sent" && "Message sent. Thank you, I’ll reply by email."}
            {status === "error" && (error ?? "Your message wasn’t sent. Please email me instead.")}
          </p>
        </Reveal>
      </div>
      <footer className="wrap">
        <span>{profile.name}</span>
        <div className="social">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" size={24} /></a>
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" size={24} /></a>
          <a href={profile.links.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Icon name="leetcode" size={24} /></a>
        </div>
      </footer>
    </section>
  );
}
