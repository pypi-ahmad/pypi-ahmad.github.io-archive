# Astro migration

The React 19 + Vite SPA in the repository root is ported to **Astro 7.5.3** (`@astrojs/react` 7.1.11).
This folder is a complete, buildable project. The original is untouched, so the live site is unaffected
until you cut over.

## What changed

| Before (SPA) | After (Astro) |
| --- | --- |
| One `index.html`; `Main.jsx` switches routes in the browser with React Router | One static HTML file per route: `dist/<route>/index.html` and `dist/404.html` |
| `react-helmet-async` writes title/description/canonical/OG tags after JavaScript runs | The same tags are written into each page's HTML by `src/layouts/Base.astro` |
| `build` script copies `index.html` into each route folder for GitHub Pages | Astro emits the route folders itself, so the copy script is gone |
| Route table duplicated in `Main.jsx` and the `build` script | One table, `src/routes.js`, feeds pages, metadata and tests |
| `react-router-dom`, `react-helmet-async` dependencies | `src/lib/router.jsx` (about 200 lines) keeps `Link`, `NavLink`, `useLocation`, `useSearchParams` for the existing components |
| `src/pages/*` held React page components | Moved to `src/views/*`; `src/pages/` is Astro's route folder |

Each route mounts one React island, `src/shell/PageShell.jsx` (`client:only="react"`), which supplies the error
boundary, theme, motion, global styles and analytics, then loads the page component. The page components,
styled-components theme, data files, CSS and assets are unchanged apart from the router import and the layout change below.

`src/shell/PageChrome.jsx` owns the header, `<main id="main-content">` and footer for every page except the splash
screen, so views return only their sections and no longer take a `theme` prop. Panel colours, borders and radii
are token classes in `src/shell/Page.css` (`.fill-card`, `.text-secondary`, `.panel`, and so on) instead of inline
styles. `node scripts/check-style-parity.mjs snapshot <file>` records every element's computed style and box on all routes in
both themes; `compare <before> <after>` must print PASS after any change to this layer.

Why `client:only`: the theme lives in JavaScript (styled-components plus a stored light/dark choice), so
server-rendered markup would flash the wrong theme and mismatch on hydration. The behaviour is the same as the SPA.

### Behaviour changes to know about

- Moving between routes is now a full page load. Query-only changes on the same page (the GitHub tabs and filters)
  still happen in place, without a reload.
- The raw HTML of every route now carries its own title, description, canonical and Open Graph tags. Before, only
  the home fallback was in the raw HTML.
- The home description now comes from `greeting.subTitle` (it includes "healthcare AI"). Before, the raw HTML and
  the runtime tag disagreed. The JSON-LD description comes from the same field.
- `/404.html` has no canonical URL (the old code wrote the unknown path as the canonical).

## Commands

```
npm install
npm run dev        # http://localhost:4321
npm run build      # dist/
npm run preview    # serves dist/ (scripts/check-*.mjs expect port 4173: npm run preview -- --port 4173)
npm run lint && npm run typecheck && npm run test:run
node scripts/check-frontend.mjs && node scripts/check-github.mjs && node scripts/check-navigation.mjs
```

## Verification run on 2026-12-28

| Check | Original | Astro |
| --- | --- | --- |
| Lint, typecheck | clean | clean |
| Unit tests | 43 files, 321 tests | 43 files, 338 tests (new: route table, emitted HTML, in-page navigation) |
| Coverage (thresholds 85/75/75/85) | not re-run | 92.8% / 88.4% / 86.6% / 93.1% |
| `check-frontend` (1120 layouts, 30 accessibility scans, dark and light) | passes | passes |
| `check-github` | passes | passes |
| `check-skills`, `check-motion` | pass | pass |
| New `check-navigation` (links, theme, tabs, fragments, 404) | n/a | passes |
| `check-case-studies`, `-colors`, `-design`, `-featured-tools`, `-layout`, `-typography`, `-fde` | fail | fail with the same errors |

The last row is pre-existing: those scripts are not in CI and no longer match the current pages (for example they wait
for `#featured-tools` or expect six list items where there are seven). They are carried over unchanged except for the
`build/` to `dist/` path in `check-fde` and `check-motion`.

## Pins and known findings

- `jsdom` is pinned to 30.0.1. jsdom 30.1.x changes inline `background` shorthand handling and breaks two
  `EvidencePalette` assertions.
- `axe-core` is pinned to 4.13.0. 4.14.1 reports `label-content-name-mismatch` (WCAG 2.5.3, serious) on the repository
  project cards because their `aria-label` ("View X repository on GitHub") does not contain the visible text. This is
  existing behaviour. Fixing it changes accessible names that many tests and checks rely on, so it was left for a
  separate change.
- `@astrojs/check` does not support TypeScript 7 yet, so `typecheck` is `tsc` over the JavaScript only; `astro build`
  validates the `.astro` files.
- Not done: server-rendering the page content. It needs a theme strategy that does not flash (for example a theme
  attribute set before first paint, and CSS variables instead of per-component inline theme styles).

## Cutover (when you decide)

1. Replace the repository root with the contents of this folder (keep `LICENSE`, docs and `.git`):
   `src/`, `public/`, `scripts/`, `astro.config.mjs`, `package.json`, `package-lock.json`, `tsconfig*.json`,
   `vitest.config.js`, `eslint.config.js`, `vercel.json`, `.gitignore`, `.github/workflows/`.
2. Delete the root `index.html`, `vite.config.js`, `dev/` break-review harness (not ported: it is Vite pages that import `react-router-dom`), and the old
   `src/` tree. Update `README.md` (stack table, build output `dist/`, port 4321).
3. Run `npm ci && npm run build && npm run test:run`, then push. GitHub Pages deploys `dist/`.
