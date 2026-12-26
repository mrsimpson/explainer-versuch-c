// Verbalstil und Nominalstil: eine Wortliste (Verb, Nomen, Genus, Genitiv) und Baupläne für Satzpaare mit
// Zeitverhältnis. Gehört nur zu diesem Explainer.
import { mischen, zufall } from "./Zufall.ts";

export interface Paar {
  verb: string;
  nomen: string;
  genus: "f" | "m";
  genitiv: string[];
}
export const WOERTER: Record<string, Paar> = {
  landen: { verb: "landen", nomen: "Landung", genus: "f", genitiv: ["Landung"] },
  ankommen: { verb: "ankommen", nomen: "Ankunft", genus: "f", genitiv: ["Ankunft"] },
  starten: { verb: "starten", nomen: "Start", genus: "m", genitiv: ["Starts"] },
  beginnen: { verb: "beginnen", nomen: "Beginn", genus: "m", genitiv: ["Beginns", "Beginnes"] },
};

export interface Bauplan {
  paar: string;
  /** Das Subjekt im Nominativ, "der Kühlschrank". */
  subjekt: string;
  /** Dasselbe im Genitiv, "des Kühlschranks". */
  imGenitiv: string;
  zusatz: string;
  /** Das Verb am Ende des Nebensatzes im Präteritum und im Plusquamperfekt. */
  praeteritum: string;
  plusquam: string;
  /** Der Hauptsatz nach dem Nebensatz, mit Verb zuerst. */
  haupt: string;
  /** Die Handlung des Hauptsatzes als Nomen mit Urheber. */
  hauptNomen: string;
  hauptVerb: string;
  /** Die Zeitverhältnisse, mit denen der Satz Sinn ergibt. */
  zeiten: Zeit[];
}

export const BAUPLAENE: Bauplan[] = [
  {
    paar: "landen",
    subjekt: "der Kühlschrank",
    imGenitiv: "des Kühlschranks",
    zusatz: "auf dem Dach",
    praeteritum: "landete",
    plusquam: "gelandet war",
    haupt: "begrüßten ihn die Möwen",
    hauptNomen: "die Begrüßung durch die Möwen",
    hauptVerb: "begrüßen",
    zeiten: ["nach", "weil"],
  },
  {
    paar: "ankommen",
    subjekt: "der Zug",
    imGenitiv: "des Zuges",
    zusatz: "in Hamburg",
    praeteritum: "ankam",
    plusquam: "angekommen war",
    haupt: "reinigte das Team die Wagen",
    hauptNomen: "die Reinigung der Wagen durch das Team",
    hauptVerb: "reinigen",
    zeiten: ["nach", "weil"],
  },
  {
    paar: "starten",
    subjekt: "die Rakete",
    imGenitiv: "der Rakete",
    zusatz: "in Französisch-Guayana",
    praeteritum: "startete",
    plusquam: "gestartet war",
    haupt: "prüfte die Zentrale alle Daten",
    hauptNomen: "die Prüfung aller Daten durch die Zentrale",
    hauptVerb: "prüfen",
    zeiten: ["nach", "vor", "waehrend", "weil"],
  },
  {
    paar: "beginnen",
    subjekt: "das Konzert",
    imGenitiv: "des Konzerts",
    zusatz: "in der Aula",
    praeteritum: "begann",
    plusquam: "begonnen hatte",
    haupt: "schlossen die Ordner die Türen",
    hauptNomen: "die Schließung der Türen durch die Ordner",
    hauptVerb: "schließen",
    zeiten: ["nach", "vor", "weil"],
  },
  {
    paar: "ankommen",
    subjekt: "die Forscherin",
    imGenitiv: "der Forscherin",
    zusatz: "in der Station",
    praeteritum: "ankam",
    plusquam: "angekommen war",
    haupt: "befragten sie die Reporter",
    hauptNomen: "die Befragung durch die Reporter",
    hauptVerb: "befragen",
    zeiten: ["nach", "weil"],
  },
  {
    paar: "landen",
    subjekt: "das Flugzeug",
    imGenitiv: "des Flugzeugs",
    zusatz: "auf der Wiese",
    praeteritum: "landete",
    plusquam: "gelandet war",
    haupt: "bewunderten es die Kinder",
    hauptNomen: "die Bewunderung durch die Kinder",
    hauptVerb: "bewundern",
    zeiten: ["nach", "vor", "waehrend", "weil"],
  },
];

export type Zeit = "nach" | "vor" | "waehrend" | "weil";
export const ZEITEN: Zeit[] = ["nach", "vor", "waehrend", "weil"];
const KONJUNKTION: Record<Zeit, string> = { nach: "nachdem", vor: "bevor", waehrend: "während", weil: "weil" };
const PRAEPOSITION: Record<Zeit, string> = { nach: "nach", vor: "vor", waehrend: "während", weil: "wegen" };
export const KASUS: Record<Zeit, "Dativ" | "Genitiv"> = {
  nach: "Dativ",
  vor: "Dativ",
  waehrend: "Genitiv",
  weil: "Genitiv",
};

export const gross = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

export function paarVon(plan: Bauplan): Paar {
  const paar = WOERTER[plan.paar];
  if (!paar) throw new Error(`Kein Wortpaar für ${plan.paar}`);
  return paar;
}

export const nebenVerb = (plan: Bauplan, zeit: Zeit): string => (zeit === "nach" ? plan.plusquam : plan.praeteritum);

/** "nach der Landung", "während des Starts". */
export function nominalKopf(plan: Bauplan, zeit: Zeit, falsch = false): string {
  const paar = paarVon(plan);
  const genitiv = KASUS[zeit] === "Genitiv";
  const richtig = paar.genus === "f" ? "der" : genitiv ? "des" : "dem";
  // Fehler im Fall: der Akkusativ
  const artikel = falsch ? (paar.genus === "f" ? "die" : "den") : richtig;
  const nomen = !falsch && genitiv && paar.genus === "m" ? (paar.genitiv[0] ?? paar.nomen) : paar.nomen;
  return `${PRAEPOSITION[zeit]} ${artikel} ${nomen}`;
}

export const verbalKarten = (plan: Bauplan, zeit: Zeit): string[] => [
  `${KONJUNKTION[zeit]} ${plan.subjekt}`,
  plan.zusatz,
  `${nebenVerb(plan, zeit)},`,
  plan.haupt,
];
export const nominalKarten = (plan: Bauplan, zeit: Zeit): string[] => [
  nominalKopf(plan, zeit),
  `${plan.imGenitiv} ${plan.zusatz}`,
  "erfolgte",
  plan.hauptNomen,
];

/** Ein Satz aus Karten: am Anfang groß, mit Punkt. */
export const satz = (karten: readonly string[]): string => `${gross(karten.join(" "))}.`;

export const verbalSatz = (plan: Bauplan, zeit: Zeit): string => satz(verbalKarten(plan, zeit));
export const nominalSatz = (plan: Bauplan, zeit: Zeit): string => satz(nominalKarten(plan, zeit));
/** Eine Handlung als Nomen, eine als Verb. */
export const gemischterSatz = (plan: Bauplan, zeit: Zeit): string =>
  satz([`${nominalKopf(plan, zeit)} ${plan.imGenitiv} ${plan.zusatz}`, plan.haupt]);

/** Die Erklärung: welches Verb zu welchem Nomen wurde und wohin das Subjekt gewandert ist. */
export function erklaerung(plan: Bauplan, zeit: Zeit, richtung: "nominal" | "verbal" = "nominal"): string {
  const paar = paarVon(plan);
  const artikel = paar.genus === "m" ? "der" : "die";
  if (richtung === "verbal")
    return `Aus „${artikel} ${paar.nomen} ${plan.imGenitiv}“ wird „${plan.subjekt} ${plan.praeteritum}“: Das Nomen „${paar.nomen}“ wird wieder zum Verb „${paar.verb}“, aus dem Genitiv wird das Subjekt. „${gross(PRAEPOSITION[zeit])}“ entspricht „${KONJUNKTION[zeit]}“.`;
  return `Aus „${plan.subjekt} ${plan.praeteritum}“ wird „${artikel} ${paar.nomen} ${plan.imGenitiv}“: Das Verb „${paar.verb}“ wird zum Nomen „${paar.nomen}“, das Subjekt steht jetzt im Genitiv. „${gross(KONJUNKTION[zeit])}“ entspricht „${PRAEPOSITION[zeit]}“.`;
}

// --- Die Umform-Aufgabe ---------------------------------------------------------------------------

export interface Option {
  text: string;
  fehler: "" | "kasus" | "sinn";
}
export interface Task {
  art: "auswahl" | "karten";
  richtung: "nominal" | "verbal";
  plan: Bauplan;
  zeit: Zeit;
  quelle: string;
  optionen: Option[];
  karten: string[];
  /** Die Reihenfolge, in der die Karten angeboten werden. */
  folge: number[];
  /** Alle richtigen Reihenfolgen. */
  loesungen: number[][];
}

const ANDERE: Record<Zeit, Zeit> = { nach: "vor", vor: "nach", waehrend: "nach", weil: "vor" };

export function umformAufgabe(seed: number, art: "auswahl" | "karten"): Task {
  const next = zufall(seed);
  const plan = BAUPLAENE[(seed - 1) % BAUPLAENE.length] as Bauplan;
  const zeit = plan.zeiten[Math.floor((seed - 1) / BAUPLAENE.length) % plan.zeiten.length] as Zeit;
  const richtung = next() < 0.5 ? "nominal" : "verbal";
  const quelle = richtung === "nominal" ? verbalSatz(plan, zeit) : nominalSatz(plan, zeit);
  const ziel = richtung === "nominal" ? nominalSatz : verbalSatz;
  const kasusFehler =
    richtung === "nominal"
      ? satz([nominalKopf(plan, zeit, true), ...nominalKarten(plan, zeit).slice(1)])
      : // falscher Fall beim Subjekt des Nebensatzes
        satz([`${KONJUNKTION[zeit]} ${plan.imGenitiv}`, ...verbalKarten(plan, zeit).slice(1)]);
  const optionen: Option[] = mischen<Option>(
    [
      { text: ziel(plan, zeit), fehler: "" },
      { text: kasusFehler, fehler: "kasus" },
      { text: ziel(plan, ANDERE[zeit]), fehler: "sinn" },
    ],
    next,
  );
  const karten = richtung === "nominal" ? nominalKarten(plan, zeit) : verbalKarten(plan, zeit);
  const loesungen =
    richtung === "nominal"
      ? [
          [0, 1, 2, 3],
          [3, 2, 0, 1],
        ]
      : [[0, 1, 2, 3]];
  let folge = mischen([0, 1, 2, 3], next);
  if (loesungen.some((l) => l.join() === folge.join())) folge = [folge[1], folge[0], folge[3], folge[2]] as number[];
  if (loesungen.some((l) => l.join() === folge.join())) folge = [2, 0, 3, 1];
  return { art, richtung, plan, zeit, quelle, optionen, karten, folge, loesungen };
}

// --- Die Einordnen-Aufgabe für den Regler -----------------------------------------------------------

export interface Stilprobe {
  text: string;
  stufe: number;
  auch: number[];
  merkmale: string[];
  falsch: string[];
  hinweis: string;
}

export const STILMERKMALE = [
  "Beide Handlungen stecken in Verben.",
  "Eine Handlung steckt in einem Nomen, eine in einem Verb.",
  "Beide Handlungen stecken in Nomen.",
];

export function stilProbe(seed: number): Stilprobe {
  const next = zufall(seed);
  const plan = BAUPLAENE[Math.floor(next() * BAUPLAENE.length)] as Bauplan;
  const zeit = plan.zeiten[Math.floor(next() * plan.zeiten.length)] as Zeit;
  const art = (seed - 1) % 3;
  const text = [verbalSatz, gemischterSatz, nominalSatz][art]?.(plan, zeit) ?? "";
  const merkmal = STILMERKMALE[art] as string;
  return {
    text,
    stufe: [1, 3, 5][art] as number,
    auch: [],
    merkmale: [merkmal],
    falsch: STILMERKMALE.filter((m) => m !== merkmal),
    hinweis: "Suche die beiden Handlungen. Stecken sie in Verben oder in Nomen?",
  };
}
