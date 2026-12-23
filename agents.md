# agents.md: Kontext für KI-Werkzeuge

Quellcode von „Läuft bei mir“ (https://blog.weitzelnet.com), einem privaten Blog über Basteleien von zu Hause. Statische Seite mit Hugo.

## Regeln

- Keine Cookies, kein Tracking, keine Inhalte von fremden Servern. Schriften liegen in `static/fonts/`.
- Der Name des Betreibers steht nur in Impressum und Datenschutz, nirgends sonst. Kein Beruf, kein Arbeitgeber, keine Vereinsnamen.
- Keine Secrets, internen Adressen oder Pfade mit Benutzernamen in versionierten Dateien.
- Nichts behaupten, was sich nicht belegen lässt. Zahlen, die schnell veralten, weglassen.
- Erst live, wenn der Betreiber freigegeben hat. Entwürfe behalten `draft: true`.

## Texte

- Deutsch, verständlich ohne Technikwissen, Ich-Form, Anrede „du“. Fachwörter erklären oder weglassen.
- Kurze und lange Sätze mischen, keine Schlagwortketten, keine automatischen Dreiergruppen.
- Maßstab für den Ton: `content/blog/echo-dot-ohne-alexa-home-assistant-sonos.md`.
- Anführungszeichen „so“, Gedankenstriche sparsam, keine Ausrufezeichen.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `content/blog/`, `content/projekte/` | Artikel und Projektseiten |
| `layouts/partials/zeichnungen/` | Figuren als SVG; Texte dazu in `zeichnungen-liste.html` |
| `assets/css/main.css` | reines CSS, Hugo minifiziert es beim Bauen |

Felder im Kopf einer Seite:

- `description` (Blog) oder `warum` (Projekte): Beschreibung für Suchmaschinen
- `einleitung`: Satz unter der Überschrift, nur bei Übersichten
- `stand`: `laeuft`, `laeuft-wieder`, `hinkt`, `sitzt` oder `liegt`. Ehrlich vergeben.
- `zeichnung`: Name der Figur, bei Blogartikeln und Projekten
- `ki_hinweis`, `tech_stack`, `repo_url`: nur bei Projekten

## Bauen und veröffentlichen

```bash
hugo server      # Vorschau
hugo --minify    # Ausgabe in public/
```

Ein Push auf `main` löst über einen Webhook den Bau auf dem Server aus.

## Lizenz

Code unter MIT, Texte und Bilder unter CC BY-NC-ND 4.0.
