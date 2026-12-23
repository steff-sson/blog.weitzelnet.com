---
title: "Eine Website nebenbei gebaut, mit KI"
date: 2026-09-01
lastmod: 2026-12-23
draft: false
description: "Ich gab die Richtung vor, die KI baute, prüfte und besserte nach. Wie das ging und wie du es selbst ausprobieren kannst."
stand: laeuft
zeichnung: seite
---

Nach 19 Runden stand das Logo. Gezeichnet habe ich davon keine einzige, ich habe am Ende nur gesagt: „Nummer 17.“

So ist die ganze Seite entstanden. Ich wollte etwas Persönliches, das nicht nach der nächsten Softwarefirma aussieht, und habe den Auftrag an [OpenCode](https://opencode.ai) gegeben. Das ist ein Programm für die Kommandozeile, das mit einem KI-Modell deiner Wahl arbeitet. Es liest Dateien, schreibt Code und erledigt Aufgaben auf Zuruf.

Inzwischen sieht die Seite anders aus, Logo inklusive. Die Arbeitsweise ist geblieben.

## Anleitungen statt langer Befehle

Ohne Vorbereitung müsste ich bei jedem Durchgang dasselbe tippen: Mach ein Bild von der Seite, bewerte es, verbessere sie, fang von vorn an. Deshalb steht der Ablauf in einer Textdatei. OpenCode nennt so etwas einen Skill.

Zwei davon haben die meiste Arbeit gemacht. `website-builder` baut die Seite, `logo` entwirft Zeichen. Beide arbeiten im Kreis: Sie bauen etwas, machen ein Bildschirmfoto und lassen es von einem zweiten KI-Helfer beurteilen, der auf Abstände, Farben und Lesbarkeit achtet. Dann bessern sie nach. Das funktioniert auch, während ich etwas anderes tue.

Meine Aufgabe war das Urteil. „Zu viel Abstand“, „die Farbe passt nicht“, solche Sätze reichten meistens.

## Augen und Gedächtnis

Von allein kann die KI weder meine Notizen lesen noch sehen, was sie gebaut hat. Dafür gibt es Verbindungen zu anderen Programmen, kurz MCP. Stell sie dir wie Telefonleitungen vor.

Eine Leitung führt zu Obsidian, wo meine Notizen als einfache Textdateien liegen. So muss ich nicht jedes Mal neu erklären, worum es geht. Die zweite führt zu Playwright, das Webseiten in verschiedenen Größen öffnet und fotografiert. Eine dritte zur Websuche Exa habe ich seltener gebraucht.

In der Konfiguration sieht das so aus:

```json
{
  "mcp": {
    "obsidian-vault": {
      "type": "local",
      "command": ["mcpvault", "/pfad/zu/deinen/notizen"]
    },
    "playwright": {
      "type": "local",
      "command": ["npx", "@playwright/mcp@latest", "--headless"]
    },
    "exa": {
      "type": "remote",
      "url": "https://mcp.exa.ai/mcp"
    }
  }
}
```

Mehr dazu steht in der [Dokumentation von OpenCode](https://opencode.ai/docs/mcp-servers).

## Selbst ausprobieren

Du brauchst einen Rechner mit Kommandozeile, Git und [Hugo](https://gohugo.io), das Programm, das aus Textdateien Webseiten macht. Warum ich es mag, steht [in einem eigenen Beitrag](/blog/hugo-warum/).

Zuerst installierst du OpenCode und verbindest es mit einem KI-Modell:

```bash
curl -fsSL https://opencode.ai/install | bash
```

Dann holst du dir meine Seite als Startpunkt. Die beiden Skills liegen im Ordner `.opencode/skills/` und werden automatisch erkannt.

```bash
git clone https://github.com/steff-sson/blog.weitzelnet.com.git blog
cd blog
opencode
```

Jetzt sagst du, was du willst:

> Starte website-builder. Ich will eine persönliche Seite.

Ein eigenes Logo geht genauso, mit `logo` statt `website-builder`. Beide Skills darfst du kopieren und verändern, sie stehen unter der MIT-Lizenz.

Gefällt dir das Ergebnis, baut der Befehl `hugo` die fertige Seite in den Ordner `public`. Den lädst du bei einem beliebigen Anbieter hoch, zum Beispiel so:

```bash
rsync -avz public/ benutzer@server:/verzeichnis/zum/ziel
```

Fürs Schreiben gibt es übrigens auch einen Skill, den [blog-builder](https://github.com/steff-sson/blog-builder).
