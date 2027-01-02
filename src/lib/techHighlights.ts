// Most interesting first. Everyday tools like TypeScript or Tailwind sit at the end,
// so a project shows what actually makes it special.
const ranking = [
  "swift",
  "onnx runtime web",
  "webassembly",
  "mcp",
  "three.js",
  "better auth",
  "drizzle orm",
  "postgresql",
  "turborepo",
  "bun",
  "tanstack start",
  "tanstack router",
  "tanstack query",
  "next.js",
  "astro",
  "motion",
  "node.js",
  "react",
  "zod",
  "shadcn/ui",
  "shadcn",
  "tailwind css",
  "vite",
  "typescript",
  "javascript",
  "html",
  "css",
];

// Display order once the logos are picked: framework first, then data and
// backend, then the special parts, then styling. The same tech always lands in
// the same column, so the rows read like a table.
const layers = [
  ["swift", "tanstack start", "next.js", "astro", "tanstack router", "react", "node.js", "javascript", "html"],
  ["tanstack query", "better auth", "drizzle orm", "postgresql", "mcp", "zod", "bun", "turborepo"],
  ["onnx runtime web", "webassembly", "three.js", "motion"],
  ["shadcn/ui", "shadcn", "tailwind css", "css", "vite", "typescript"],
];

const layerOf = (tag: string) => {
  const index = layers.findIndex((layer) => layer.includes(tag.toLowerCase()));
  return index === -1 ? 1 : index;
};

export function techHighlights(tags: string[], limit = 3) {
  const rank = (tag: string) => {
    const index = ranking.indexOf(tag.toLowerCase());
    return index === -1 ? ranking.length / 2 : index;
  };
  const byRank = [...tags].sort((a, b) => rank(a) - rank(b));
  // The first slot always holds the framework, the rest go to the most interesting tech.
  const framework = layers[0]
    .map((name) => tags.find((tag) => tag.toLowerCase() === name))
    .find(Boolean);
  const picked = framework
    ? [framework, ...byRank.filter((tag) => tag !== framework).slice(0, limit - 1)]
    : byRank.slice(0, limit);
  // Plain HTML, CSS and JavaScript pages show just one logo instead of the same trio.
  const basic = ["html", "css", "javascript"];
  if (picked.every((tag) => basic.includes(tag.toLowerCase()))) return picked.slice(0, 1);
  return picked.sort((a, b) => layerOf(a) - layerOf(b) || rank(a) - rank(b));
}
