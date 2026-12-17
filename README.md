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
