---
title: "Olá, Mundo!"
slug: "ola-mundo"
description: "Primeiro post em português no site renovado: um espaço para notas sobre engenharia full stack, UX design, filosofia e outras coisas legais."
date: 2026-12-02T10:58:00-03:00
lang: "pt"
translation: "/blog/2026/12/hello-world/"
tags: ["meta", "web"]
draft: false
toc: false
---

Depois de deixar este site como uma página mínima por um bom tempo, finalmente terminei a página inicial e adicionei um pequeno blog ao lado dela.

A ideia é simples: manter um canto rápido e tranquilo na web para registrar pensamentos sobre **engenharia full stack**, **UX design**, **filosofia** e outras coisas legais que cruzarem o caminho.

{{< tabs >}}
{{< tab "Go" >}}
```go
package main

import "fmt"

func main() {
	fmt.Println("Olá, Mundo!")
}
```
{{< /tab >}}
{{< tab "JavaScript" >}}
```javascript
const saudar = (alvo = "Mundo") => `Olá, ${alvo}!`;

console.log(saudar());
```
{{< /tab >}}
{{< tab "Python" >}}
```python
def saudar(alvo: str = "Mundo") -> str:
    return f"Olá, {alvo}!"


if __name__ == "__main__":
    print(saudar())
```
{{< /tab >}}
{{< tab "Bash" >}}
```bash
#!/usr/bin/env bash
printf 'Olá, %s!\n' "${1:-Mundo}"
```
{{< /tab >}}
{{< /tabs >}}

> [!NOTE]
> Existe algo atemporal em um *"Olá, Mundo!"*. É a menor ponte possível entre uma ideia na cabeça e algo real na tela.

Mais textos em breve, em português e em inglês. Valeu pela visita!
