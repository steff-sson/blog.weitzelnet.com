---
title: "Warum Hugo das perfekte Framework für CI/CD ist – und was KI-Pipelines damit zu tun haben"
date: 2026-05-27
draft: true
description: "Hugo ist nicht einfach 'nur ein SSG'. Seine Single-Binary-Philosophie macht es zum idealen Baustein für CI/CD – und damit für KI-Workflows."
tags:
  - kommentar
---

Kennst du das Gefühl, wenn ein Tool so einfach ist, dass du vergisst, dass es da ist? Hugo ist dieses Tool. Aber das ist kein Bequemlichkeits-Feature. Die Single-Binary-Philosophie von Hugo – ein Programm, alles drin, keine Dependencies – ist eine architektonische Entscheidung. Eine, die CI/CD-Pipelines radikal vereinfacht. Und was für CI/CD gilt, gilt erst recht für KI-Pipelines.

Die meisten KI-Workflows scheitern nicht am Modell. Sie scheitern an der Infrastruktur drumherum.

## Der Status quo

Fast jedes Web-Framework braucht heute npm, Node.js oder einen Runtime-Switcher wie nvm. Für die lokale Entwicklung ist das okay. In einer CI/CD-Pipeline wird es zum Problem: Der Docker-Container muss erst alle Dependencies installieren. Der Cache muss warm sein. Die Node-Version muss exakt stimmen.

Ein typischer Next.js-Build braucht erst `npm ci`, dann Build, dann Export. Zwanzig Sekunden nur für `npm ci`. In Hugo: Binary geladen, ausgeführt, fertig.

In KI-Pipelines potenziert sich das Problem. Ich lasse LLMs Content generieren und direkt in den Build-Prozess einspeisen. Jedes Moving Part zwischen Modell und Ausgabe ist eine potentielle Fehlerquelle. Ein `node_modules`, das nicht mit der CI-Umgebung kompatibel ist, killt die ganze Pipeline. Und Fehler in automatisierten Pipelines sind schwer zu debuggen, weil sie oft erst im Produktions-Build auftreten.

## Drei Argumente für Hugo

**Erstens: Speed.** Hugo baut meine Website in etwa fünf Sekunden. Astro oder Next.js brauchen dreißig bis sechzig Sekunden – mit warmem Cache. Der Unterschied: Hugo muss keinen JavaScript-Bundel erstellen, kein SSR rendern, keine Datenbank abfragen. Es nimmt Markdown und spuckt HTML aus. In CI/CD summiert sich das über alle Umgebungen. Und wenn ich in einem KI-Workflow zehn Iterationen fahre, sind das schnell Minuten Unterschied.

**Zweitens: Eine Dependency.** Hugo hat genau eine Abhängigkeit – Hugo. Kein `node_modules`, kein `npm install`, kein `nvm use`, kein `npx`. Deployment bedeutet: Binary runterladen, ausführen, fertig. Ich kann den Build in einen Docker-Scratch-Container legen oder direkt auf dem Host laufen lassen. In KI-Pipelines heißt das: deterministischer Build. Das Modell bekommt immer dieselbe Umgebung. Keine "works on my machine"-Probleme. Die Reproducibility, die Machine Learning eigentlich auszeichnet, gilt dann auch für den Output-Kanal.

**Drittens: Statischer Output.** Hugo produziert HTML-Dateien. Kein Server-Side Rendering, keine Edge-Runtime, keine Datenbank-Connection, die im Build-Prozess leben muss. Ein Ordner mit HTML-Dateien auf der Platte. Das ist der einzige Output, den CI/CD braucht – und der einzige, den KI-Modelle zuverlässig generieren können. Ich kann LLM-Output als Markdown-Datei ablegen, Hugo liest sie beim nächsten Build, und fertig. Kein Parser, kein Renderer, keine API dazwischen.

## Die andere Seite

"Aber Hugo kann keine dynamischen Inhalte." Stimmt. Kommentare, Suche, Login? Alles Drittanbieter. Aber das ist kein Nachteil – es ist eine kluge Trennung. Jeder Dienst macht genau eine Sache. Die Pipeline bleibt einfach. Ich habe gelernt: Je klarer die Grenzen, desto stabiler das System. Hugo erzwingt diese Klarheit.

## Fazit

Das beste Framework für Pipelines ist das, das du nicht installieren musst. Hugo ist dieses Framework. Und je komplexer deine Pipeline wird – ob CI/CD oder KI – desto wertvoller wird diese Eigenschaft.

Wer seinen nächsten Blog mit Next.js startet, sollte wissen: Es geht auch ohne node_modules. Vielleicht sogar besser.

```
| Skill | Zweck | Lizenz |
|-------|-------|--------|
| blog-builder | Blog-Posts aus Vault-Projektnotizen | MIT |
```

→ [github.com/steff-sson/blog.weitzelnet.com](https://github.com/steff-sson/blog.weitzelnet.com)
→ [github.com/steff-sson/blog-builder](https://github.com/steff-sson/blog-builder)
