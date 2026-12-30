import { createApp } from "./app.js";
import { connect, seedProjects } from "./db.js";
import { Project } from "./models.js";

// API_PORT is for local development; hosts such as Render set PORT.
const port = process.env.API_PORT || process.env.PORT || 5000;
createApp().listen(port, () => console.log(`API on http://localhost:${port}`));

// The site still serves without a database, so keep trying instead of exiting.
async function start() {
  try {
    await connect();
    if (!(await Project.exists({}))) await seedProjects();
    console.log("MongoDB connected");
  } catch (err) {
    console.error(`MongoDB: ${err.message} Retrying in 10s.`);
    setTimeout(start, 10_000);
  }
}
start();
