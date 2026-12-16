---
title: "Pubquiz App"
summary: "Punkte vergeben, Rangliste auf dem Beamer"
details: "In der Regie vergebe ich Punkte für bis zu zehn Teams, auf dem Beamer tauschen sie animiert die Plätze. Beide Ansichten laufen in zwei Tabs und gleichen sich direkt ab."
date: "2026-11-21"
tags: ["TanStack Start", "React", "TypeScript", "Vite", "CSS", "Motion"]
liveUrl: "https://pubquiz.schmidalex.de"
repoUrl: "https://github.com/alexschmd/pubquiz"
draft: false
---

## Ein Laptop, zwei Ansichten

Für unser Pubquiz habe ich das Dashboard neu gebaut. Auf dem Laptop öffne ich die Regie, auf dem Beamer die Rangliste. In der Regie kann ich bis zu zehn Teams anlegen, ihnen Farben geben und während des Quiz Punkte vergeben oder wieder abziehen.

Wechselt die Führung, tauschen die Teams auf dem Beamer animiert die Plätze. So sieht das Publikum direkt, wer wen überholt hat.

## Wie die Punkte auf den Beamer kommen

Beide Ansichten laufen in getrennten Tabs desselben Browsers. Die Regie speichert den Spielstand im lokalen Browserspeicher. Bei jeder Änderung bekommt der andere Tab eine Nachricht und sortiert die Teams neu. Auch nach einem Neuladen bleiben die Punkte erhalten.
