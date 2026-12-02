# cesarsl.com.br

Personal landing page, bilingual `/about/` page, and blog for César Souza Liedke, built with [Hugo](https://gohugo.io/) and deployed to GitHub Pages via GitHub Actions.

## Features

- **Zero external requests:** Self-hosted `Inter` (variable WOFF2) and `Hack` (monospace WOFF2) fonts, inlined minified CSS, and fingerprinted deferred JS via Hugo Pipes.
- **Dark & light themes:** Follows `prefers-color-scheme` with a manual toggle persisted in `localStorage` and dual Chroma syntax highlighting.
- **Bilingual UI (`PT` / `EN`):** Auto-detects browser language with manual switching in the top bar; `/about/` (with `/sobre/` alias and print-to-PDF CV mode) switches inline, `/blog/` and `/tags/` filter to the active language, and posts with a `translation` link jump directly to their translated version.
- **Blog essentials:** Markdown Page Bundles, dated `/blog/YYYY/MM/<slug>/` permalinks, heading anchors, GitHub-style callouts, reusable code tabs, responsive WebP image render hook, collapsible Table of Contents, reading progress bar, `Ctrl+K` / `⌘K` command palette & search, build-time `1200x630` Open Graph cards for `/about/`, `/blog/`, `/tags/`, and posts, language-specific RSS feeds (`/blog/en.xml`, `/blog/pt.xml`, `/blog/index.xml`), sitemap, and JSON-LD structured data.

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

### Bilingual pair (recommended)

Bootstrap both English and Portuguese Page Bundles with cross-linked `translation:` URLs in one command:

```bash
./scripts/new-post.sh design-systems-lessons licoes-de-design-systems
```

Single-language drafts also work:

```bash
./scripts/new-post.sh my-english-post
./scripts/new-post.sh --pt meu-post-em-portugues
```

Or use Hugo's built-in archetype directly:

```bash
hugo new blog/2026-12-03-my-post-title
```

Published posts are served at `/blog/YYYY/MM/<slug>/` once `draft: false` is set.

### Authoring Cheatsheet

#### Images (auto-converted to responsive WebP)

Place images right inside the post folder (`content/blog/YYYY-MM-DD-slug/diagram.png`) and embed with an optional caption:

```text
![Architecture diagram](diagram.png "Optional figure caption")
```

#### Callouts

Supported types are `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, and `CAUTION`:

```text
> [!TIP]
> Callouts render with themed borders and icons in both dark and light mode.
```

> [!TIP]
> Callouts render with themed borders and icons in both dark and light mode.

#### Code tabs

~~~~text
{{< tabs >}}
{{< tab "Go" >}}
```go
fmt.Println("hello")
```
{{< /tab >}}
{{< tab "JS" >}}
```js
console.log("hello");
```
{{< /tab >}}
{{< /tabs >}}
~~~~

#### Frontmatter options

- **Table of Contents:** Set `toc: true` in frontmatter on longer articles.
- **Custom OG image:** Generated automatically at build time; override per post with `ogImage: "/path/to/image.png"` if needed.

## Architecture

```mermaid
flowchart LR
    Content["content/ (about.md & blog bundles)"] --> Hugo["Hugo Extended v0.171"]
    Assets["assets/ (CSS, JS, OG template)"] --> Hugo
    Hugo --> Media["Responsive WebP & 1200x630 OG Cards"]
    Hugo --> Static["Minified HTML, RSS & index.json"]
    Media --> Actions["GitHub Actions"]
    Static --> Actions
    Actions --> Live["cesarsl.com.br (GitHub Pages)"]
```

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Actions -> GitHub Pages deploy
├── archetypes/blog/index.md       # Template for `hugo new blog/YYYY-MM-DD-slug`
├── scripts/new-post.sh            # Bilingual/single post bundle generator
├── assets/
│   ├── og/                        # Build-time 1200x630 OG card template & fonts
│   ├── scripts/main.js            # Theme, PT/EN i18n, Ctrl+K search, copy, tabs, print
│   └── styles/                    # main.css + dual-theme Chroma syntax.css (Hugo Pipes)
├── content/
│   ├── about.md                   # /about/ (+ /sobre/ redirect alias)
│   └── blog/                      # Markdown Page Bundles (`YYYY-MM-DD-slug/index.md`)
├── layouts/                       # Custom Hugo templates, shortcodes, render hooks, OG cards
├── static/
│   ├── fonts/                     # Self-hosted Inter & Hack WOFF2 subsets
│   └── images/                    # Brand SVGs and homepage social banner
└── hugo.toml                      # Hugo configuration
```

## Deployment

Pushing to `master` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site with `hugo --gc --minify` and deploys it to GitHub Pages (`cesarsl.com.br`).
