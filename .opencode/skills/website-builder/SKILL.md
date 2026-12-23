---
name: website-builder
description: Generischer Hugo+Tailwind-Website-Builder mit visuellem Review. Erkennt Hugo-Projekte, baut Content+Layouts, screenshotet via Playwright MCP, reviewed via vision-reviewer Subagent, iteriert.
license: MIT
compatibility: opencode
---

# website-builder

Hugo+Tailwind-Website-Builder mit visuellem Review-Loop. Maximal 3 Iterationen.

## Constraints

- **DSGVO:** Keine Cookies, kein Tracking, kein Analytics, keine externen Fonts ohne Local-Fallback.
- **Sprache:** Content auf Deutsch, Hugo `languageCode = "de-DE"`.
- **Stil:** Existierenden Projekt-Stil respektieren. Keine Refactors ohne Auftrag.
- **Iterationen:** Maximal 3. Nach Durchlauf 3 abbrechen, Stand dokumentieren.

---

## 1. DETECT — Projekt erkennen

1. Suche im Projektverzeichnis nach `hugo.toml` oder `hugo.yaml`. Falls keins vorhanden:
   - Frage User: »Soll ich ein Hugo-Projekt aus bestehendem Projekt aufsetzen? Verfügbar: `~/github/blog.weitzelnet.com/`. Abbruch möglich.«
   - Nur bei Bestätigung: kopiere das Quell-Projekt, säubere es (Inhalt, öffentliche Dateien, Deployment-Konfiguration entfernen) und richte neues Projekt ein.
   - Bei Ablehnung: abbrechen, melden »Kein Hugo-Projekt gefunden.«
2. Suche nach `tailwind.config.js` oder `tailwind.config.ts`. Falls keins vorhanden: Projekt nutzt reines CSS, alle Tailwind-Schritte unten überspringen und `assets/css/main.css` direkt bearbeiten.
3. Falls `agents.md` existiert: einlesen. Enthaltene Konventionen (Layout-Namen, Content-Types, Farbpalette, Typografie-Skala) strikt befolgen.
4. Prüfe Ordnerstruktur: `content/`, `layouts/`, `assets/css/`, `static/`. Fehlende Ordner bei Bedarf anlegen.
5. Lies `hugo.toml`/`hugo.yaml` um Basis-URL, Titel, Language-Code und Theme zu ermitteln.
6. Lies vorhandene Layouts in `layouts/` und Partial-Templates in `layouts/partials/`, um existierende Blöcke wiederzuverwenden (Header, Footer, Nav).

---

## 2. BUILD — Content & Layouts

1. **Content (Markdown):** Neue Seiten unter `content/` als `.md`-Dateien anlegen. Frontmatter: `title`, `date`, `draft: false`. Hugo-Shortcodes nur verwenden, wenn bereits im Projekt definiert.
2. **Layouts (Go-Templates):** `layouts/_default/single.html`, `layouts/_default/list.html`, `layouts/index.html` erstellen/ändern. Immer `{{ partial "head.html" . }}` und `{{ partial "footer.html" . }}` einbinden, falls vorhanden.
3. **Tailwind CSS (nur mit Tailwind-Config):** Alle Styling-Klassen inline in Templates verwenden (`class="container mx-auto px-4"`). Keine separaten CSS-Dateien außer `assets/css/main.css` mit `@tailwind base; @tailwind components; @tailwind utilities;`.
4. **Responsive:** Mobile-First mit Tailwind-Breakpoints (`sm:`, `md:`, `lg:`, `xl:`). Viewport-Meta-Tag in `<head>`.
5. **Accessibility:** Semantisches HTML (`<header>`, `<main>`, `<nav>`, `<footer>`). `alt`-Attribute für Bilder. Kontrast beachten (Tailwind-Farbklassen). `sr-only`-Klasse für Screenreader-Texte.

---

## 3. SERVE — Build & Screenshot

1. Nur mit Tailwind-Config: Führe Tailwind-CSS-Build aus:
   ```
   tailwindcss -i ./assets/css/main.css -o ./static/css/main.css
   ```
2. Starte Hugo-Dev-Server:
   ```
   hugo server --bind 0.0.0.0 --port 1313 --disableLiveReload=false
   ```
   Server läuft auf `http://localhost:1313`.
3. Warte 2 Sekunden bis Hugo initial gebaut hat.
4. **Screenshots via Playwright MCP:**
   - Desktop (1280×800, `browser_navigate` → `browser_take_screenshot`)
   - Mobile (390×844, `browser_resize` → `browser_take_screenshot`)
   - Speichere als `screenshot_desktop.png` und `screenshot_mobile.png` im Projekt-Root.
5. Hugo-Server läuft im Hintergrund weiter (für Live-Reload während Iterationen).

---

## 4. REVIEW — Vision-Reviewer

1. Rufe Subagent `vision-reviewer` via Task-Tool auf:
   ```
   Task(subagent_type="vision-reviewer", prompt="Review Screenshot ...")
   ```
2. Übergib den Pfad zu `screenshot_desktop.png` und `screenshot_mobile.png`.
3. Der vision-reviewer bewertet:
   - **Layout:** Struktur, Whitespace, visuelle Hierarchie
   - **Typografie:** Lesbarkeit, Schriftgrößen, Zeilenabstände, Kontrast
   - **Farben:** Konsistenz, Kontrast, Dark-Mode falls vorhanden
   - **Spacing:** Padding/Margin-Konsistenz, vertikaler Rhythmus
   - **Responsive:** Mobile vs. Desktop, Breakpoints, Overflow
   - **Accessibility:** Tastatur-Navigation, ARIA-Labels, Screenreader-Tauglichkeit
4. Vision-Reviewer liefert eine priorisierte Liste von Issues (Critical, High, Medium, Low).

---

## 5. ITERATE — Fix & Repeat

1. Issues aus Review abarbeiten, sortiert nach Priorität (Critical → High → Medium). Low nur bei Restzeit.
2. Änderungen an Templates/Content durchführen. Hugo-Server lädt automatisch neu (Live-Reload).
3. Nach Fixes, nur mit Tailwind-Config: Tailwind-CSS erneut builden (falls neue Klassen hinzugefügt wurden):
   ```
   tailwindcss -i ./assets/css/main.css -o ./static/css/main.css
   ```
4. Erneut Screenshots erstellen (Desktop + Mobile, siehe Phase 3, Schritt 4).
5. Erneut `vision-reviewer` aufrufen (Phase 4).
6. Iterationszähler erhöhen. Nach 3 Iterationen abbrechen.
7. Status an User melden: Anzahl Iterationen, offene Issues, Screenshot-Pfade.

---

## Hugo-Server stoppen

Am Ende der Session nach Absprache: `hugo server`-Prozess beenden.
