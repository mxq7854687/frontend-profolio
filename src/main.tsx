import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/syne/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "lenis/dist/lenis.css";
import { App } from "./App";
import "./global.css";

const root = document.getElementById("root");
if (!root) {
  throw new Error("Root element missing");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
