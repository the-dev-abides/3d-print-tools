import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";

import { App } from "@/app";
import { routes } from "@/routes";
import { createAppStore } from "@/store/store";

import "@/index.css";

const rootElement = document.querySelector("#root");

if (rootElement === null) {
  throw new Error("The page has no root element.");
}

const store = createAppStore(globalThis.localStorage);
const router = createBrowserRouter(routes);

createRoot(rootElement).render(
  <StrictMode>
    <App router={router} store={store} />
  </StrictMode>,
);
