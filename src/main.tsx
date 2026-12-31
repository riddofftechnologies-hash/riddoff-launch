import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { normalPath } from "./site/routes";
import "./site/site.css";

const root = document.getElementById("root")!;
const site = (
  <BrowserRouter
    future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
  >
    <App />
  </BrowserRouter>
);

// Development and unknown URLs can arrive through an HTML fallback.
if (
  root.hasChildNodes() &&
  root.dataset.path === normalPath(location.pathname)
) {
  hydrateRoot(root, site);
} else {
  createRoot(root).render(site);
}
