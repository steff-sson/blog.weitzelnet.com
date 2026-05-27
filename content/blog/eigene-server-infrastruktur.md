---
title: "46 Container, 0 Ausfälle — warum ich eigene Server betreibe"
date: 2026-07-01
draft: false
description: "7 Docker-Stacks, 46 Container, eigener Server. Kein AWS, kein Azure. Warum ich mich bewusst gegen die Cloud entschieden habe — und was das mit Kontrolle, Kosten und Datenschutz zu tun hat."
---

Letztes Jahr saß ich vor der Cloud-Rechnung und dachte: Wofür zahle ich eigentlich? Die Server liefen. Aber unklare Datenpfade, intransparente Preise – ich fühlte mich wie ein Mieter auf fremdem Grund.

Also zog ich Stack für Stack um. Admin zuerst, dann AI, Cloud, Media, Smart Home, Paperless, zuletzt die Web-Services. Jeder Stack ein eigenes Projekt, immer dann wenn eh eine Verlängerung anstand.

Heute laufen 46 Container auf einem Server. Fixe Kosten. DSGVO-konform. Kein AWS, kein Azure. Und das Verrückte: In über einem Jahr kein ungeplanter Ausfall.

War das kompliziert? Nein, nur anders. Statt Klick-Menüs: Docker-Compose und systemd. Statt API: SSH. Am Ende fühlt es sich nicht nach mehr Arbeit an – sondern nach mehr Kontrolle.

Eigene Server sind kein Rückschritt. Sie sind die Entscheidung, Herr seiner Infrastruktur zu sein. Das gibt mir keine Cloud der Welt.

## Und so kannst du das auch bauen

**Was ich gelernt habe:** Nicht alles auf einmal umziehen. Ein Stack pro Monat, immer wenn eine Verlängerung ansteht. So bleibt es überschaubar und jedes Teil funktioniert, bevor das nächste dran ist.

**Der Tech-Stack:**
- **Ein Server** (Arch Linux) — reicht für 46 Container
- **Docker + docker-compose** — jeder Stack in eigener Compose-Datei
- **SWAG (nginx)** — Reverse-Proxy mit Authelia + CrowdSec
- **systemd** — für Nicht-Docker-Dienste (opencode, Webhook)

**Was ich anders machen würde:** Früher anfangen. Der Umzug hat sich jedes mal einfacher angefühlt als ich dachte. Die Angst vor eigener Infrastruktur ist größer als die Arbeit – die Arbeit ist überschaubar, die Kontrolle danach ist es wert.
