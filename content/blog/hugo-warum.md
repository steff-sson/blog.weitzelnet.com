---
title: "Static Sites ohne Node.js — mein Stack für 2026"
date: 2026-05-12
draft: false
description: "Ich brauchte einen Blog. Ohne Tracking, ohne Cookie-Banner, ohne Wartung. Am Ende war Hugo die richtige Wahl — aber der Weg dahin war eine Frage der Haltung, nicht der Technik."
---

Ich brauchte einen Blog. Kein Tracking, kein Cookie-Banner, keine Wartung. Einfach schreiben, veröffentlichen, fertig.

Klingt einfach. Aber jede Plattform wollte entweder meine Daten, mein Geld oder meine Zeit für Wartung. Also hab ich mich gefragt: Was brauche ich wirklich?

Die Antwort war Hugo. Ein Binary, kein Node, kein Docker. Ich hab genug Container am Laufen (7 Stacks, 30+ Services), ich will nicht noch einen bauen, nur um HTML zu generieren.

Deployment: Push auf `main`, mein Server pullt und baut. Kein GitHub Actions, kein externer Dienst.

## Warum nicht was anderes?

Weil ich keine Plattform will, die mir entweder mein Geld, meine Daten oder meine Zeit für Updates abnimmt. Ich hab Node nicht auf meinem Server und das bleibt so. Hugo denkt in Markdown und Content-Ordnern – das passt zu mir.

## Was bleibt

Die Seite lädt in unter einer Sekunde, hat kein Tracking, keinen Cookie-Banner, keine Runtime-Dependencies. Ich muss an nichts denken. Das ist die Art von Technik, die auch in 5 Jahren noch läuft.

## Und so kannst du das auch bauen

**Was ich gelernt habe:** Die beste Technik ist die, die du vergessen kannst. Hugo + Tailwind Standalone sind zwei Binaries, die seit Monaten laufen ohne dass ich sie einmal anfassen musste. Kein Update, kein Patch, kein Security-Alert. Das ist für mich "richtige" Infrastruktur.

**Der Tech-Stack:**
- **Hugo** — ein Binary, kein Node, kein Docker
- **Tailwind CSS Standalone** — CLI-Binary, kein npm
- **Git-Webhook** — Push auf main, Server baut neu
- **SWAG (nginx)** — serviert statische Dateien
- **systemd** — ein Timer für den Webhook, fertig

**Das kannst du dir schenken:** GitHub Actions, Netlify, Vercel, Cloudflare Pages, Cookie-Banner, Tracking-Script, Build-Orchester. Mein Blog hat nichts davon – und läuft besser.
