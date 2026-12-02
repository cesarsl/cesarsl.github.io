# cesarsl.com.br

Personal landing page and blog for César Souza Liedke, built with [Hugo](https://gohugo.io/) and deployed to GitHub Pages via GitHub Actions.

## Features

- **Zero external requests:** Self-hosted `Inter` (variable WOFF2) and `Hack` (monospace WOFF2) fonts, inlined minified CSS and fingerprinted deferred JS via Hugo Pipes.
- **Dark & light themes:** Follows `prefers-color-scheme` with a manual toggle persisted in `localStorage` and dual Chroma syntax highlighting.
- **Bilingual UI (`PT` / `EN`):** Auto-detects browser language with manual switching in the top bar; `/blog/` and `/tags/` automatically show posts matching the active language, and posts with a `translation` link switch directly to their translated version.
- **Blog essentials:** Markdown Page Bundles, dated `/blog/YYYY/MM/<slug>/` permalinks, heading anchors, GitHub-style callouts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, etc.), reusable code tabs (`{{< tabs >}}`), responsive WebP image render hook (with optional `<figcaption>`), collapsible Table of Contents, reading progress bar, `Ctrl+K` / `⌘K` command palette & search, auto-generated `1200x630` per-post Open Graph cards, tags, language-specific RSS feeds (`/blog/en.xml`, `/blog/pt.xml`, `/blog/index.xml`), sitemap, and JSON-LD structured data.

## Local Development

Requires **Hugo Extended** (`v0.171.0` or compatible).

```bash
# Run local dev server (including draft posts)
hugo server -D

# Run production build locally (outputs to ./public, gitignored)
hugo --gc --minify
```

Preview is served at `http://localhost:1313/`.

## Writing a New Blog Post

Scaffold a new Page Bundle with the built-in archetype:

```bash
hugo new blog/2026-12-01-my-post-title
```

This creates `content/blog/2026-12-01-my-post-title/index.md` with frontmatter pre-populated (`slug` automatically strips the leading `YYYY-MM-DD-` date):

```yaml
---
title: "My Post Title"
slug: "my-post-title"
description: "Short summary for the blog list and social previews."
date: 2026-12-01T14:00:00-03:00
lang: "en"       # "en" or "pt"
tags: ["go", "ux"]
draft: true      # set to false when ready to publish
---
```

- **Post images:** Place images directly inside the post's folder (`content/blog/2026-12-01-my-post-title/diagram.png`) and reference them with `![Diagram](diagram.png)`.
- **Public URL:** Published posts are served at `/blog/YYYY/MM/<slug>/`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Actions → GitHub Pages deploy
├── archetypes/blog/index.md       # Template for `hugo new blog/YYYY-MM-DD-slug`
├── assets/
│   ├── scripts/main.js            # Theme, PT/EN i18n, email/code copy, blog filter
│   └── styles/                    # main.css + dual-theme Chroma syntax.css (Hugo Pipes)
├── content/blog/                  # Markdown Page Bundles (`YYYY-MM-DD-slug/index.md`)
├── layouts/                       # Custom Hugo templates, partials, JSON-LD, 404
├── static/
│   ├── fonts/                     # Self-hosted Inter & Hack WOFF2 subsets
│   └── images/                    # Brand SVGs and social banner
└── hugo.toml                      # Hugo configuration
```

## Deployment

Pushing to `master` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site with `hugo --gc --minify` and deploys it to GitHub Pages (`cesarsl.com.br`).
