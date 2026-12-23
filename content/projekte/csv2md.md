---
title: "csv2md"
date: 2026-04-29
draft: false
repo_url: "https://github.com/steff-sson/csv2md"
tech_stack:
  - Python 3.11+
  - systemd
  - CSV
ki_hinweis: true
zeichnung: tabelle
stand: liegt
ergebnis: "Bei mir nicht mehr im Einsatz"
warum: "Holt eine Spalte aus einer CSV-Tabelle und schreibt sie als Markdown-Datei. Ich wollte das nicht mehr von Hand kopieren."
---

Tabellen im CSV-Format landen überall, in Mails genauso wie auf Servern. Ich brauchte daraus oft nur eine einzige Spalte, als saubere Textdatei für Webseiten oder Dokumentation. **csv2md** nimmt mir das Kopieren ab.

Bei mir läuft das Werkzeug inzwischen nicht mehr, du kannst es aber weiter nutzen.

## Was es kann

- Die Tabelle liegt auf der Festplatte oder unter einer Webadresse.
- Das Trennzeichen erkennt csv2md selbst.
- Doppelte Einträge fallen weg, wobei Groß- und Kleinschreibung zählt.
- Es fragt dich nach den Angaben oder läuft ohne Rückfragen, auf Wunsch stündlich, täglich oder wöchentlich.
