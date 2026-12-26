import { expect, test } from "vite-plus/test";
import { BAUPLAENE, gemischterSatz, nominalSatz, umformAufgabe, verbalSatz, ZEITEN } from "./Stil.ts";

test("die Sätze des Beispiels stimmen", () => {
  const plan = BAUPLAENE[0];
  if (!plan) throw new Error("Bauplan fehlt");
  expect(verbalSatz(plan, "nach")).toBe("Nachdem der Kühlschrank auf dem Dach gelandet war, begrüßten ihn die Möwen.");
  expect(nominalSatz(plan, "nach")).toBe(
    "Nach der Landung des Kühlschranks auf dem Dach erfolgte die Begrüßung durch die Möwen.",
  );
});

test("Kasus: Dativ nach „nach“, Genitiv nach „während“", () => {
  const konzert = BAUPLAENE[3];
  if (!konzert) throw new Error("Bauplan fehlt");
  expect(nominalSatz(konzert, "nach")).toContain("Nach dem Beginn des Konzerts");
  expect(nominalSatz(konzert, "waehrend")).toContain("Während des Beginns des Konzerts");
  expect(gemischterSatz(konzert, "vor")).toContain("Vor dem Beginn des Konzerts");
});

test("alle Sätze aller Baupläne sind vollständig", () => {
  for (const plan of BAUPLAENE)
    for (const zeit of ZEITEN)
      for (const s of [verbalSatz(plan, zeit), nominalSatz(plan, zeit), gemischterSatz(plan, zeit)]) {
        expect(s).not.toContain("undefined");
        expect(s).toMatch(/^[A-ZÄÖÜ].*\.$/);
      }
});

test("Umform-Aufgaben über viele Seeds", () => {
  for (const art of ["auswahl", "karten"] as const)
    for (let seed = 1; seed <= 300; seed++) {
      const task = umformAufgabe(seed, art);
      expect(new Set(task.optionen.map((o) => o.text)).size).toBe(3);
      expect(task.optionen.filter((o) => o.fehler === "").length).toBe(1);
      expect(task.loesungen.map((l) => l.join())).not.toContain(task.folge.join());
      expect([...task.folge].sort((a, b) => a - b)).toEqual([0, 1, 2, 3]);
    }
});
