import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "lenis/dist/lenis.css";
import "./index.css";
import "./rooms.css";
import "./rooms-v2.css";
import App from "./App";

// Instagram deep link: `?read=1` on any path opens the Chapter 01 reader directly.
// Rewritten before the first render so the Desk never flashes; other params (utm, igsh) survive.
const query = new URLSearchParams(window.location.search);
if (query.get("read") === "1") {
  query.delete("read");
  const rest = query.toString();
  window.history.replaceState(null, "", `/fujinomachi${rest ? `?${rest}` : ""}#read`);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
