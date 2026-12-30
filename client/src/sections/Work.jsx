import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { lazy, useEffect, useState } from "react";
import { projects as bundled } from "../../../shared/content.js";
import { scenarios } from "../three/scenarios.js";
import Icon from "../ui/Icon.jsx";
import Reveal from "../ui/Reveal.jsx";
import Scene from "../ui/Scene.jsx";

const ImpactGraph = lazy(() => import("../three/ImpactGraph.jsx"));

// Paint the bundled copy at once, then take whatever the API has.
function useProjects() {
  const [projects, setProjects] = useState(bundled);
  useEffect(() => {
    const stop = new AbortController();
    fetch("/api/projects", { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((list) => list.length && setProjects(list))
      .catch(() => {});
    return () => stop.abort();
  }, []);
  return projects;
}

function Details({ project }) {
  return (
    <>
      <h3>{project.title}</h3>
      <p className="tagline">{project.tagline}</p>
      <ul className="points">{project.points.map((p) => <li key={p}>{p}</li>)}</ul>
      <p className="tech">{project.tech.join(", ")}</p>
      <div className="links">
        {project.links.map((l) => (
          <a key={l.label} href={l.url} target="_blank" rel="noreferrer" aria-label={`${project.title}: ${l.label}`}>
            {l.label} <Icon name="arrow" size={18} />
          </a>
        ))}
      </div>
    </>
  );
}

function Featured({ project }) {
  const still = useReducedMotion();
  const [{ index, run }, setState] = useState({ index: 0, run: 0 });
  const scenario = scenarios[index];
  const gains = scenario.industries.flatMap((i) => i.hits).filter(([, up]) => up).map(([n]) => n);
  const losses = scenario.industries.flatMap((i) => i.hits).filter(([, up]) => !up).map(([n]) => n);

  return (
    <Reveal as="article" className="featured">
      <div className="graph">
        <Scene className="graph-canvas">
          {(active) => <ImpactGraph scenario={scenario} run={run} active={active} still={still} />}
        </Scene>
        <div className="scenarios" role="group" aria-label="Pick an event to trace">
          {scenarios.map((s, i) => (
            <button key={s.label} aria-pressed={i === index} onClick={() => setState({ index: i, run: run + 1 })}>{s.label}</button>
          ))}
        </div>
        <p className="graph-note"><i className="up" /> gains <i className="down" /> loses. Simplified examples, not live data.</p>
        <p className="sr" aria-live="polite">{scenario.label}: {gains.join(", ")} gain. {losses.join(", ")} lose.</p>
      </div>
      <div className="featured-text"><Details project={project} /></div>
    </Reveal>
  );
}

function Card({ project, delay }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const still = useReducedMotion();
  const tilt = (e) => {
    if (still || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 12);
    rx.set(((e.clientY - b.top) / b.height - 0.5) * -10);
  };
  const flat = () => (rx.set(0), ry.set(0));
  return (
    <Reveal as="article" className="card" delay={delay}>
      <a className="shot" href={project.links[0].url} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" onPointerMove={tilt} onPointerLeave={flat}>
        <motion.img src={project.image} alt="" width="1200" height="642" loading="lazy" style={{ rotateX: rx, rotateY: ry }} />
      </a>
      <Details project={project} />
    </Reveal>
  );
}

export default function Work() {
  const projects = useProjects();
  const [featured, rest] = [projects.filter((p) => p.featured), projects.filter((p) => !p.featured)];
  return (
    <section className="wrap section" id="work">
      <Reveal as="h2">Selected work</Reveal>
      {featured.map((p) => <Featured key={p.slug} project={p} />)}
      <div className="cards">{rest.map((p, i) => <Card key={p.slug} project={p} delay={(i % 2) * 0.12} />)}</div>
    </section>
  );
}
