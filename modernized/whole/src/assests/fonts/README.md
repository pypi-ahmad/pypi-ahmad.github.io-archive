# Font assets

- `Inter-Variable-Latin.woff2` comes from `@fontsource-variable/inter@5.3.0`.
- `Manrope-Variable-Latin.woff2` comes from `@fontsource-variable/manrope@5.3.0`.
- `MonaSans-Variable.woff2` is `fonts/webfonts/variable/MonaSansVF[opsz,wght].woff2` and
  `MonaSansMono-Variable.woff2` is `fonts/webfonts/variable/MonaSansMonoVF[wght].woff2`, both from
  https://github.com/github/mona-sans (the typefaces named in DESIGN.md). They are subset to Latin
  (Basic Latin, Latin-1, general punctuation, arrows U+2190-21FF, a few symbols) with
  `pyftsubset --unicodes=... --layout-features='*' --no-hinting`, keeping every variable axis and
  OpenType feature. The subset drops about 40% of the bytes. Text outside that range falls back to
  the system font; re-run the subset from the upstream file if the site needs more scripts.

All fonts use the SIL Open Font License 1.1. Their license texts are stored in
the `licenses` directory.
