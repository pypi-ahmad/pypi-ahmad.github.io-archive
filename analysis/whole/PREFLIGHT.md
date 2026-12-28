# Preflight: whole (React 19 + Vite 8 portfolio -> Astro)

Date: 2026-12-28. Code location: the repository root itself. No `legacy/whole` link was made, because a link inside
the repository pointing at its own root would loop. The Astro port is built in `modernized/whole/`.

## Answers

The five questions were not asked in a pop-up, because the request was to carry on without stopping. Each is an
open item for the owner, with what the repository itself shows.

1. **Scope.** Open item. The repository is a standalone static site with no consumers inside or outside it (Check 6).
2. **Build and test locally.** Open item. Verified here: `npm ci`, lint, typecheck, 321 tests and the build all run
   (about 30 seconds for tests, about 1 second to build).
3. **Bespoke build infrastructure.** Open item. None found in the repository: no private registry, no code generation.
4. **Prior attempts.** Open item. `docs/migration/astro-migration-roadmap.md` records an Astro plan that was retired on
   2026-09-11 and never started.
5. **Off limits.** Open item. Nothing is marked frozen in the repository.

## Check 6: scope boundary

Standalone repository. `git rev-parse --show-toplevel` is the project folder, and no manifest reaches outside it.

## Checks

| # | Check | Status | Found |
| --- | --- | --- | --- |
| 1 | Stack | OK | JavaScript/JSX (94 JSX, 47 JS), CSS, 73 HTML (mostly docs and diagrams); React 19.3, Vite 8, styled-components 6, react-router 7 |
| 2 | Analysis tools | Warning | `scc` and `lizard` missing (file counts used instead); Python 3.15 and `uv` present |
| 3a | Build definition | OK | `.github/workflows/ci.yml` and `deploy.yml`, Node 24.21.0, npm 12.0.2, public npm registry, no `.npmrc` |
| 3b | Build smoke test | OK | Original: lint, typecheck, 43 test files, build all pass. Target: Astro 7.5.3 builds 12 pages |
| 3b | Local Node | Warning | Machine has Node 26.15.1; `engines` asks for Node 24. It works, with an engine warning |
| 4 | Source completeness | OK | Data in `src/data/*.js`, no missing includes |
| 5 | Optional context | OK | Git history present (197 commits); no APM |
| 7 | Source protected from edits | Warning | No `Edit(legacy/**)` deny rule; moot here, the original files are not modified |

## Target versions

| Component | Version | Support ends | Checked | Status |
| --- | --- | --- | --- | --- |
| Astro | 7.5.3 | none published (not on endoflife.date) | `npm view astro`, 2026-12-28 | supported (newest major) |
| @astrojs/react | 7.1.11 | none published | `npm view`, 2026-12-28 | supported; needs astro ^7.4.9 |
| Node.js | 24 (engines) | 2028-04-30 | endoflife.date, 2026-12-28 | supported; Astro needs >=22.23.4 |

## Verdicts

`assess`, `map`, `extract-rules`, `brief`, `transform`, `harden`: Ready.
