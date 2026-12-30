const stroke = {
  arrow: "M7 17 17 7M8 7h9v9",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  menu: "M4 8h16M4 16h16",
  close: "M6 6l12 12M18 6 6 18",
  leetcode: "M14 4 6.6 11.6a3.4 3.4 0 0 0 0 4.8l2.6 2.6a3.4 3.4 0 0 0 4.8 0l2-2M10 12.5h10M16 8.6l-2-2",
};
const fill = {
  github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  linkedin: "M5 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5Zm3.3 15H5.7V9.8h2.6V18ZM7 8.6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM18.3 18h-2.6v-4c0-1-.02-2.2-1.34-2.2-1.35 0-1.55 1.05-1.55 2.13V18h-2.6V9.8h2.5v1.12h.03c.35-.66 1.2-1.35 2.46-1.35 2.63 0 3.1 1.73 3.1 3.98V18Z",
};

export default function Icon({ name, size = 20 }) {
  const isFill = name in fill;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={isFill ? "currentColor" : "none"} stroke={isFill ? "none" : "currentColor"}
      strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={isFill ? fill[name] : stroke[name]} />
    </svg>
  );
}
