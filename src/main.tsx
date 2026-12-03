import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { App } from "./App";
import { CatalogProvider } from "./catalog";
import { ProgressProvider } from "./progress";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <ProgressProvider>
        <CatalogProvider>
          <App />
        </CatalogProvider>
      </ProgressProvider>
    </HashRouter>
  </StrictMode>,
);
