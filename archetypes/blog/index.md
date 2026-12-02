{{- $base := .File.ContentBaseName -}}
{{- $slug := replaceRE `^\d{4}-\d{2}-\d{2}-` "" $base -}}
---
title: "{{ replace $slug "-" " " | title }}"
slug: "{{ $slug }}"
description: ""
date: {{ .Date }}
lang: "en"
translation: ""
tags: []
draft: true
toc: false
---

Write your post here...
