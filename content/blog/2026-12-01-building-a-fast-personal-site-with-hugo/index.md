---
title: "Building a Fast Personal Site with Hugo and GitHub Pages"
slug: "building-a-fast-personal-site-with-hugo"
description: "Why I moved this site to Hugo for zero-dependency static builds, dual dark/light syntax highlighting, and effortless Markdown writing."
date: 2026-12-01T12:00:00-03:00
lang: "en"
tags: ["hugo", "web", "ux"]
draft: true
---

*(Sample starter post — edit or delete this folder under `content/blog/` whenever you're ready to publish your first article.)*

Personal sites work best when publishing has almost zero friction. When adding a post requires upgrading dozens of JavaScript packages or fighting a fragile build pipeline, writing tends to stall.

That is why this site runs on **Hugo** deployed via **GitHub Actions** to GitHub Pages:

- **Single binary, zero runtime dependencies** — builds the entire site in milliseconds.
- **Plain Markdown Page Bundles** — write in `content/blog/YYYY-MM-DD-slug/index.md` with post images right alongside it, commit, and push.
- **Shared visual identity** — the landing card, blog listing, and articles all reuse the same dark/light CSS tokens and `#08FF77` emerald accent.

## Creating a New Post

You can scaffold a new draft bundle with the built-in archetype (it strips the leading date automatically for `title` and `slug`):

```bash
hugo new blog/2026-12-01-my-next-post
```

That creates `content/blog/2026-12-01-my-next-post/index.md` with frontmatter ready to fill in:

```yaml
---
title: "My Next Post"
slug: "my-next-post"
description: "A concise summary for listings and social previews."
date: 2026-12-01T14:00:00-03:00
lang: "en" # or "pt"
tags: ["go", "architecture"]
draft: false
---
```

> [!TIP]
> Put post-specific screenshots or diagrams right beside `index.md` and reference them with relative paths like `![Diagram](diagram.png)`.

## Build-Time Syntax Highlighting

Code blocks are highlighted at build time with Chroma using CSS classes instead of inline styles. That means switching between dark and light themes updates code readability immediately with zero layout shift:

```go
package main

import "fmt"

type Post struct {
	Title string
	Lang  string
}

func main() {
	p := Post{Title: "Hello, Hugo!", Lang: "en"}
	fmt.Printf("[%s] %s\n", p.Lang, p.Title)
}
```

> Good developer experience and good user experience reinforce each other: when the stack stays simple and fast, it's much easier to care about the craft of every detail.

> [!NOTE]
> Every blog post also gets an auto-generated `1200×630` Open Graph social card at build time via Hugo's native `images.Text` pipeline (or override it anytime with `ogImage:` in frontmatter).

## What's Next

From here, every Page Bundle added to `content/blog/` automatically gets a dated `/blog/YYYY/MM/<slug>/` permalink, reading time estimate, Open Graph tags, tag pages, and an entry in `/blog/index.xml`.
