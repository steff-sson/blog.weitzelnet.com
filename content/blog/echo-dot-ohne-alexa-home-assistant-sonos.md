---
title: "Alexa raus, Echo bleibt"
date: 2026-12-22
draft: true
description: "Mein Echo Dot von 2016 steuert Licht, Saugroboter und Sonos, ohne Amazon-Konto. Der Umbau dauerte einen Tag, das Wort „Computer“ deutlich länger."
tags:
  - smart-home
  - home-assistant
  - sonos
stand: laeuft
zeichnung: lautsprecher
---

„Saugwische Badezimmer", sagte ich an einem Dezembermorgen zu meinem Echo Dot. Verstanden hat er: „Look, we should bad times." Der Saugroboter blieb stehen.

Alexa kann nichts dafür, denn die läuft auf dem Gerät nicht mehr. Der Echo von 2016 hängt heute an meinem eigenen Server, schaltet das Licht, startet Musik und stellt Timer. Ein Amazon-Konto braucht er dafür nicht. Seine Antworten gibt er über die Sonos im Esszimmer, weil die besser klingt als der kleine Lautsprecher im Dot.

## Ein Linux für den Echo

Möglich macht das [TECHO5 Dot](https://github.com/HuskerMinion/techo5-dot), ein freies Projekt, das Amazons Betriebssystem durch ein kleines Linux ersetzt. Der Echo meldet sich danach bei [Home Assistant](https://www.home-assistant.io) an, der Zentrale für alles, was sich in unserer Wohnung schalten lässt.

Auf das Wort „Computer" hört der Echo selbst. Was ich danach sage, geht als Aufnahme an Home Assistant und wird dort in Text verwandelt. „Licht aus" erledigt die Zentrale direkt; bei freieren Sätzen hilft ein Sprachmodell, das meine Geräte kennt und auch das Wetter nachschlagen kann.

Dass die Antwort aus der Sonos kommt, ist bei TECHO5 schon vorgesehen. Man wählt den Lautsprecher in den Einstellungen aus.

## Erst sichern, dann umbauen

Ab Werk startet ein Echo nur Amazons Software, deshalb muss man ihn am Computer per USB-Kabel entsperren. Bei mir kam erschwerend hinzu, dass schon ein anderer Umbau darauf lief und Amazons System zu alt war. Ich habe also noch einmal von vorn begonnen und zwischendurch immer wieder den Speicher gesichert.

Diese Kopien würde ich niemandem ersparen, denn ein Fehler an der falschen Stelle kann das Gerät unbrauchbar machen. Den genauen Weg beschreiben die [Anleitung des Projekts](https://github.com/HuskerMinion/techo5/blob/main/docs/getting-started.md) und eine [deutsche Fassung aus der Community](https://github.com/chr-braun/techo5-dot-de).

Nach einem Tag lief der Echo. Alltagstauglich war er noch lange nicht.

## Wenn das Radio „Computer" sagt

TECHO5 bringt „Computer" als Aktivierungswort mit. In unserem Esszimmer sprang es allerdings auch bei Tischgesprächen an, und bei den Nachrichten im Deutschlandfunk. In 17 Stunden kam ich auf etwa zwölf echte Aufrufe und zehn falsche.

Eine strengere Einstellung half kaum, weil das Modell beide fast gleich bewertete. Also habe ich mit [wakesmith](https://github.com/HuskerMinion/wakesmith) ein eigenes trainiert. Die Familie sprach „Computer" ein, zum Teil quer durch den Raum, dazu kamen künstliche Stimmen. Am wertvollsten waren aber die Fehler: Jede falsche Auslösung wurde zum Beispiel dafür, worauf der Echo nicht hören soll. Gerechnet hat mein kleiner Server, gut drei Stunden lang in der Nacht.

Mittlerweile läuft die vierte Version. Im Test erkannte sie 60 von 74 Aufrufen, bei laufender Musik nur 19 von 28. Wer gegen die Anlage anredet, wiederholt sich also manchmal.

## Warum doch eine Cloud mithört

Die Spracherkennung wollte ich zu Hause behalten. Dann kam der Morgen mit den „bad times", und ich habe mehrere Systeme mit 126 Aufnahmen aus unserem Esszimmer verglichen.

| Spracherkennung | Befehle richtig | Dauer |
|---|---|---|
| Whisper „small" auf meinem Server | 75 % | 2,2 Sekunden |
| Google Chirp 3 in der Cloud | 86 % | 1,7 Sekunden |

Elf Prozentpunkte klingen nach wenig. Im Alltag entscheiden sie darüber, ob jemand den Satz noch einmal sagt oder gleich zum Lichtschalter geht. Seitdem nutze ich Chirp 3 über den Vermittler OpenRouter und lasse dort nur Anbieter zu, die nach eigener Angabe nichts speichern. Auch das Sprachmodell und die Stimme laufen auf fremden Rechnern.

Meine Lösung kommt demnach ohne Alexa aus, aber nicht ohne Cloud. Immerhin verlässt eine Aufnahme das Haus erst, wenn der Echo sein Wort gehört hat, und die lokale Erkennung steht als Ersatz bereit.

## Leiser, kürzer, still

Im Alltag zählen auch Kleinigkeiten. Sobald der Echo zuhört, dreht eine Automation die Sonos herunter, weil die Erkennung bei lauter Musik gern ins Englische kippte. Eine zweite lässt den Timer auf der Sonos klingeln, denn TECHO5 klingelt nur am Echo.

Nach jedem Schalten höre ich nur noch „Licht an" statt eines ganzen Satzes. Und wenn sich der Echo verhört hat, schweigt er. Eine Rückfrage würde das Mikrofon wieder öffnen, und dann unterhielte er sich mit dem Radio.

## Für wen sich das lohnt

Wer abends nur das Licht ausschalten will, kauft besser ein fertiges Gerät. Ich habe Tage in ein einziges Wort gesteckt, und bei Musiktiteln verhört sich der Echo immer noch zu oft.

Mir war es das wert. Ein zehn Jahre altes Gerät läuft weiter, die guten Lautsprecher waren ohnehin da, und wenn aus der Saugwische wieder „bad times" werden, kann ich nachsehen, warum.
