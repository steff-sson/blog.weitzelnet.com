---
title: "taunus3-gartenbegehung"
date: 2026-04-29
draft: false
repo_url: "https://github.com/steff-sson/taunus3-gartenbegehung"
tech_stack:
  - Flask
  - Python
  - WeasyPrint
  - CSV
  - Gunicorn
  - systemd
ki_hinweis: true
stand: laeuft
ergebnis: "87 Kleingärten · seit 2024 Produktivbetrieb"
warum: "Papierformulare, handschriftlich ausgefüllt, jahrelang abgeheftet. Ein Kleingartenverein bat mich, das zu digitalisieren. Von der Anforderungsanalyse bis zum Systemd-Service – ein echtes Full-Stack-Projekt mit direktem Nutzen für Menschen."
---

**taunus3-gartenbegehung** ist ein Full-Stack-Formular zur Dateneingabe von Gartenbegehungen, entwickelt für den Kleingartenverein Taunusgärten Anlage 3 e.V.

## Features

- Dynamisches Formular (Felder aus CSV-Konfiguration)
- PDF-Generierung aus Formulardaten
- Jahrweise getrennte CSV-Datenhaltung
- Produktions-Deployment mit Gunicorn + systemd
- Vollständig über Konfigurationsdatei steuerbar

## Entstehung

Ein praktisches Projekt zur Digitalisierung eines vorher papierbasierten Prozesses – von der Anforderungsanalyse bis zum produktiven Einsatz.
