import mongoose from "mongoose";
import { connect, seedProjects } from "./db.js";

await connect();
await seedProjects();
console.log("Projects updated from shared/content.js");
await mongoose.disconnect();
