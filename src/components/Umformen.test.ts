import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong } from "./Umformen.ts";

test("Lösung richtig, falsche Antwort falsch, über viele Seeds", () => {
  for (const art of ["auswahl", "karten"] as const)
    for (let seed = 1; seed <= 300; seed++) {
      const task = generate(seed, { art });
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(describe(task, { art }, "de").solution).not.toContain("undefined");
    }
});

test("beide Wortstellungen des Nominalsatzes gelten; die Begründung nennt Verb, Nomen und Genitiv", () => {
  let seed = 1;
  while (generate(seed, { art: "karten" }).richtung !== "nominal") seed++;
  const task = generate(seed, { art: "karten" });
  expect(check(task, [0, 1, 2, 3])).toBe(true);
  expect(check(task, [3, 2, 0, 1])).toBe(true);
  expect(reason(task, [1, 0, 2, 3])).toContain("Genitiv");
});
