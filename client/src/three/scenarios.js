// Illustrative cause-and-effect chains. `up` marks who gains; everyone else loses.
const chain = (label, event, industries) => ({ label, event, industries });

export const scenarios = [
  chain("Crude oil jumps", "Crude oil price", [
    { name: "Jet fuel", hits: [["Airlines"], ["Air cargo"]] },
    { name: "Petrochemicals", hits: [["Paints"], ["Tyres"]] },
    { name: "Upstream energy", up: true, hits: [["Oil explorers", true], ["Oilfield services", true]] },
  ]),
  chain("Interest rates rise", "Interest rates", [
    { name: "Home loans", hits: [["Real estate"], ["Cement"]] },
    { name: "Vehicle loans", hits: [["Car makers"], ["Two-wheelers"]] },
    { name: "Lending margins", up: true, hits: [["Large banks", true], ["Insurers", true]] },
  ]),
  chain("Chip supply tightens", "Chip supply", [
    { name: "Vehicle electronics", hits: [["Car makers"], ["Auto parts"]] },
    { name: "Consumer devices", hits: [["Phone makers"], ["Laptop makers"]] },
    { name: "Fabrication", up: true, hits: [["Foundries", true], ["Chip equipment", true]] },
  ]),
];

// `tall` stretches the layout vertically for portrait screens.
export function toGraph({ event, industries }, tall = 1) {
  const nodes = [{ id: "event", label: event, hop: 0, at: [0, 0, 0] }];
  const edges = [];
  industries.forEach((ind, i) => {
    const a = (i / industries.length) * Math.PI * 2 + Math.PI / 2;
    const id = `i${i}`;
    nodes.push({ id, label: ind.name, hop: 1, up: ind.up, at: [Math.cos(a) * 1.55, Math.sin(a) * 1.15 * tall, Math.sin(a * 2) * 0.7] });
    edges.push(["event", id]);
    ind.hits.forEach(([name, up], j) => {
      const b = a + (j ? 0.5 : -0.5);
      nodes.push({ id: `${id}${j}`, label: name, hop: 2, up, at: [Math.cos(b) * 3, Math.sin(b) * 1.7 * tall, (j ? 1 : -1) * 0.9] });
      edges.push([id, `${id}${j}`]);
    });
  });
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return { nodes, edges: edges.map(([a, b]) => [byId[a], byId[b]]) };
}
