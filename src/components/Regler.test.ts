import { expect, test } from "vite-plus/test";
import { check, describe, generate, reason, solution, wrong, type Props } from "./Regler.ts";

const einordnen: Props = {
  modus: "einordnen",
  links: "Dialekt",
  rechts: "Standardsprache",
  einordnungen: [
    {
      text: "Ick hab det nich.",
      stufe: 1,
      auch: [2],
      merkmale: ["ick und det"],
      falsch: ["alles Standard"],
      hinweis: "H",
    },
  ],
};

test("einordnen: vertretbare Stufen gelten, Merkmal muss passen", () => {
  const task = generate(1, einordnen);
  expect(check(task, { stufe: 1, merkmal: "ick und det" })).toBe(true);
  expect(check(task, { stufe: 2, merkmal: "ick und det" })).toBe(true);
  expect(check(task, { stufe: 4, merkmal: "ick und det" })).toBe(false);
  expect(check(task, { stufe: 1, merkmal: "alles Standard" })).toBe(false);
  expect(reason(task, { stufe: 5, merkmal: "ick und det" })).toContain("Dialekt");
});

test("reihe: nie fertig sortiert angeboten, gleiche Stufen in jeder Folge richtig", () => {
  const props: Props = {
    modus: "reihe",
    links: "L",
    rechts: "R",
    reihen: [
      {
        auftrag: "Ordne.",
        karten: [
          { text: "a", stufe: 1, hinweis: "h" },
          { text: "b", stufe: 3, hinweis: "h" },
          { text: "c", stufe: 3, hinweis: "h" },
          { text: "d", stufe: 5, hinweis: "h" },
        ],
      },
    ],
  };
  for (let seed = 1; seed <= 100; seed++) {
    const task = generate(seed, props);
    if (task.art !== "reihe") throw new Error("art");
    expect(check(task, task.folge)).toBe(false);
  }
  const task = generate(1, props);
  expect(check(task, [0, 2, 1, 3])).toBe(true);
  expect(check(task, [0, 1, 1, 3])).toBe(false);
  expect(reason(task, [3, 0, 1, 2])).toContain("näher bei");
});

test("fassung: die Fassung der Zielstufe ist richtig", () => {
  const props: Props = {
    modus: "fassung",
    links: "L",
    rechts: "R",
    botschaften: [
      {
        botschaft: "x",
        ziel: 5,
        fassungen: [
          { text: "a", stufe: 1, hinweis: "nah" },
          { text: "b", stufe: 5, hinweis: "fern" },
        ],
      },
    ],
  };
  const task = generate(1, props);
  expect(check(task, 1)).toBe(true);
  expect(reason(task, 0)).toContain("„L“");
});

test("generierte Aufgaben halten über viele Seeds", () => {
  for (const quelle of ["stil", "beeinflussung"] as const) {
    const props: Props = { modus: "einordnen", links: "L", rechts: "R", quelle };
    for (let seed = 1; seed <= 500; seed++) {
      const task = generate(seed, props);
      expect(generate(seed, props)).toEqual(task);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      expect(describe(task, props, "de").task).not.toContain("undefined");
      if (task.art !== "einordnen") throw new Error("art");
      expect(new Set(task.wahl).size).toBe(task.wahl.length);
      expect(task.wahl.length).toBeGreaterThanOrEqual(3);
      expect(task.probe.text).not.toContain("undefined");
    }
  }
});
