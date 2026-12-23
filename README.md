# blog.weitzelnet.com

Quellcode von „Läuft bei mir“, einem privaten Blog über Basteleien von zu Hause.
Statische Seite mit Hugo. Keine Cookies, kein Tracking.

## Lokal ansehen und bauen

Gebraucht wird nur [Hugo](https://gohugo.io/installation/).

```bash
hugo server      # Vorschau unter http://localhost:1313
hugo --minify    # fertige Seite in public/
```

## Deployment

Die Site wird bei jedem Push auf `main` automatisch aktualisiert:

```
GitHub Push → Webhook → git pull → hugo --minify → Nginx
```

### Setup (einmalig auf dem Server)

**Voraussetzungen auf dem Server:** Git, Hugo, webhook (`sudo pacman -S webhook`), systemd, SWAG/Nginx mit SSL.

```bash
# Repository klonen
git clone https://github.com/steff-sson/blog.weitzelnet.com.git

# Deployment-Konfiguration erzeugen
cd blog.weitzelnet.com
./deployment/setup.sh
```

Das Script fragt alle Pfade und Secrets ab und erzeugt die fertigen Konfigurationsdateien in `deployment/_output/`. Die genauen `sudo cp`-Befehle zeigt es am Ende an.

Ausführliche manuelle Anleitung (mit allen Configs als Copy/Paste): **DEPLOYMENT.md** (lokal, nicht im Repository).

## Projektstruktur

```
blog.weitzelnet.com/
├── content/              ← Markdown-Inhalte
├── layouts/              ← Hugo-Templates
├── static/               ← Bilder und Schriften
├── assets/               ← CSS und JavaScript
├── deployment/           ← setup.sh (heredocs → _output/)
└── hugo.toml
```

## Lizenz

- **Code** (Templates, CSS): MIT License
- **Content** (Texte, Bilder): CC BY-NC-ND 4.0
