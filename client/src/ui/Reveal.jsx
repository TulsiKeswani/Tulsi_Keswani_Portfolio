import { motion } from "motion/react";

export const ease = [0.16, 1, 0.3, 1];

export default function Reveal({ as = "div", delay = 0, y = 36, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
      {...props}
    />
  );
}
