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
