# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring managers, recruiters and consulting clients judging whether Ahmad Mujtaba can build and run production AI systems. They arrive from a resume, a LinkedIn profile or a referral, scan quickly, and decide whether to make contact. The site says he is open to remote-first production AI and GenAI engineering roles and to focused consulting in multimodal document intelligence, LLM extraction, RAG, agentic workflows and evaluation.

Secondary: learners preparing for the four Claude certification exams, who use the practice tests and study guides on `/study-resources`.

## Product Purpose

A personal portfolio at https://pypi-ahmad.github.io that turns a career in healthcare and document AI into checkable evidence: qualified results, case studies, architectures, credentials, a live GitHub dashboard and the exam-prep material. Success is a visitor reaching `/contact`, or a learner reaching the Udemy or Topmate links.

## Positioning

Evidence over claims. Each result is tied to an employer evaluation, states Ahmad's own contribution, and links to a project story. Few portfolios pair production healthcare and insurance AI delivery (prior authorization, browser agents, document extraction) with first-hand Claude certification content.

## Operating Context

Static site on GitHub Pages (Vercel config also present); no backend, database or authentication. Content lives in `src/data/*.js`. Visitors read on phones and desktops, in light or dark mode (light is the default), and some use keyboard-only navigation, 200% text and forced colors; the repository already checks these. A React 19 and Vite SPA is live; an Astro port exists on branch `astro-migration` in `modernized/whole/` and has not replaced it yet.

## Capabilities and Constraints

Routes: home, experience, projects (with case studies), skills, FDE learning journey, education and certifications, study resources (exam prep), GitHub statistics with a contribution arcade of seven games, contact, plus a not-found page. Theme choice persists in `localStorage`. Design tokens live in `DESIGN.md`, `src/theme.js` and `src/global.js` (project rule: no hard-coded hex, px or font values in UI work).

Employment is stated as Deloitte (current) and Cognizant (prior). Current job title in data is "AI & Data Science Engineer"; the headline positioning is "Production AI Engineer". Do not change the employment title.

## Brand Commitments

Name "Ahmad Mujtaba", logo mark `ahmad.m()`. Voice: first person, plain and specific. Homepage prose uses plain punctuation (no em or en dashes or curly quotes, except numeric ranges), enforced by `src/__tests__/HomePageData.test.js`.

## Evidence on Hand

`src/data/experience.js`, `src/data/caseStudies.js`, `src/data/homePage.js` (metrics), `src/data/projects.js` (public repositories), `public/certifications/` and `public/images/` (credential logos), `public/diagrams/` (architecture diagrams), `public/data/` (GitHub snapshot data), and the Claude exam material described in `src/data/studyResources.js`. Do not invent testimonials, awards, client names or metrics beyond these files.

## Product Principles

1. Qualified numbers only: results stay labelled as internal employer evaluations with Ahmad's contribution stated.
2. No tracking: `googleTrackingID` stays empty; no cookies or third-party scripts.
3. Exam-prep pages keep the disclosures: not affiliated with or endorsed by Anthropic, and AI-assisted authoring reviewed by Ahmad.
4. Every claim has a path to its evidence: a case study, a project story or a credential.
5. Direct entry works: any route loads on its own URL, and fragment links open their case study.

## Accessibility & Inclusion

Targets WCAG 2.2 AA, verified with axe-core in `scripts/check-frontend.mjs` (dark and light, 200% text, RTL, forced colors, reduced motion). Known open item: repository project cards use an `aria-label` that omits their visible text (axe 4.14 `label-content-name-mismatch`).
