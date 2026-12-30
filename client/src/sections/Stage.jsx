import { motion, useReducedMotion } from "motion/react";
import { lazy, useEffect, useRef } from "react";
import data from "../../../data/portfolio.json";
import Icon from "../ui/Icon.jsx";
import { ease } from "../ui/Reveal.jsx";
import Scene from "../ui/Scene.jsx";

const { profile, stack } = data;
const StackScene = lazy(() => import("../three/StackScene.jsx"));
const lines = ["Hi,", "I’m Tulsi Keswani,", "Full Stack Developer"];

export default function Stage() {
  const root = useRef(null);
  const tiles = useRef(null);
  const progress = useRef(0);
  const still = useReducedMotion();

  // 0 at the hero, then 1 to 4 as each stack layer reaches the middle of the screen.
  useEffect(() => {
    const update = () => {
      const { top, height } = root.current.getBoundingClientRect();
      const screens = stack.length + 1;
      progress.current = Math.max(0, -top / (height / screens));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  const lightTiles = (e) => {
    const box = tiles.current.getBoundingClientRect();
    tiles.current.style.setProperty("--x", `${e.clientX - box.left}px`);
    tiles.current.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  return (
    <div className="stage" id="top" ref={root} onPointerMove={lightTiles}>
      <div className="stage-view">
        <div className="glow" />
        <div className="tiles" ref={tiles} />
        <Scene className="stage-canvas">
          {(active) => <StackScene progress={progress} active={active} still={still} />}
        </Scene>
      </div>

      <div className="stage-text">
        <section className="hero wrap">
          <h1>
            {lines.map((line, i) => (
              <span className="line" key={line}>
                <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}>
                  {line}{" "}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.65, ease }}>
            <p className="lede">I build MERN applications and AI-powered products that explain how they reach an answer.</p>
            <div className="actions">
              <a className="button" href="#work">My work</a>
              <a className="button ghost" href="#contact">Hire me</a>
            </div>
          </motion.div>
          <motion.div className="social" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}>
            {Object.entries({ github: "GitHub", linkedin: "LinkedIn", leetcode: "LeetCode" }).map(([key, label]) => (
              <a key={key} href={profile.links[key]} target="_blank" rel="noreferrer" aria-label={label}><Icon name={key} size={26} /></a>
            ))}
          </motion.div>
        </section>

        <div id="stack">
          {stack.map((layer) => (
            <section className="layer wrap" key={layer.id}>
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ amount: 0.5 }} transition={{ duration: 0.7, ease }}>
                <h2>{layer.title}</h2>
                <p>{layer.text}</p>
                <ul className="skills">{layer.skills.map((s) => <li key={s}>{s}</li>)}</ul>
              </motion.div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
