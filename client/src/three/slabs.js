import * as THREE from "three";

export const SLAB_W = 2.5;
export const SLAB_H = 3.5;
const PX = 300;

const C = { text: "#f5f3fc", dim: "#a9a5c4", lilac: "#bd9bf9", pink: "#ff7ac6", panel: "rgba(255,255,255,.09)" };

export function roundedShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
}

const display = (size, weight = 700) => `${weight} ${size}px "Red Hat Display Variable", sans-serif`;
const mono = (size) => `500 ${size}px "Red Hat Mono Variable", monospace`;

function box(g, x, y, w, h, r, fill, stroke) {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  if (fill) (g.fillStyle = fill), g.fill();
  if (stroke) (g.strokeStyle = stroke), (g.lineWidth = 3), g.stroke();
}
function write(g, text, x, y, font, color) {
  g.font = font;
  g.fillStyle = color;
  g.fillText(text, x, y);
}

const draw = {
  interface(g) {
    write(g, "Interface", 60, 120, display(64, 800), C.text);
    box(g, 60, 170, 630, 330, 32, "rgba(189,155,249,.28)");
    g.fillStyle = C.pink;
    g.beginPath();
    g.arc(560, 300, 74, 0, 7);
    g.fill();
    g.fillStyle = C.lilac;
    g.beginPath();
    g.moveTo(420, 460);
    g.lineTo(505, 300);
    g.lineTo(590, 460);
    g.fill();
    box(g, 100, 230, 230, 34, 17, C.text);
    box(g, 100, 286, 170, 22, 11, C.dim);
    box(g, 100, 390, 170, 64, 24, C.lilac);
    for (const [i, x] of [60, 385].entries()) {
      box(g, x, 535, 305, 230, 28, C.panel);
      box(g, x + 32, 570, 80, 80, 24, i ? C.pink : C.lilac);
      box(g, x + 32, 680, 200, 20, 10, C.text);
      box(g, x + 32, 716, 140, 16, 8, C.dim);
    }
    box(g, 60, 800, 630, 170, 28, C.panel);
    [40, 78, 58, 108, 86, 124, 96].forEach((h, i) =>
      box(g, 104 + i * 80, 948 - h, 44, h, 12, i === 5 ? C.pink : C.lilac),
    );
  },
  server(g) {
    write(g, "Server", 60, 120, display(64, 800), C.text);
    const routes = [
      ["POST", "/auth/login", "200"],
      ["GET", "/jobs?page=2", "200"],
      ["POST", "/uploads", "201"],
      ["GET", "/admin", "403"],
      ["PUT", "/team/7", "200"],
      ["GET", "/search?q=", "200"],
    ];
    routes.forEach(([verb, path, code], i) => {
      const y = 175 + i * 136;
      box(g, 60, y, 630, 112, 26, C.panel);
      write(g, verb, 92, y + 68, mono(32), verb === "GET" ? C.lilac : C.pink);
      write(g, path, 200, y + 68, mono(34), C.text);
      write(g, code, 596, y + 68, mono(32), code === "403" ? C.pink : C.dim);
    });
  },
  intelligence(g) {
    write(g, "Intelligence", 60, 120, display(64, 800), C.text);
    const n = [[375, 520, 62], [170, 330, 34], [560, 290, 42], [620, 560, 30], [520, 800, 46], [230, 790, 36], [110, 570, 28], [380, 250, 22], [390, 930, 22]];
    const e = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [2, 7], [4, 8], [5, 8], [1, 6], [2, 3]];
    g.lineWidth = 5;
    for (const [a, b] of e) {
      g.strokeStyle = a === 0 ? "rgba(255,122,198,.8)" : "rgba(189,155,249,.5)";
      g.beginPath();
      g.moveTo(n[a][0], n[a][1]);
      g.lineTo(n[b][0], n[b][1]);
      g.stroke();
    }
    n.forEach(([x, y, r], i) => {
      g.fillStyle = i === 0 ? C.pink : i % 3 === 1 ? C.text : C.lilac;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    });
  },
  data(g) {
    write(g, "Data", 60, 120, display(64, 800), C.text);
    box(g, 60, 170, 630, 800, 32, C.panel);
    const lines = [
      [["{", C.dim]],
      [["  name: ", C.lilac], ['"Tulsi",', C.text]],
      [["  role: ", C.lilac], ['"full stack",', C.text]],
      [["  stack: ", C.lilac], ["[", C.dim]],
      [['    "mongodb",', C.pink]],
      [['    "express",', C.pink]],
      [['    "react",', C.pink]],
      [['    "node"', C.pink]],
      [["  ],", C.dim]],
      [["  solved: ", C.lilac], ["300", C.text]],
      [["}", C.dim]],
    ];
    lines.forEach((parts, i) => {
      let x = 100;
      for (const [t, color] of parts) {
        write(g, t, x, 250 + i * 66, mono(38), color);
        x += g.measureText(t).width;
      }
    });
  },
};

export function slabTexture(id, onReady) {
  const canvas = document.createElement("canvas");
  canvas.width = SLAB_W * PX;
  canvas.height = SLAB_H * PX;
  const g = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const paint = () => {
    g.clearRect(0, 0, canvas.width, canvas.height);
    draw[id](g);
    texture.needsUpdate = true;
    onReady?.();
  };
  paint();
  // Canvas text needs the web fonts, so repaint once they arrive.
  Promise.all([document.fonts.load(display(64, 800)), document.fonts.load(mono(32))]).then(paint, () => {});
  return texture;
}
