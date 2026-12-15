---
title: "Postra"
summary: "Ein Prototyp für E-Mails, Kontakte und Kalender mit einer Weboberfläche und einem MCP-Server."
date: "2026-12-06"
tags: ["React", "TypeScript", "TanStack Query", "Tailwind CSS", "Vite", "MCP", "Zod"]
draft: false
---

## Ein Kalender, zwei Zugänge

In Postra kann ich Termine im Kalender bearbeiten oder einen KI-Assistenten über einen MCP-Server mit Kalenderfunktionen arbeiten lassen. Für beide Zugänge habe ich die Logik in einem gemeinsamen TypeScript-Paket gebündelt. Auch E-Mails und Kontakte gehören dazu.

## Stand des Prototyps

Die Web-App und der MCP-Server arbeiten aktuell mit getrennten Beispieldaten. So kann ich die Funktionen ausprobieren, ohne ein echtes Postfach anzubinden. In der Web-App lassen sich die Daten auf Wunsch lokal im Browser in IndexedDB speichern.
