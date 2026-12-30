import "@fontsource-variable/red-hat-display";
import "@fontsource-variable/red-hat-mono";
import "@fontsource-variable/red-hat-text";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
