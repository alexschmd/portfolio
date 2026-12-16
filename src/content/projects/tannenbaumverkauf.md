---
title: "Routenoptimierung"
summary: "Lieferrouten für den Tannenbaumverkauf"
details: "Berechnet aus allen Lieferadressen die schnellste Reihenfolge. Heute ist die Routenplanung Teil der St. Georg App."
date: "2025-10-28"
tags: ["TanStack Start", "React", "TypeScript", "Tailwind CSS", "Drizzle ORM", "PostgreSQL"]
liveUrl: "https://stgeorg.app"
repoUrl: "https://github.com/alexschmd/stgeorg-app"
draft: false
---

## Überblick

Beim Tannenbaumverkauf liefern wir die Bäume auch nach Hause. Wenn viele Adressen zusammenkommen, stellt sich die Frage, in welcher Reihenfolge wir sie am besten anfahren. Dafür habe ich eine App gebaut, die aus den einzelnen Stopps eine optimierte Route berechnet.

Heute ist die Routenplanung Teil der [St. Georg App](/projects/stgeorg-app). OSRM berechnet die Fahrtzeiten zwischen den Stopps. Für die Kartenansicht nutze ich MapLibre GL JS.
