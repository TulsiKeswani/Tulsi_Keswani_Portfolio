import { useState } from "react";
import data from "../../../data/portfolio.json";
import Icon from "../ui/Icon.jsx";
import Reveal from "../ui/Reveal.jsx";

const { profile } = data;

export default function Contact() {
  const [opened, setOpened] = useState(false);

  // There is no database, so the visitor's own email app delivers the message.
  const compose = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name").trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${form.get("message").trim()}\n\n${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <section className="contact" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <h2>Have something to build?</h2>
          <p>Tell me about the role or the project. You can also write to me directly.</p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
        </Reveal>
        <Reveal as="form" delay={0.1} onSubmit={compose}>
          <label>
            Your name
            <input name="name" required pattern=".*\S.*" title="Please add your name" autoComplete="name" maxLength={80} />
          </label>
          <label>
            Your message
            <textarea name="message" required minLength={10} maxLength={1500} rows={6} />
          </label>
          <button className="button">Continue in email</button>
          <p className="form-status" role="status">
            {opened && `Press send in your email app to finish. If nothing opened, write to ${profile.email}.`}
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
