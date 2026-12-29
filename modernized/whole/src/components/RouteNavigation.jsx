import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "../lib/router";

const scrollKey = () => `scroll:${window.location.pathname}${window.location.search}`;

/**
 * Resolves case-study fragments (/projects#id, /experience#id) once the island has rendered:
 * opens the matching disclosure, then focuses and scrolls to its heading.
 * Routes are separate documents, so the browser handles focus and scroll between pages, except that
 * the page body is rendered after load: the visitor's scroll position is saved on pagehide and put
 * back on Back/Forward, once the content exists.
 */
export default function RouteNavigation() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const initialVisit = useRef(true);

  useEffect(() => {
    const save = () => {
      try { sessionStorage.setItem(scrollKey(), String(window.scrollY)); } catch { /* storage blocked: skip restoring */ }
    };
    window.addEventListener("pagehide", save);
    return () => window.removeEventListener("pagehide", save);
  }, []);

  useLayoutEffect(() => {
    if (performance.getEntriesByType?.("navigation")[0]?.type !== "back_forward" || window.location.hash) return;
    let saved = 0;
    try { saved = Number(sessionStorage.getItem(scrollKey())); } catch { /* storage blocked */ }
    if (saved > 0) window.scrollTo({ top: saved, behavior: "instant" });
  }, []);

  useLayoutEffect(() => {
    const firstVisit = initialVisit.current;
    initialVisit.current = false;
    if ((pathname !== "/projects" && pathname !== "/experience") || !hash) return;
    const heading = document.getElementById(hash.slice(1));
    if (!heading?.hasAttribute("data-case-study-heading")) return;
    const disclosure = Array.from(document.querySelectorAll("details[data-case-study-for]"))
      .find(node => node.dataset.caseStudyFor === heading.id);
    if (disclosure) disclosure.open = true;
    // Back and forward keep the browser's own scroll position.
    if (!firstVisit && navigationType === "POP") return;
    // Wait for the new header's layout measurement before resolving the fragment.
    let pending = true;
    const frame = requestAnimationFrame(() => {
      pending = false;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: "instant", block: "start" });
    });
    return () => {
      cancelAnimationFrame(frame);
      if (pending && firstVisit) initialVisit.current = true;
    };
  }, [pathname, hash, navigationType]);

  return null;
}
