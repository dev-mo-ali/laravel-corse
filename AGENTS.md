# AGENTS.md

Rules for AI coding agents working in this repository.

## Project
laravel-corse is a Laravel learning website, in English and Arabic.

## Rules
- Use HTML5 and Tailwind CSS v4.
- Load Tailwind with the pinned browser build (`@tailwindcss/browser@4.1.11` from jsDelivr). Put theme tokens and shared component styles in the page's `<style type="text/tailwindcss">` block; use utility classes for layout.
- One lesson per HTML file. Link every new lesson from the list in `index.html`.
- Arabic pages use `lang="ar" dir="rtl"`. Keep code LTR, and wrap English terms in Arabic text with `<bdi>`.
- Shared behaviour (copy buttons) lives in `assets/site.js`. Code blocks use `.code` > `.codebar` + `<pre><code>`.
