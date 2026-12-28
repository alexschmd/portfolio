# Portfolio

Meine persönliche Seite, gebaut mit Astro und Tailwind CSS. Der Himmel oben zeigt das aktuelle Wetter in Essen (Open-Meteo).

## Entwickeln

```sh
npm install
npm run dev
```

## Bauen und starten

```sh
npm run build
node dist/server/entry.mjs
```

Oder mit Docker:

```sh
docker build -t portfolio .
docker run -p 4321:4321 portfolio
```

## Projekte pflegen

Projekte liegen als Markdown in `src/content/projects`. Einträge mit `draft: true` werden nicht angezeigt. Die Stationen unter „Bisher“ stehen in `src/pages/index.astro`.

## Datenschutz und Impressum

Die Seiten sind nur über ihre Adresse erreichbar und stehen nicht in Suchmaschinen. Verlinkt ist nur das Impressum, unten auf jeder Seite.

Neue App: `src/content/privacy/<app>.de.md` und `<app>.en.md` anlegen, mit `app` (Name) und `updated` (Stand) im Kopf. Aus `lodge.de.md` wird `/privacy/lodge`, aus `lodge.en.md` wird `/privacy/lodge/en`. Der Text muss zur App passen, also nicht einfach übernehmen.

Das Impressum unter `/impressum` und `/impressum/en` gilt für die Website und alle Apps. Die Anschrift steht nicht im Repository, sondern in der Umgebungsvariable `LEGAL_ADDRESS`, Zeilen getrennt mit `|`:

```sh
LEGAL_ADDRESS="<Straße und Hausnummer>|<PLZ und Ort>"
```

Solange sie fehlt, gibt es weder die Seite noch einen Link darauf.

## Auslieferung

Der Node-Container liefert unkomprimiert aus. Am Reverse Proxy Brotli oder
Gzip für HTML, CSS, JavaScript, JSON und SVG aktivieren. Für Dateien unter
`/_astro/` den Cache-Control-Header des Containers beibehalten. Die Dateinamen
enthalten einen Hash und dürfen ein Jahr im Browser-Cache bleiben.

Nach dem Deployment mit einem GET prüfen, ob der Proxy `Content-Encoding`
und `Vary: Accept-Encoding` zurückgibt.

```sh
curl -sS -H 'Accept-Encoding: br, gzip' -D - -o /dev/null https://schmidalex.de/
```
