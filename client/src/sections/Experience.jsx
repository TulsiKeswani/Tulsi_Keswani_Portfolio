import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import data from "../../../data/portfolio.json";
import Icon from "../ui/Icon.jsx";
import Reveal from "../ui/Reveal.jsx";

const { profile, timeline } = data;

export default function Experience() {
  const list = useRef(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  return (
    <section className="wrap section" id="experience">
      <Reveal className="section-head">
        <h2>Experience and education</h2>
        <a className="button ghost" href={profile.resume} target="_blank" rel="noreferrer">Resume <Icon name="download" size={18} /></a>
      </Reveal>
      <ol className="timeline" ref={list}>
        <motion.span className="thread" aria-hidden="true" style={{ scaleY: scrollYProgress }} />
        {timeline.map((t) => (
          <Reveal as="li" key={t.title}>
            <div>
              <p className="when">{t.when}</p>
              <h3>{t.title}</h3>
              <p className="place">{t.place}</p>
            </div>
            <div>{t.points.map((p) => <p key={p}>{p}</p>)}</div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
