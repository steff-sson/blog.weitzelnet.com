---
title: "html2md-flask"
date: 2026-04-29
draft: false
repo_url: "https://github.com/steff-sson/html2md-flask"
tech_stack:
  - Flask
  - Python
  - Docker
  - GitHub Actions
  - Trafilatura
ki_hinweis: true
ergebnis: "Intern bei der GEW im Test"
warum: "Als Redakteur musste ich oft Webinhalte übernehmen. Copy-Paste zerstört Formatierung, und Conversion-Tools sind umständlich. Ich wollte: URL rein, Markdown raus – für Kollegen ohne Terminal."
---

**html2md-flask** ist eine Flask-Webapp zur Extraktion von Webseiten-Hauptinhalten als Markdown.

## Features

- URL eingeben, Markdown-Vorschau erhalten
- Extrahiert nur den Hauptinhalt (keine Navigation, kein Footer)
- Download als .md-Datei
- Docker-ready mit docker-compose
- Automatischer Docker-Build via GitHub Actions

## Entstehung

Gedacht für Redakteure und Autoren, die schnell Inhalte von Webseiten in Markdown konvertieren müssen – ohne Kommandozeile.
