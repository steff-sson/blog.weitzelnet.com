---
name: logo
description: Design minimal SVG logos and icon-marks — brand-first, pure vector, iteratively refined
license: MIT
compatibility: opencode
metadata:
  audience: designers, developers
  workflow: iterative-svg
---

## What I do

I guide the agent through SVG logo design — from brand briefing to final export.
I enforce design principles, generate multiple variants, and validate against constraints.

## When to use me

Use this skill when:
- Designing or refreshing a logo, wordmark, icon-mark, or favicon
- Generating SVG logo variants for comparison
- Iterating on existing SVG logos with constraint checks

## Core Principles

### 1. Brand first, design second
- Describe the product/person/brand — let the design follow (see [[briefing.md|Briefing]])
- No pre-conceived visual ideas before understanding the brand
- The logo must work in context (on a website, in a header, as a favicon)

### 2. Pure SVG — no image generation
- Write SVG directly as XML markup
- Use `<path>`, `<polygon>`, `<circle>`, `<rect>`, `<line>` — simple primitives
- No embedded images, no `<foreignObject>`, no CSS that doesn't render standalone
- Flat fills only (no gradients unless explicitly requested)

### 3. Multi-variant exploration
- Generate 3 distinct logo concepts first
- Create an HTML comparison page showing all variants at three sizes:
  - 16×16 (favicon size)
  - 32×32 (tab icon)
  - Actual header size (e.g., 200×40 or based on viewBox)
- Let the user pick a direction, then iterate

### 4. Iterative refinement
- After the user selects a concept, refine in ~30s cycles
- Each iteration: adjust one aspect (spacing, scaling, color, shape)
- Show before/after in the comparison page

### 5. Production-ready output
- Write final SVGs directly to `static/img/` (for Hugo sites) or the appropriate project directory
- Favicon: `static/img/favicon.svg`
- Logo: `static/img/logo.svg`
- ViewBox with clean integer dimensions
- Valid XML, no console errors when opened in browser

## Constraints (enforce strictly)

- Maximum 3 colors per logo
- Must be readable at 16×16px (favicon size)
- No generic script/handwriting fonts
- No purple-to-blue SaaS gradients
- No AI/robot/brain motifs unless explicitly requested
- No 3D, no shadows, no opacity effects in favicon
- Transparent background by default
- Colors must have sufficient contrast (WCAG AA minimum for text elements)

## Models

| Phase | Modell | Begründung |
|---|---|---|
| **Briefing + Generation** | `opencode-go/deepseek-v4-flash` | Geometrisch präzise, 31.650 req/5h — für Logos ideal |
| **Qualitätseskalation** | `opencode-go/qwen3.6-plus` | Besser bei Formbalance + organischen Formen, 3.300 req/5h |

Standard: `deepseek-v4-flash`. Eskalation auf `qwen3.6-plus` wenn der logo-reviewer nach 2 Iterationen noch 🔴 bei Skalierbarkeit oder Formbalance meldet.

## Workflow

### Phase 1: BRAND BRIEFING
1. Stelle alle 10 Fragen aus [[briefing.md|briefing.md]]
2. User antwortet → Briefing-Dokument im Chat festhalten

### Phase 2: BRIEFING-CHECK
1. Prüfe gegen Checkliste in [[briefing.md|briefing.md]] (Vollständigkeit? Widersprüche? "describe the product, not the visual"?)
2. Falls Lücken → nachfragen, zurück zu Phase 1
3. Briefing final bestätigen lassen

### Phase 3: GENERATION (3 Konzepte)
1. Lade `references/path-patterns.md` und `references/logo-techniques.md` als Kontext
2. Generiere 3 Konzepte basierend auf dem Briefing
3. Verwende `references/icon-design.md` bei Icon/Favicon-Fokus
4. Kopiere `references/preview.html` ins Arbeitsverzeichnis
5. Für jedes Konzept: SVG schreiben, in `variants.js` eintragen
6. Preview unter `file:///home/stef/tmp/logo-preview.html` via `xdg-open` öffnen

### Phase 4: AUTOMATED REVIEW LOOP
1. Screenshot via Playwright MCP (`browser_navigate file:///home/stef/tmp/logo-preview.html` → `browser_take_screenshot`)
2. Call `logo-reviewer` Subagent via Task-Tool mit Screenshot-Pfad
3. Issues abarbeiten, SVG korrigieren, Preview regenerieren
4. Wenn nach 2 Iterationen noch 🔴 bei Skalierbarkeit/Formbalance:
   - Wechsel auf `// model: opencode-go/qwen3.6-plus`
   - 1 zusätzliche Iteration
5. Max 4 Iterationen (3 Standard + 1 Eskalation)
6. Bei offenen Issues und < max Iterationen: zurück zu Schritt 1

### Phase 5: HUMAN REVIEW
1. Open preview.html via `xdg-open ~/tmp/logo-preview.html`
2. User wählt Konzept, gibt Feedback
3. Bei Bedarf `references/optimization.md` laden und SVGO anwenden

### Phase 6: FINALIZE
1. Schreibe SVGs in Projektverzeichnis
2. Favicon + Logo + Dark-Variante (`-dark.svg`) falls farbig
3. `xmlns` prüfen, `viewBox` tight, keine Editor-Metadaten

## Reference Files

| Datei | Wann laden |
|---|---|
| `briefing.md` | **Phase 1-2**: Brand Briefing + Check |
| `references/path-patterns.md` | **Phase 3**: Pfad-Templates, Arc-Flags |
| `references/logo-techniques.md` | **Phase 3**: Ideation, Negative Space, Dark Mode, Checkliste |
| `references/icon-design.md` | **Phase 3**: Nur bei Icon/Favicon-Fokus |
| `references/optimization.md` | **Phase 6**: SVGO beim Finalisieren |
| `references/preview.html` | **Phase 3-5**: Kopieren ins Arbeitsverzeichnis |

## Anti-patterns to avoid

- "Describe exactly what you want visually" — instead, describe the brand
- Generating only one variant and asking for feedback
- Using `<text>` elements without checking font availability (use system fonts or paths)
- Creating logos that only work at large sizes
- Forgetting to test at 16×16
- Adding decorative elements that don't survive scaling
- Hardcoding `width`/`height` without `viewBox` — always use `viewBox`
- Skipping the Briefing-Check (Phase 2) — results in directionless designs
