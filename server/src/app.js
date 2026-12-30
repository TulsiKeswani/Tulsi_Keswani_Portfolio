import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import helmet from "helmet";

const dist = fileURLToPath(new URL("../../client/dist", import.meta.url));

export function createApp() {
  const app = express();
  app.use(helmet());

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

  if (existsSync(dist)) {
    app.use(express.static(dist));
    app.get("/{*path}", (_req, res) => res.sendFile(path.join(dist, "index.html")));
  }
  return app;
}
