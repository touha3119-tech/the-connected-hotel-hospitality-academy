export type Lang = "en" | "fr";

export function normalizeLang(value: string): Lang {
  return value === "fr" ? "fr" : "en";
}
