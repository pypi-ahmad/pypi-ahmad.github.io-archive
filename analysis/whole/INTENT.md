# Modernization intent: whole

Date: 2026-12-28

## Goal
**Transform** (rewrite in a different technology, one piece at a time, while the old system keeps running).

## From -> To
- From: React 19 + Vite 8 + styled-components + react-router (portfolio at `pypi-ahmad.github.io`, code in this repo root)
- To: Astro (version to be checked and picked by a later command; React islands for interactive parts)

## What must stay true
- Fix known bugs as we go

## Their answers, word for word
- What do you want to do with it? -> "Rewrite in different tech"
- What must stay true? -> "Fix known bugs as we go"
- What should it become? -> "Astro"
- Free text with the command: "whole code and ask me question for anything you want to know and implement on the go as well."

## Notes
- Code location: repo root (no `legacy/whole` copy yet; commands should read the repo directly or a symlink can be made).
- Target version rows: none checked yet (user gave no version; `brief` must look it up).
- User wants questions asked where unclear, and implementation done incrementally rather than only planned.
