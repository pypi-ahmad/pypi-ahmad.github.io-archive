const revealTarget = { opacity: 1, y: 0 };
const revealViewport = { once: true, amount: "some" };

/** Shared entrances; CSS also exposes content when motion preferences change. */
export function revealMotion(index = 0, onMount = false) {
  // CSS also handles preference changes after mount; this snapshot controls the initial motion props.
  const reduced = typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches;

  return {
    "data-motion": "reveal",
    initial: reduced ? false : { opacity: 0, y: mobile ? 0 : 8 },
    ...(onMount ? { animate: revealTarget } : {
      whileInView: revealTarget,
      viewport: revealViewport,
    }),
    // Cap stagger so long lists do not make later items wait progressively longer.
    transition: {
      duration: reduced ? 0 : 0.3,
      delay: reduced || mobile ? 0 : Math.min(Math.max(index, 0), 3) / 10,
      ease: "easeOut",
    },
  };
}
