// Node does not stop on SIGTERM when it runs as PID 1 in a container, so
// `docker stop` waited the full 30 seconds on every deploy. Exit right away.
for (const signal of ["SIGTERM", "SIGINT"]) {
  process.on(signal, () => process.exit(0));
}

await import("./dist/server/entry.mjs");
