---
title: "Klausuraufsicht v2"
summary: "Uhr und Abgabezeiten für den Prüfungsraum"
details: "Die Aufsicht trägt die Prüfungsteile ein, die App berechnet daraus alle Abgabezeiten und zeigt sie auf einer Zeitleiste. Die Uhr gibt es auch als Fallblattanzeige."
date: "2026-07-21"
tags: ["TanStack Start", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vite", "Motion", "Three.js"]
draft: false
---

## Wann muss ich welchen Teil abgeben?

Diese Frage soll ein Blick nach vorne beantworten. In der ersten Version habe ich einen Countdown mit einer Schrittanzeige kombiniert. In Version 2 sieht der ganze Raum auf einen Blick, wann jeder Teil endet.

Die Aufsicht trägt vor der Prüfung die Abschnitte und ihre Dauer ein. Beim Start berechnet die App daraus alle Abgabezeiten.

Auf dem großen Bildschirm zeigt eine Zeitleiste, wie viel Zeit die einzelnen Teile im Verhältnis zur gesamten Prüfung einnehmen. Für die Uhr lässt sich zwischen einer Digitalanzeige und einer animierten Fallblattuhr wählen.

## Wenn der Browser neu startet

Die Konfiguration und der Stand der laufenden Prüfung bleiben im Browser gespeichert. So lässt sich die Anzeige nach einem Neustart ohne Anmeldung wiederherstellen.

## Erste Version

[Quellcode auf GitLab](https://gitlab.com/alexschmd/klausuraufsicht)
