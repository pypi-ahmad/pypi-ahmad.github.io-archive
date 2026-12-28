/**
 * Minimal router for a multi-page Astro site.
 *
 * Each route is its own HTML page, so links between routes are ordinary document
 * navigations. Only query-string changes on the current page (the GitHub tabs and
 * filters) are handled in place through the History API. The exports mirror the
 * small slice of react-router-dom the components use, so they did not need rewriting.
 */
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

const ORIGIN = "http://router.local";

function resolve(to, fromHref) {
  const url = new URL(to, ORIGIN + fromHref);
  return { url, href: url.pathname + url.search + url.hash };
}

// Astro serves `/projects/`; components compare against `/projects`.
function trimPath(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;
}

function createBrowserStore() {
  let type = "POP";
  const listeners = new Set();
  const emit = () => listeners.forEach((listener) => listener());
  const onPop = () => {
    type = "POP";
    emit();
  };
  const current = () => window.location.pathname + window.location.search + window.location.hash;
  return {
    subscribe(listener) {
      if (!listeners.size) window.addEventListener("popstate", onPop);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (!listeners.size) window.removeEventListener("popstate", onPop);
      };
    },
    href: current,
    type: () => type,
    // Query-only changes stay on the page; anything else is a real document navigation.
    handles: (url) => url.pathname === window.location.pathname && url.search !== window.location.search,
    navigate(to, { replace = false } = {}) {
      const { url, href } = resolve(to, current());
      if (url.pathname !== window.location.pathname) {
        window.location[replace ? "replace" : "assign"](href);
        return;
      }
      type = replace ? "REPLACE" : "PUSH";
      window.history[replace ? "replaceState" : "pushState"](null, "", href);
      emit();
    },
  };
}

function createMemoryStore(entries) {
  const stack = entries.map((entry) => resolve(entry, "/").href);
  let index = stack.length - 1;
  let type = "POP";
  const listeners = new Set();
  const emit = () => listeners.forEach((listener) => listener());
  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    href: () => stack[index],
    type: () => type,
    handles: () => true,
    navigate(to, { replace = false } = {}) {
      const { href } = resolve(to, stack[index]);
      type = replace ? "REPLACE" : "PUSH";
      if (replace) stack[index] = href;
      else stack.splice(++index, stack.length, href);
      emit();
    },
  };
}

let browserStore;
const RouterContext = createContext(null);

function useStore() {
  const provided = useContext(RouterContext);
  if (provided) return provided;
  browserStore ??= createBrowserStore();
  return browserStore;
}

function useHref() {
  const store = useStore();
  return [store, useSyncExternalStore(store.subscribe, store.href, () => "/")];
}

/** The browser store is the default, so the production app needs no provider. */
export function BrowserRouter({ children }) {
  return children;
}

/** Isolated in-memory history for tests. */
export function MemoryRouter({ children, initialEntries = ["/"] }) {
  const store = useMemo(() => createMemoryStore(initialEntries), []);
  return <RouterContext.Provider value={store}>{children}</RouterContext.Provider>;
}

export function useLocation() {
  const [, href] = useHref();
  return useMemo(() => {
    const { url } = resolve(href, "/");
    return { pathname: trimPath(url.pathname), search: url.search, hash: url.hash };
  }, [href]);
}

export function useNavigationType() {
  const store = useStore();
  return useSyncExternalStore(store.subscribe, store.type, () => "POP");
}

export function useSearchParams() {
  const [store, href] = useHref();
  const search = resolve(href, "/").url.search;
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const setParams = useCallback(
    (next, { replace = false } = {}) => {
      const { url } = resolve(store.href(), "/");
      const value = typeof next === "function" ? next(new URLSearchParams(url.search)) : next;
      const query = new URLSearchParams(value).toString();
      // Like react-router, a search update drops the fragment.
      store.navigate(url.pathname + (query ? `?${query}` : ""), { replace });
    },
    [store],
  );
  return [params, setParams];
}

export const Link = forwardRef(function Link(
  // `state` and `preventScrollReset` are react-router options with no meaning here.
  { to, replace = false, onClick, target, reloadDocument, state, preventScrollReset, ...rest },
  ref,
) {
  const [store, href] = useHref();
  const { url, href: destination } = resolve(to, href);
  const handleClick = (event) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      reloadDocument ||
      event.button !== 0 ||
      (target && target !== "_self") ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    ) {
      return;
    }
    if (store.handles(url)) {
      event.preventDefault();
      store.navigate(destination, { replace });
    }
  };
  return <a {...rest} ref={ref} href={destination} target={target} onClick={handleClick} />;
});

export const NavLink = forwardRef(function NavLink({ to, className, ...rest }, ref) {
  const location = useLocation();
  const [, href] = useHref();
  const target = trimPath(resolve(to, href).url.pathname);
  const isActive =
    location.pathname === target || (target !== "/" && location.pathname.startsWith(`${target}/`));
  const resolved = typeof className === "function" ? className({ isActive }) : className;
  return (
    <Link
      {...rest}
      ref={ref}
      to={to}
      className={[resolved, isActive && "active"].filter(Boolean).join(" ") || undefined}
      aria-current={isActive ? "page" : undefined}
    />
  );
});

export function Navigate({ to, replace = false }) {
  const store = useStore();
  useEffect(() => {
    store.navigate(to, { replace });
  }, [store, to, replace]);
  return null;
}
