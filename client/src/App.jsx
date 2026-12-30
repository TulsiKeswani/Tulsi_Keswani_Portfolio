import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { MotionConfig, useReducedMotion } from "motion/react";
import { useEffect } from "react";
import Achievements from "./sections/Achievements.jsx";
import Contact from "./sections/Contact.jsx";
import Experience from "./sections/Experience.jsx";
import Stage from "./sections/Stage.jsx";
import Work from "./sections/Work.jsx";
import Nav from "./ui/Nav.jsx";

export default function App() {
  const still = useReducedMotion();
  useEffect(() => {
    if (still) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
    return () => lenis.destroy();
  }, [still]);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#work">Skip to my work</a>
      <Nav />
      <main>
        <Stage />
        <Work />
        <Achievements />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  );
}
