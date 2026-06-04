# Shubhayu Sarkar — Retro-Brutalist Portfolio

A modern retro-brutalist portfolio website for an AI/ML engineer, combining pixel-art UI, vintage editorial layouts, halftone textures, and brutalist spacing.

## Design System

| Token | Value |
|-------|-------|
| Beige | `#EBE3D5` |
| Orange | `#F59334` |
| Black | `#111111` |
| Dark Grey | `#1E1E1E` |
| Headings | Press Start 2P |
| Body | Space Grotesk |

## Pages

- **`index.html`** — Full responsive portfolio homepage
- **`presentation.html`** — UI/UX presentation board with desktop, tablet, and mobile device previews + design system assets

## Sections

- Hero with terminal UI component
- Featured AI projects (Political Bias, Forest Fire, Stock Prediction, Jarvis AI)
- About + Committee Management spotlight
- Works grid
- Experience timeline & skills with animated progress bars
- GitHub stats with contribution heatmap
- Footer

## Run Locally

```bash
# From the portfolio folder — any static server works:
npx serve .
# or
python -m http.server 8080
```

Then open `http://localhost:3000` (serve) or `http://localhost:8080`.

## Customize

- Replace placeholder portrait gradient in `.hero__portrait` with your photo
- Update contact links, GitHub stats, and experience in `index.html`
- Add a real resume PDF and link it from the Download Resume button
