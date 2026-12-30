import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import data from "../../../data/portfolio.json";
import Icon from "./Icon.jsx";

const { profile } = data;
const links = [
  ["Stack", "#stack"],
  ["Work", "#work"],
  ["Achievements", "#achievements"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setSolid(y > 40));
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav ${solid || open ? "is-solid" : ""}`}>
      <div className="wrap nav-row">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="38" height="38" />
          Tulsi
        </a>
        <nav className="nav-links" aria-label="Main">
          {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          <a href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
        </nav>
        <button className="menu-button" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu" className="menu wrap" aria-label="Main"
            initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
