import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import mongoose from "mongoose";
import { createApp } from "../src/app.js";
import { connect, seedProjects } from "../src/db.js";
import { Message } from "../src/models.js";

const TEST_DB = process.env.TEST_MONGODB_URI ?? "mongodb://127.0.0.1:27017/tulsi_portfolio_test";
let server, base;

const listen = (app) =>
  new Promise((ok) => {
    const s = app.listen(0, () => ok(s));
  });
const post = (body, root = base) =>
  fetch(`${root}/api/messages`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
const good = { name: "Asha", email: "asha@example.com", message: "Hello, I have a project." };

before(async () => {
  await connect(TEST_DB);
  await seedProjects();
  server = await listen(createApp({ messageLimit: 100 }));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  server.close();
});

test("lists projects in order", async () => {
  const list = await (await fetch(`${base}/api/projects`)).json();
  assert.deepEqual(list.map((p) => p.slug), ["fingraph", "stac-bullwise", "wanderlust"]);
  assert.equal(list[0]._id, undefined);
});

test("stores a valid message", async () => {
  assert.equal((await post(good)).status, 201);
  assert.equal(await Message.countDocuments({ email: good.email }), 1);
});

test("explains invalid fields", async () => {
  const res = await post({ name: " ", email: "nope", message: "short" });
  assert.equal(res.status, 400);
  assert.deepEqual(Object.keys((await res.json()).fields).sort(), ["email", "message", "name"]);
});

test("rejects objects and broken JSON", async () => {
  assert.equal((await post({ ...good, email: { $gt: "" } })).status, 400);
  assert.equal((await post("{oops")).status, 400);
});

test("drops bot submissions silently", async () => {
  assert.equal((await post({ ...good, email: "bot@example.com", website: "x" })).status, 201);
  assert.equal(await Message.countDocuments({ email: "bot@example.com" }), 0);
});

test("rate limits messages", async () => {
  const s = await listen(createApp({ messageLimit: 1 }));
  const root = `http://127.0.0.1:${s.address().port}`;
  await post(good, root);
  assert.equal((await post(good, root)).status, 429);
  s.close();
});
