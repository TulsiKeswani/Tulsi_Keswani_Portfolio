import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

const root = new URL("../../", import.meta.url);
const data = JSON.parse(readFileSync(new URL("data/portfolio.json", root), "utf8"));
let server, base;

before(async () => {
  server = await new Promise((ok) => {
    const s = createApp().listen(0, () => ok(s));
  });
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test("health check answers", async () => {
  assert.deepEqual(await (await fetch(`${base}/api/health`)).json(), { ok: true });
});

test("unknown API paths return 404", async () => {
  assert.equal((await fetch(`${base}/api/nope`)).status, 404);
});

test("data file has every section the page needs", () => {
  for (const key of ["stack", "projects", "timeline", "certifications"]) assert.ok(data[key].length, key);
  assert.match(data.profile.email, /@/);
  assert.equal(data.stack.length, 4); // one per 3D layer
  for (const p of data.projects) assert.ok(p.title && p.points.length && p.tech.length && p.links.length, p.slug);
});

test("every file named in the data exists", () => {
  const files = [data.profile.resume, ...[...data.projects, ...data.certifications].map((x) => x.image).filter(Boolean)];
  for (const f of files) assert.ok(existsSync(new URL(`client/public${f}`, root)), f);
});

test("every link is a full https address", () => {
  const links = [...Object.values(data.profile.links), ...data.projects.flatMap((p) => p.links.map((l) => l.url)), ...data.certifications.map((c) => c.url)];
  for (const l of links) assert.equal(new URL(l).protocol, "https:");
});
