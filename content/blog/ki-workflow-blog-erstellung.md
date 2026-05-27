---
title: "Eine Website nebenbei gebaut — mein KI-Workflow"
date: 2026-09-01
draft: false
description: "Ich will eine moderne Website. Kein Theme, kein Template, kein Tracking. Also sage ich OpenCode: Bau mir eine. Und dann bauen wir zusammen."
---

Ich will eine moderne Website. Aber nicht "modern" im Sinne von "sieht aus wie jedes SaaS-Startup". Kein Theme von der Stange. Kein Template. Kein Tracking.

Also sage ich OpenCode: "Bau mir eine persönliche Website." Und dann bauen wir zusammen nicht nur das Design — sondern den gesamten Tech-Stack gleich mit. Hugo, Tailwind, Deployment per Git-Webhook, Logo, Favicon, CI/CD-Pipeline. Alles entsteht aus dem Gespräch heraus. Ich gebe die Richtung vor, OpenCode macht.

> **Was ist OpenCode?** Ein KI-gestütztes Entwicklungswerkzeug, das im Terminal läuft. OpenCode nutzt KI-Modelle über beliebige Schnittstellen — ich mache gute Erfahrungen mit deepseek-v4-flash und deepseek-v4-pro. Es liest Projektdateien, schreibt Code und erledigt Aufgaben auf Zuruf. Das Besondere: Du definierst wiederholbare Anleitungen (Skills), bindest eigene Werkzeug-Schnittstellen an (MCPs) und automatisierst ganze Workflows.
> → [opencode.ai](https://opencode.ai)

---

## Die Skills — der Motor meines Workflows

Der wichtigste Teil sind nicht die einzelnen Werkzeuge, sondern die Skills — wiederholbare Anleitungen, die den Workflow steuern.

Ohne Skills müsste ich jedes Mal den gleichen Prompt tippen. "Mach einen Screenshot. Bewerte das Layout. Verbessere. Wiederhole." Mit Skills definiere ich den Ablauf einmal — und die KI führt ihn selbstständig aus, auch wenn ich nicht am Rechner sitze.

Ich baue zwei Skills:

**website-builder:** "Bau eine Hugo-Seite. Screenshot. Review. Verbessere. Wiederhole."

**logo:** "Generiere Logo-Varianten. Screenshot. Bewerte. Iteriere."

Der Ablauf ist jedes Mal gleich:
1. Der Skill sagt: "Ich hab drei Logo-Varianten"
2. Playwright macht Screenshots von jeder
3. Ein Subagent namens vision-reviewer bewertet sie — Abstände, Farben, Skalierung, Lesbarkeit bei 16×16 Pixeln
4. Der Skill verbessert — und startet von vorn

19 Iterationen später ist das Logo fertig. Alle automatisch geprüft, ich entscheide nur noch.

Das Entscheidende: Ein Skill funktioniert auch ohne mich. Ich stoße das Projekt an, dann arbeiten Skills und Agents über Stunden selbstständig — Screenshots vergleichen, Alternativen durchrechnen, Ergebnisse katalogisieren. Ich schaue später rein und sage: "Nummer 17."

---

## Der Motor und seine Zahnrädchen

Ein Skill sagt: "Mach einen Screenshot" — aber er braucht ein Werkzeug, um das zu können. Diese Schnittstellen heißen in OpenCode **MCPs** (Model Context Protocol — "Model-Kontext-Protokoll").

> **Für Nicht-Techies:** Stell dir MCPs als Telefonleitungen vor. Zwischen OpenCode und Obsidian liegt eine Leitung (sagt: lies meine Notizen). Zwischen OpenCode und Playwright liegt eine (sagt: mach einen Screenshot). Die Skills wählen, welche Leitung sie wann nutzen. Der Skill ist der Motor, der die Arbeit macht. Die MCPs sind die Zahnrädchen, die den Motor mit den Werkzeugen verbinden.

Drei MCPs helfen mir bei der Arbeit:

### 1. Obsidian-MCP — Wissen lesen

```json
{
  "mcp": {
    "obsidian-vault": {
      "type": "local",
      "command": ["mcpvault", "[DEIN-VAULT-PFAD]"]
    }
  }
}
```

Ohne diesen MCP müsste ich OpenCode jedes Mal neu erklären, worum es geht. Mit ihm liest es meine Notizen direkt. Ich sage: "Lies die Projekt-Notiz von gestern" — OpenCode tut es.

### 2. Playwright-MCP — Visuelles Review

```json
{
  "mcp": {
    "playwright": {
      "type": "local",
      "command": ["npx", "@playwright/mcp@latest", "--headless"]
    }
  }
}
```

Der Skill sagt: "Ich will diesen Screenshot prüfen" — Playwright macht ihn, der vision-reviewer bewertet ihn. Alles automatisch. Ohne Playwright-MCP müsste ich jede Design-Entscheidung selbst im Browser prüfen.

### 3. Exa-MCP — Web recherchieren

```json
{
  "mcp": {
    "exa": {
      "type": "remote",
      "url": "https://mcp.exa.ai/mcp"
    }
  }
}
```

Brauche ich eher selten — aber wenn ich wissen will "wie machen andere ihre Navigation", sucht Exa automatisch nach Referenzen. Mehr zu MCPs in OpenCode: [opencode.ai/docs/mcp](https://opencode.ai/docs/mcp)

---

## Was der Stack tatsächlich baut

Die Skills designen nicht nur das Logo. Sie setzen das gesamte Layout um: Header mit Milchglas-Effekt, Karten-Layout für die Blog-Posts, Farbschema, Schriftgrößen, Responsive-Bruchpunkte. Ich sage nur: "Zu viel Abstand", "Die Farbe passt nicht", "Mehr Serif". Die Skills arbeiten, die Agents prüfen die Qualität.

Und das Beeindruckendste: Der gesamte Tech-Stack — Hugo, Tailwind, CSS, CI/CD via Git-Webhook — wird von OpenCode vorgeschlagen und gebaut. Ich sage nicht "nimm Hugo". Ich sage "ich will eine Website, kein JavaScript-Framework, kein Cloud-Dienst". OpenCode schlägt Hugo + Tailwind Standalone + Git-Webhook vor. Baut es. Deployed es.

Die Qualität kommt nicht durch langes Sitzen, sondern durch den Skill-Loop: Bauen, screenshotten, bewerten, verbessern. 19 Logo-Iterationen. Null Handarbeit.

---

## So fängst du an

Du brauchst OpenCode, ein Hugo-Projekt und die Skills aus meinem Repo. Kopiere sie in dein `.opencode/skills/` Verzeichnis — den Rest macht der Skill automatisch. Die Lizenz (MIT) erlaubt dir, alles zu nutzen und anzupassen.

→ [github.com/steff-sson/blog.weitzelnet.com](https://github.com/steff-sson/blog.weitzelnet.com) — Code dieser Seite, inklusive Skills

| Skill | Zweck | Lizenz |
|-------|--------|--------|
| `website-builder` | Hugo-Seite bauen + Review-Loop | MIT |
| `logo` | Logo generieren + iterieren | MIT |

Der Skill für neue Blog-Posts:
→ [github.com/steff-sson/blog-builder](https://github.com/steff-sson/blog-builder) (MIT)
