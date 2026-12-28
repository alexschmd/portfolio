export type Lang = "de" | "en";

/**
 * Postal address for the Impressum, lines separated by "|", for example
 * LEGAL_ADDRESS="<Straße und Hausnummer>|<PLZ und Ort>". It is set on the server, not in
 * the repository. Without it there is no Impressum page and no link to it.
 */
export function legalAddress(): string[] | undefined {
  const lines = (process.env.LEGAL_ADDRESS ?? "").split("|").map((line) => line.trim()).filter(Boolean);
  if (lines.length > 0) return lines;
  return import.meta.env.DEV ? ["[Straße und Hausnummer]", "[PLZ und Ort]"] : undefined;
}

export const legalPath = (lang: Lang) => (lang === "de" ? "/impressum" : "/impressum/en");
