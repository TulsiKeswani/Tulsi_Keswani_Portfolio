import mongoose from "mongoose";
import { projects } from "../../shared/content.js";
import { Project } from "./models.js";

try {
  process.loadEnvFile(new URL("../.env", import.meta.url));
} catch {
  // No .env file: the host provides the environment.
}

export function connect(uri = process.env.MONGODB_URI) {
  if (!uri) throw new Error("MONGODB_URI is not set. Copy server/.env.example to server/.env.");
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
}

export async function seedProjects() {
  await Project.bulkWrite(
    projects.map((p) => ({ replaceOne: { filter: { slug: p.slug }, replacement: p, upsert: true } })),
  );
}
