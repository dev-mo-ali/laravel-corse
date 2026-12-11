# AGENTS.md

Rules for AI coding agents working in this repository.

## Project Overview
`laravel-corse` is a static, zero-build bilingual (English & Arabic) Laravel learning website.

## File Structure & Routing
- `index.html` — Main landing page and lesson directory.
- `lessons/en/<slug>.html` — English lesson pages.
- `lessons/ar/<slug>.html` — Arabic lesson pages.
- `assets/site.js` — Shared client-side behavior (copy buttons, language switcher, etc.).
- **Rule:** Every new lesson requires both an English and an Arabic HTML file (one lesson per file) and must be linked in `index.html`.

## Tech Stack & Tailwind CSS v4 Rules
- Use semantic **HTML5** and **Tailwind CSS v4** (browser build only; no Node/npm build step).
- Always load the exact pinned CDN script in `<head>`:
  ```html
  <script src="[https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.11](https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.11)"></script>


## Animation:
 always apply animation for diagrams, and use tailwind v4 animation