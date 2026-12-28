import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "../lib/router";

/**
 * Resolves case-study fragments (/projects#id, /experience#id) once the island has rendered:
 * opens the matching disclosure, then focuses and scrolls to its heading.
 * Routes are separate documents, so the browser already handles focus and scroll between pages.
 */
export default function RouteNavigation() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const initialVisit = useRef(true);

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
