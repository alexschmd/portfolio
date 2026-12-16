---
title: "St. Georg App"
summary: "Portal für die Jugendarbeit in St. Georg"
details: "Messdiener und Pfadfinder verwalten hier mit einem Konto ihr Budget und ihre Dienstpläne. Dazu gehört ein Live-Dashboard für die TZ mit Busabfahrten und Spotify."
date: "2025-11-16"
tags: ["TanStack Start", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Better Auth", "Drizzle ORM", "PostgreSQL", "Zod", "Bun", "Turborepo"]
liveUrl: "https://v1.stgeorg.app"
repoUrl: "https://github.com/alexschmd/stgeorg-app"
draft: false
---

## Überblick

Wer bei den Messdienern und den Pfadfindern aktiv ist, kann in der St. Georg App mit einem Konto zwischen den Gruppen wechseln. Jede Gruppe hat ihren eigenen Bereich mit den passenden Werkzeugen. So lassen sich etwa das Budget für Gruppenstunden verwalten oder Dienste für die TZ planen.

## TZ Live

Für den großen Bildschirm in der TZ habe ich ein eigenes Dashboard gebaut. Es zeigt unter anderem die nächsten Busabfahrten, die Preisliste und den aktuellen Spotify-Titel. Wer wissen will, was als Nächstes läuft, sieht auch die Warteschlange. Im Karaoke-Modus läuft der Songtext Zeile für Zeile mit.

## Hinter den Kulissen

Das Portal und das Live-Dashboard der TZ liegen in einem gemeinsamen Monorepo. Für die Anmeldung nutze ich Better Auth, für den Zugriff auf PostgreSQL setze ich Drizzle ORM ein.
