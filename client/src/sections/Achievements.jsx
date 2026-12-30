import { motion } from "motion/react";
import data from "../../../data/portfolio.json";
import Icon from "../ui/Icon.jsx";
import Reveal, { ease } from "../ui/Reveal.jsx";

const { certifications } = data;

// A repeating sine path, wide enough to slide forever.
const wave = (amp, len) => {
  let d = "M0 60";
  for (let x = 0; x < 1600; x += len) d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`;
  return d;
};

// One dot per problem or student. The outer element is observed, because a
// fully clipped element never counts as in view.
function Dots({ cols, rows, cell }) {
  return (
    <motion.div aria-hidden="true" initial="off" whileInView="on" viewport={{ once: true }}>
      <motion.div className="dots" style={{ "--cols": cols, "--rows": rows, "--cell": `${cell}px` }}
        variants={{ off: { clipPath: "inset(0 100% 0 0)" }, on: { clipPath: "inset(0 0% 0 0)" } }} transition={{ duration: 1.6, delay: 0.2, ease }} />
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section className="wrap section" id="achievements">
      <Reveal as="h2">Achievements and certificates</Reveal>
      <div className="wins">
        <Reveal className="win first">
          <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path className="wave a" d={wave(74, 400)} />
            <path className="wave b" d={wave(46, 200)} />
          </svg>
          <div className="figure"><b>1st</b></div>
          <h3>HackWave 3.0 winner</h3>
          <p>First place in the national-level hackathon organized by CDGI, Indore.</p>
        </Reveal>
        <Reveal className="win" delay={0.06}>
          <div className="figure"><b>300+</b><Dots cols={20} rows={15} cell={4} /></div>
          <h3>Problems solved</h3>
          <p>Data structures and algorithms on LeetCode and GeeksforGeeks.</p>
        </Reveal>
        <Reveal className="win" delay={0.12}>
          <div className="figure"><b>30+</b><Dots cols={6} rows={5} cell={13} /></div>
          <h3>Students led</h3>
          <p>As Technical Lead of my institute’s technical club.</p>
        </Reveal>
        <Reveal className="win" delay={0.18}>
          <div className="figure"><b>4+<small>finals</small></b><b>2<small>hosted</small></b></div>
          <h3>Hackathons</h3>
          <p>Finalist in 4+, and organizer of 2 national-level events.</p>
        </Reveal>
      </div>
      <ul className="certificates">
        {certifications.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 0.06}>
            <a href={c.url} target="_blank" rel="noreferrer">
              <img src={c.image} alt="" width="800" height="566" loading="lazy" />
              <b>{c.title}<Icon name="arrow" /></b>
              <span>{c.issuer}, {c.when}</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
