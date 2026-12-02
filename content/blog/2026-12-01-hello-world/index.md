---
title: "Hello, World!"
slug: "hello-world"
description: "First post on the refreshed site: a small space for notes on full stack engineering, UX design, philosophy, and other fun things."
date: 2026-12-01T23:31:00-03:00
lang: "en"
translation: "/blog/2026/12/ola-mundo/"
tags: ["meta", "web"]
draft: false
toc: false
---

After leaving this site as a minimal placeholder for a long time, I finally finished the landing page and added a small blog beside it.

The goal is simple: keep a fast, quiet corner on the web to write down thoughts on **full stack engineering**, **UX design**, **philosophy**, and whatever else catches my curiosity along the way.

{{< tabs >}}
{{< tab "Go" >}}
```go
package main

import "fmt"

func main() {
	fmt.Println("Hello, World!")
}
```
{{< /tab >}}
{{< tab "JavaScript" >}}
```javascript
const greet = (target = "World") => `Hello, ${target}!`;

console.log(greet());
```
{{< /tab >}}
{{< tab "Python" >}}
```python
def greet(target: str = "World") -> str:
    return f"Hello, {target}!"


if __name__ == "__main__":
    print(greet())
```
{{< /tab >}}
{{< tab "Bash" >}}
```bash
#!/usr/bin/env bash
printf 'Hello, %s!\n' "${1:-World}"
```
{{< /tab >}}
{{< /tabs >}}

> [!NOTE]
> There is something timeless about a *"Hello, World!"*. It's the smallest possible bridge between an idea in your head and something real on screen.

More posts coming soon, in English and Portuguese. Thanks for stopping by!
