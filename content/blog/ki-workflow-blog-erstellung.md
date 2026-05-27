---
title: "3 Stunden von der Idee zur Live-Website — mein KI-Workflow"
date: 2026-09-01
draft: false
description: "Ich habe mich hingesetzt und einer KI gesagt: Bau mir eine Website. Drei Stunden später war sie online. Kein Theme, kein Template, kein Tracking."
---

Ich habe mich hingesetzt und einer KI gesagt: "Bau mir eine Website." Drei Stunden später war sie online. Ich musste nicht eine Zeile Code schreiben. Aber ich musste entscheiden.

## Mein Weg

Warum OpenCode statt Copilot oder Claude Chat? Weil OpenCode Skills mitbringt — spezialisierte Werkzeuge statt leere Chatfenster. Der `website-builder` Skill kennt Hugo und Tailwind. Der `logo` Skill designt Icon-Marks in Iterationen. Kein Prompt-Engineering, kein "ach, mach doch mal". Skills machen die Arbeit, ich mache die Entscheidungen.

19 Logo-Iterationen. Die KI macht Vorschläge, ich entscheide. Der Mensch ist der Editor, nicht der Prompt-Schreiber. Kein Theme, kein Template — jedes Pixel individuell entschieden.

## Tech-Doku

Die MCP-Konfiguration in `opencode.json` verbindet die Werkzeuge:

```json
{
  "mcp": {
    "obsidian-vault": { "type": "local", "command": ["mcpvault", "[VAULT-PFAD]"] },
    "playwright": { "type": "local", "command": ["npx", "@playwright/mcp@latest"] },
    "exa": { "type": "remote", "url": "https://mcp.exa.ai/mcp" }
  }
}
```

Der Build ist kurz genug für zwei Zeilen:

```bash
tailwindcss -i ./assets/css/main.css -o ./static/css/main.css --minify
hugo server --port 1313 --buildFuture
```

## Retro

Skill-basierte Entwicklung funktioniert. Der Review-Loop ist der Game-Changer: Playwright macht einen Screenshot, der Vision-Reviewer schaut drauf und sagt, was nicht passt. Ohne dieses visuelle Feedback hätte das Logo nie geklappt. Eine KI, die nur Code sieht, übersieht, dass ein Kreis 2 Pixel zu weit links ist. Eine KI, die den Screenshot sieht, nicht.

## Next

Besseres Briefing spart Iterationen. Je klarer ich beim Start bin, desto weniger Runden braucht der Review-Loop. Nächster Schritt: ein Subagent für automatisierte Visual-Tests, damit der Loop schneller wird ohne Mensch in der Mitte.

```
→ Repo: github.com/steff-sson/blog.weitzelnet.com
→ Skills: .opencode/skills/logo + website-builder
```
