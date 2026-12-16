---
title: "tx"
summary: "Transkription, die auf dem eigenen Gerät bleibt"
details: "Wandelt Aufnahmen in Text um und ordnet ihn den einzelnen Stimmen zu. Die Modelle laufen per WebAssembly im Browser, die Aufnahme verlässt nie das Gerät."
date: "2026-12-14"
tags: ["React", "TypeScript", "TanStack Router", "Tailwind CSS", "Vite", "ONNX Runtime Web", "WebAssembly"]
liveUrl: "https://tx.schmidalex.de"
draft: false
---

## Wer hat was gesagt?

Bei einem Interview möchte ich eine Aussage schnell wiederfinden und direkt nachhören können. Dafür habe ich tx gebaut. Die App wandelt Audio- und Videoaufnahmen in Text um und ordnet die Beiträge den einzelnen Stimmen zu. Ein Klick auf ein Wort spielt genau diese Stelle ab.

Im Editor kann ich den Personen Namen geben, Zuordnungen korrigieren und den Text überarbeiten. Aus demselben Gespräch lässt sich so ein Protokoll als PDF oder eine Untertiteldatei im SRT-Format erstellen.

## Wie die Aufnahme auf dem Gerät bleibt

Beim ersten Start lädt der Browser die Modelle für Sprach- und Stimmenerkennung herunter. ONNX Runtime Web führt die Modelle aus. Die Verarbeitung läuft mit WebAssembly in einem Web Worker. Fertige Abschnitte speichert tx in IndexedDB, damit die Transkription nach einem Neustart an derselben Stelle weitergehen kann.
