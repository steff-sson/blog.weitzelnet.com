---
title: "Warum ich diese Seite mit Hugo baue"
date: 2026-05-27
lastmod: 2026-12-23
draft: false
description: "WordPress war mir zu viel, Grav zu sperrig. Hugo ist ein einziges Programm, das aus Textdateien eine Website macht. Das hilft auch, wenn eine KI mitbaut."
tags:
  - kommentar
stand: laeuft
zeichnung: stoppuhr
---

Eine halbe Stunde habe ich einmal gebraucht, um ein Menü zu verschieben. Das war mit Grav, einem Baukasten für Websites, und danach wusste ich: So wird das nichts mit uns.

Dabei wollte ich nur schreiben und veröffentlichen, ohne Cookie-Banner und ohne ein Kontaktformular, das Spam einsammelt. WordPress wäre die naheliegende Antwort gewesen. Für eine Seite, die nur Texte zeigen soll, sind mir die vielen Erweiterungen und ihre ständigen Updates aber zu viel Pflege.

## Ein Programm, ein Ordner

Hugo nimmt meine Textdateien und macht daraus fertige Webseiten. Für diese hier braucht es auf meinem Rechner weniger als eine Sekunde. Heraus kommt ein Ordner, den ich auf jeden Webserver legen kann, und auf dem Server selbst muss dafür weder eine Datenbank noch PHP laufen.

Hugo besteht aus einer einzigen Datei, die ich herunterlade und starte. Viele andere Werkzeuge holen sich vor jedem Bau erst Hunderte kleiner Pakete aus dem Netz. Das geht lange gut, bis eines davon nicht mehr zum Rest passt. Dann steht die Seite still, obwohl ich am Text gar nichts geändert habe.

## Warum das mit KI noch mehr zählt

An dieser Seite arbeitet eine KI mit. Sie schlägt etwas vor, baut die Seite, sieht sich das Ergebnis an und bessert nach. Zehn solcher Runden sind schnell beisammen, und wenn jede nur Sekunden dauert, bleibe ich dran.

Außerdem kann weniger schiefgehen. Die KI schreibt eine Textdatei, Hugo liest sie beim nächsten Bau. Taucht ein Fehler auf, muss ich ihn nur an zwei Stellen suchen.

Fertige KI-Baukästen für Websites habe ich auch probiert. Sie erfanden Bausteine, die es nicht gab, und ich war vor allem mit Korrekturlesen beschäftigt.

## Was Hugo nicht kann

Kommentare, eine Anmeldung oder ein Warenkorb gehören nicht dazu, weil die fertigen Seiten sich nicht mehr verändern. Wer so etwas braucht, muss einen weiteren Dienst anbinden oder nimmt gleich ein anderes System.

Mir fehlt davon nichts. Wie die Seite gebaut ist, kannst du dir [auf GitHub ansehen](https://github.com/steff-sson/blog.weitzelnet.com).
