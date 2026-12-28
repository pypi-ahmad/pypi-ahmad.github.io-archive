import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { ThemeProvider } from "styled-components";
import { DEFAULT_THEME_MODE, resolveTheme } from "./theme";

export const THEME_STORAGE_KEY = "theme";

const ThemeControllerContext = createContext(null);

function normalizeThemeMode(mode) {
  return mode === "light" || mode === "dark" ? mode : DEFAULT_THEME_MODE;
}

export function parseStoredThemeMode(rawTheme) {
  // Accept both plain mode strings and older JSON values without trusting stored object shapes.
  if (rawTheme === "light" || rawTheme === "dark") {
    return rawTheme;
  }

  try {
    const parsedTheme = JSON.parse(rawTheme);

    if (typeof parsedTheme === "string") {
      return normalizeThemeMode(parsedTheme);
    }

    return normalizeThemeMode(parsedTheme?.mode);
  } catch {
    return DEFAULT_THEME_MODE;
  }
}

function getInitialThemeMode(initialThemeMode) {
  if (initialThemeMode) {
    return normalizeThemeMode(initialThemeMode);
  }

  if (typeof window === "undefined") {
    return DEFAULT_THEME_MODE;
  }

  return parseStoredThemeMode(window.localStorage.getItem(THEME_STORAGE_KEY));
}

// The new theme wipes out from the toggle (clip-path over a View Transition).
// shortcut: no origin, no API support or reduced motion all fall back to the plain instant swap.
function wipeThemeFrom(origin, update) {
  if (
    !origin ||
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }
  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  document
    .startViewTransition(() => flushSync(update))
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 600,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      ),
    )
    .catch(() => {}); // a newer toggle skips this transition; the theme still applies
}

export function ThemeControllerProvider({
  children,
  initialThemeMode,
}) {
  const [themeMode, setThemeMode] = useState(() =>
    getInitialThemeMode(initialThemeMode),
  );
  const transitionStyle = useRef(null);
  const transitionFrames = useRef([]);
  const resolvedTheme = resolveTheme(themeMode);

  const suppressTransitions = useCallback(() => {
    // Retargeting cancels earlier cleanup frames so rapid changes cannot leave transitions disabled.
    transitionFrames.current.forEach(cancelAnimationFrame);
    transitionFrames.current = [];
    if (!transitionStyle.current) {
      const style = document.createElement("style");
      style.textContent = "*,*::before,*::after{transition:none !important}";
      document.head.append(style);
      transitionStyle.current = style;
    }
    // Commit the override before React applies new theme tokens; two frames then restore normal feedback.
    void document.body.offsetHeight;
    transitionFrames.current = [
      requestAnimationFrame(() => {
        transitionFrames.current = [
          requestAnimationFrame(() => {
            transitionStyle.current?.remove();
            transitionStyle.current = null;
            transitionFrames.current = [];
          }),
        ];
      }),
    ];
  }, []);

  useEffect(
    () => () => {
      transitionFrames.current.forEach(cancelAnimationFrame);
      transitionStyle.current?.remove();
    },
    [],
  );

  const applyMode = useCallback(
    (updater) => {
      suppressTransitions();
      setThemeMode(updater);
    },
    [suppressTransitions],
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_STORAGE_KEY, themeMode);
      window.localStorage.removeItem("accent");
    }
  }, [themeMode]);

  const value = useMemo(() => {
    function toggleMode(origin) {
      wipeThemeFrom(origin, () =>
        applyMode((currentMode) => (currentMode === "light" ? "dark" : "light")),
      );
    }

    return {
      themeMode,
      resolvedTheme,
      toggleMode,
    };
  }, [applyMode, resolvedTheme, themeMode]);

  return (
    <ThemeControllerContext.Provider value={value}>
      <ThemeProvider theme={resolvedTheme}>{children}</ThemeProvider>
    </ThemeControllerContext.Provider>
  );
}

export function useThemeController() {
  const context = useContext(ThemeControllerContext);

  if (!context) {
    throw new Error(
      "useThemeController must be used within ThemeControllerProvider",
    );
  }

  return context;
}
