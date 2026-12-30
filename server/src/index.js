import { createApp } from "./app.js";

// API_PORT is for local development; hosts such as Render set PORT.
const port = process.env.API_PORT || process.env.PORT || 5000;
createApp().listen(port, () => console.log(`Server on http://localhost:${port}`));
