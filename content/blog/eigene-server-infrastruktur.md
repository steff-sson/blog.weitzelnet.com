---
title: "46 Container, 0 Ausfälle — warum ich eigene Server betreibe"
date: 2026-07-01
draft: false
description: "7 Docker-Stacks, 46 Container, eigener Server. Kein AWS, kein Azure. Warum ich mich bewusst gegen die Cloud entschieden habe."
---

Letztes Jahr saß ich vor der Cloud-Rechnung und dachte: Wofür zahle ich eigentlich?

## Mein Weg

Stack für Stack umgezogen: admin, ai, cloud, media, paperless, smart, www. Jeder Stack ein `docker-compose.yml`. Kein Kubernetes, kein Over-Engineering.

Angefangen mit Admin-Diensten (SWAG, Authelia, CrowdSec), dann AI (Ollama, Open WebUI), Cloud (Nextcloud, Vaultwarden), Media (Jellyfin, Sonarr, Radarr), Smart Home (Home Assistant, ESPHome), Paperless (Paperless-ngx) und zuletzt die Web-Services (Blog, Docsify).

## Tech-Doku

Die Verzeichnisstruktur:

```
~/docker/
  admin/       SWAG, Authelia, CrowdSec
  ai/          Ollama, Open WebUI
  cloud/       Nextcloud, Vaultwarden
  media/       Jellyfin, Sonarr, Radarr
  smart/       Home Assistant, ESPHome
  paperless/   Paperless-ngx
  www/         Blog, Docsify
```

Nicht-Docker-Dienste laufen als systemd-Unit. Das Webhook-Pattern sieht so aus:

```
[Unit]
Description=GitHub Webhook Server
After=network.target

[Service]
Type=simple
User=[BENUTZER]
ExecStart=/usr/bin/webhook -hooks [WEBHOOK-PFAD]/hooks.json -port 9002
Restart=always

[Install]
WantedBy=multi-user.target
```

## Retro

Weniger Arbeit als befürchtet. Eigene Server bedeuten nicht mehr Arbeit, sondern mehr Kontrolle. Die Backup-Strategie (btrfs + Duplicati → Strato Cloud) ist solide — die kriegt einen eigenen Post.

## Next

Ein Monitoring-Dashboard (Uptime-Kuma oder Eigenbau). Keine KI, keine Spielereien — einfache Lösungen, die funktionieren.

Repo: [github.com/steff-sson](https://github.com/steff-sson) — [blog-builder](https://github.com/steff-sson/blog-builder) (Deployment-Skill)
