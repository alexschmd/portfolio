---
app: Lodge
updated: "2026-12-28"
---

Gilt für die App Lodge auf iPhone und Apple TV.

**Kurz gesagt:** Lodge verbindet dein Gerät direkt mit deinem eigenen Jellyfin-Server. Der Entwickler betreibt keinen Server für die App und bekommt keine Daten von dir. Es gibt keine Werbung, kein Tracking und keine Nutzungsstatistik.

## Verantwortlich

Alexander Schmid  
[mail@schmidalex.de](mailto:mail@schmidalex.de)

Für deinen Jellyfin-Server ist verantwortlich, wer ihn betreibt, also du selbst oder zum Beispiel jemand aus deiner Familie. Was dort gespeichert wird, erfährst du von dieser Person.

## Was auf deinem Gerät gespeichert wird

- **Anmeldung:** Adresse des Servers, dein Benutzername und ein Zugangsschlüssel. Sie liegen im geschützten Schlüsselbund des Geräts. Dein Passwort speichert Lodge nicht.
- **Bibliothek:** eine Kopie deiner Filmliste mit Bildern und gesehenen Stellen, damit die App schnell startet.
- **Einstellungen** und gesehene Stellen, die der Server noch nicht bekommen hat.
- **Nur iPhone:** Filme und Folgen, die du lädst. Titel und Bilder deiner Bibliothek stehen außerdem in der Suche des iPhones.

Sicherst du dein iPhone mit iCloud oder einem Computer, können Einstellungen und die Kopie der Filmliste in dieser Sicherung stehen. Geladene Filme sind davon ausgenommen.

## Was an deinen Jellyfin-Server geht

- beim Anmelden Benutzername und Passwort oder bei Quick Connect stattdessen ein einmaliger Code, danach nur noch der Zugangsschlüssel
- Name und Version der App, „iPhone“ oder „Apple TV“ und eine zufällige Kennung für diese Anmeldung
- was du abspielst, wo du aufhörst und was du als gesehen oder für deine Liste markierst
- Suchtexte, wenn du nach Personen suchst
- wie bei jeder Verbindung deine IP-Adresse

Ohne HTTPS ist die Verbindung nicht verschlüsselt. Lodge erlaubt das nur im Heimnetz und über Tailscale und weist bei der Anmeldung darauf hin.

## Suche im Heimnetz

Bei der Anmeldung fragt Lodge die Geräte in deinem Netzwerk, ob eines davon ein Jellyfin-Server ist. Auf dem iPhone fragt dich das System vorher um Erlaubnis.

Nennt ein gefundener Server eine eigene Adresse, prüft Lodge, ob er auch dort erreichbar ist. Diese Adresse kann im Internet liegen, zum Beispiel wenn der Server auch unterwegs erreichbar ist.

Bei der Suche und dieser Prüfung erfährt die Gegenstelle schon vor der Anmeldung deine IP-Adresse. Fragt Lodge eine Adresse direkt ab, kommen Name und Version der App, „iPhone“ oder „Apple TV“ und eine zufällige Kennung dazu. Benutzername und Passwort sind nicht dabei. Der Entwickler erfährt nichts davon.

## Was Apple verarbeitet

Sprichst du mit Siri, verarbeitet Apple deine Anfrage nach der eigenen [Datenschutzrichtlinie](https://www.apple.com/legal/privacy/). Dasselbe gilt für den App Store. Teilst du in den Einstellungen deines Geräts Analysedaten mit App-Entwicklern, kann Apple dem Entwickler Absturzberichte zeigen. Das kannst du dort jederzeit abschalten.

## Rechtsgrundlage

Die App verarbeitet diese Daten nur, um die Funktionen bereitzustellen, die du nutzt (Art. 6 Abs. 1 lit. b DSGVO).

## Daten löschen

Melde dich in den Einstellungen ab. Lodge löscht dann die Anmeldung, die Kopie der Bibliothek, Bilder, geladene Filme und die Einträge in der iPhone-Suche. Die übrigen Einstellungen verschwinden, wenn du die App löschst. Melde dich vor dem Löschen der App ab, denn das System kann Einträge im Schlüsselbund sonst behalten. Daten auf deinem Server löschst du dort.

## Deine Rechte

Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Außerdem kannst du dich bei einer Datenschutzbehörde beschweren. Da der Entwickler keine Daten aus der App erhält, kann er in der Regel nur Fragen beantworten, die du ihm selbst schickst.

Lodge ist ein unabhängiges Projekt und gehört nicht zu Jellyfin.
