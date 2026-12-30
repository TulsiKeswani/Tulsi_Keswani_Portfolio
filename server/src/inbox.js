import mongoose from "mongoose";
import { connect } from "./db.js";
import { Message } from "./models.js";

await connect();
const messages = await Message.find().sort("-createdAt").limit(50).lean();
if (!messages.length) console.log("No messages yet.");
for (const m of messages) {
  console.log(`\n${m.createdAt.toLocaleString()}  ${m.name} <${m.email}>\n${m.message}`);
}
await mongoose.disconnect();
