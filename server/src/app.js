import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import mongoose from "mongoose";
import { Message, Project } from "./models.js";

const dist = fileURLToPath(new URL("../../client/dist", import.meta.url));

export function createApp({ messageLimit = 5 } = {}) {
  const app = express();
  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(express.json({ limit: "20kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, database: mongoose.connection.readyState === 1 });
  });

  app.use("/api", (_req, res, next) => {
    if (mongoose.connection.readyState === 1) return next();
    res.status(503).json({ error: "The database is unavailable right now." });
  });

  app.get("/api/projects", async (_req, res) => {
    res.json(await Project.find().sort("order").select("-_id -__v").lean());
  });

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: messageLimit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many messages. Please try again in a few minutes." },
  });

  app.post("/api/messages", limiter, async (req, res) => {
    const { name, email, message, website } = req.body ?? {};
    // Hidden field: people never see it, bots fill it in.
    if (website) return res.status(201).json({ ok: true });
    if (![name, email, message].every((v) => v === undefined || typeof v === "string")) {
      return res.status(400).json({ error: "Please check the form and try again." });
    }
    await Message.create({ name, email, message });
    res.status(201).json({ ok: true });
  });

  app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

  if (existsSync(dist)) {
    app.use(express.static(dist));
    app.get("/{*path}", (_req, res) => res.sendFile(path.join(dist, "index.html")));
  }

  app.use((err, _req, res, _next) => {
    if (err instanceof mongoose.Error.ValidationError) {
      const fields = Object.fromEntries(Object.entries(err.errors).map(([k, e]) => [k, e.message]));
      return res.status(400).json({ error: "Please check the form.", fields });
    }
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status < 500 ? "Bad request" : "Something went wrong on the server." });
  });

  return app;
}
