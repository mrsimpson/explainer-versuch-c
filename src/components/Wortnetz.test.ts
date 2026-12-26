import { expect, test } from "vite-plus/test";
import { check, generate, reason, solution, wrong, type Props } from "./Wortnetz.ts";

const netz: Props = {
  modus: "verbinden",
  netze: [
    {
      kern: "addieren",
      satz: "Wir addieren die Zahlen.",
      kandidaten: [
        { wort: "zusammenzählen", beziehung: "Synonym", grund: "g" },
        { wort: "subtrahieren", beziehung: "Gegenwort", grund: "g" },
        { wort: "Addition", beziehung: "Wortfamilie", grund: "g" },
      ],
    },
  ],
};

test("verbinden: jede Verbindung muss passen", () => {
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, netz);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
  }
  const task = generate(1, netz);
  expect(check(task, ["Synonym", "Gegenwort", "Wortfamilie"])).toBe(true);
  expect(check(task, ["Gegenwort", "Gegenwort", "Wortfamilie"])).toBe(false);
  expect(reason(task, ["Oberbegriff", "Gegenwort", "Wortfamilie"])).toContain("zusammenzählen");
});

test("steckbrief: alle vertretbaren Ursachen gelten; die Wertung nennt das Synonym", () => {
  const props: Props = {
    modus: "steckbrief",
    steckbriefe: [
      {
        wort: "Preisanpassung",
        bedeutung: "b",
        herkunft: "h",
        zeit: [],
        feld: "wertung",
        gilt: ["aufwertend"],
        hinweis: "„Anpassung“ klingt harmlos.",
        synonym: "Preiserhöhung",
      },
    ],
  };
  const task = generate(1, props);
  expect(check(task, "aufwertend")).toBe(true);
  expect(check(task, "neutral")).toBe(false);
  expect(reason(task, "neutral")).toContain("Preiserhöhung");
});
