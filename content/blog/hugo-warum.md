---
title: "Hugo ohne Node.js — mein Deployment-Workflow"
date: 2026-05-12
draft: false
description: "Ich brauchte einen Blog. Kein Tracking, kein Cookie-Banner, keine Wartung. Zwei Binaries, ein Server, kein Node."
---

Ich brauchte einen Blog. Kein Tracking, kein Cookie-Banner, keine Wartung. Einfach schreiben, veröffentlichen, fertig.

## Mein Weg

Hugo gegen Astro, gegen Eleventy. Am Ende zählte nur eins: Single-Binary-Philosophie. Hugo ist ein Binary, Tailwind ein Binary. Kein Node, kein npm, kein Docker-Container, nur um HTML zu bauen.

Deployment: GitHub-Webhook statt CI-Service. Push auf main, Server pullt, Server baut, Server deployed. Kein GitHub Actions, kein Netlify, kein Vercel.

## Tech-Doku

Dein Deployment-Script — `deploy.sh`:

```bash
#!/bin/bash
set -e

REPO_DIR="[BLOG-REPO]"
WEB_DIR="[WWW-PFAD]"
LOG="[LOG-PFAD]/deploy.log"
DOMAIN="[DOMAIN]"

cd "$REPO_DIR"
git pull origin main
tailwindcss -i ./assets/css/main.css -o ./static/css/main.css --minify
hugo --minify --buildFuture -d "$WEB_DIR" --baseURL "https://$DOMAIN"

if [ -f "$WEB_DIR/index.html" ]; then
  echo "$(date): Deploy erfolgreich" >> "$LOG"
else
  echo "$(date): FEHLER — Hugo hat kein index.html gebaut" >> "$LOG"
  exit 1
fi
```

SWAG nginx config für statische Auslieferung:

```nginx
server {
  listen 443 ssl;
  listen [::]:443 ssl;
  http2 on;

  root /config/www/blog;
  index index.html;

  server_name [DOMAIN];

  include /config/nginx/ssl.conf;
  include /config/nginx/robots-allow.conf;

  location / {
    try_files $uri $uri/ =404;
  }
}
```

## Retro

Kein `node_modules`-Albtraum. Kein Update-Stress. Kein Build-Orchester. Zwei Binaries, die seit Monaten laufen, ohne dass ich sie einmal anfassen musste.

## Next

RSS-Feed — Hugo built-in, drei Zeilen Config. Und eine Newsletter-Anbindung.

---

→ github.com/steff-sson/blog.weitzelnet.com (deployment/setup.sh erzeugt alle Configs)
→ github.com/steff-sson/blog-builder (Skill für neue Blog-Posts)
