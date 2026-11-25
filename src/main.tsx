import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/app";

import "@/index.css";

const rootElement = document.querySelector("#root");

if (rootElement === null) {
  throw new Error("The page has no root element.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
