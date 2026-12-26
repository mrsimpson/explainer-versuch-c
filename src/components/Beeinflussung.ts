// Informieren oder beeinflussen: ein Bauplan aus einer neutralen Aussage und null bis drei Mitteln. Die Stufe auf
// dem Regler folgt der Zahl der Mittel.
import { mischen, zufall } from "./Zufall.ts";

interface Thema {
  neutral: string;
  beschoenigt: string;
  schlagwort: string;
  suggestiv: string;
  rhetorisch: string;
}

export const THEMEN: Thema[] = [
  {
    neutral: "Der Eintritt ins Freibad kostet ab Mai 6 Euro statt 5 Euro.",
    beschoenigt: "Ab Mai gibt es beim Eintritt ins Freibad eine Preisanpassung auf 6 Euro.",
    schlagwort: "Für die Zukunft unserer Stadt!",
    suggestiv: "Sie wollen doch auch nicht, dass das Freibad verfällt?",
    rhetorisch: "Wer will schon in einem kaputten Becken schwimmen?",
  },
  {
    neutral: "Die Firma entlässt 40 Beschäftigte.",
    beschoenigt: "Die Firma setzt 40 Beschäftigte frei.",
    schlagwort: "Ein Schritt in die Zukunft!",
    suggestiv: "Sie sehen doch sicher auch ein, dass es nicht anders geht?",
    rhetorisch: "Wer will denn, dass die ganze Firma untergeht?",
  },
  {
    neutral: "Die Wirtschaft ist in diesem Jahr nicht gewachsen.",
    beschoenigt: "Die Wirtschaft verzeichnet in diesem Jahr ein Nullwachstum.",
    schlagwort: "Stabilität!",
    suggestiv: "Sie finden doch auch, dass das ein Erfolg ist?",
    rhetorisch: "Wer will sich da ernsthaft beschweren?",
  },
  {
    neutral: "Ab morgen ist die Bahnhofstraße für Autos gesperrt.",
    beschoenigt: "Ab morgen wird die Bahnhofstraße verkehrsberuhigt.",
    schlagwort: "Freiheit für alle Menschen zu Fuß!",
    suggestiv: "Sie wollen doch bestimmt auch keine Abgase mehr vor der Tür?",
    rhetorisch: "Wer braucht schon Stau in der Innenstadt?",
  },
];

export type Mittel = "beschoenigung" | "schlagwort" | "verallgemeinerung" | "rhetorisch" | "suggestiv";
export const NAMEN: Record<Mittel, string> = {
  beschoenigung: "beschönigendes Wort",
  schlagwort: "Schlagwort",
  verallgemeinerung: "Verallgemeinerung",
  rhetorisch: "rhetorische Frage",
  suggestiv: "suggestive Frage",
};
export const KEIN_MITTEL = "kein Mittel: nur Angaben, die man nachprüfen kann";

/** Der Satz aus Thema und Mitteln. */
export function bauen(thema: Thema, mittel: readonly Mittel[]): string {
  const kern = mittel.includes("beschoenigung") ? thema.beschoenigt : thema.neutral;
  const teile = [mittel.includes("verallgemeinerung") ? `Alle wissen doch längst: ${kern}` : kern];
  if (mittel.includes("schlagwort")) teile.push(thema.schlagwort);
  if (mittel.includes("rhetorisch")) teile.push(thema.rhetorisch);
  if (mittel.includes("suggestiv")) teile.push(thema.suggestiv);
  return teile.join(" ");
}

const ALLE: Mittel[] = ["beschoenigung", "schlagwort", "verallgemeinerung", "rhetorisch", "suggestiv"];

export interface Probe {
  text: string;
  stufe: number;
  auch: number[];
  merkmale: string[];
  falsch: string[];
  hinweis: string;
  mittel: Mittel[];
}

export function beeinflussungsProbe(seed: number): Probe {
  const next = zufall(seed);
  const thema = THEMEN[(seed - 1) % THEMEN.length] as Thema;
  const anzahl = (seed - 1) % 4;
  let mittel = mischen(ALLE, next).slice(0, anzahl);
  // höchstens eine Frage je Äußerung
  if (mittel.includes("rhetorisch") && mittel.includes("suggestiv")) mittel = mittel.filter((m) => m !== "rhetorisch");
  const stufe = [1, 3, 4, 5][mittel.length] as number;
  const auch = mittel.length === 1 && mittel[0] === "beschoenigung" ? [2] : [];
  const merkmale = mittel.length === 0 ? [KEIN_MITTEL] : mittel.map((m) => NAMEN[m]);
  const text = bauen(thema, mittel);
  // Was man an diesem Satz auch vertreten könnte, wird nicht als falsche Wahl angeboten.
  const vertretbar = [...merkmale];
  if (mittel.includes("rhetorisch") || mittel.includes("suggestiv")) vertretbar.push(NAMEN.rhetorisch, NAMEN.suggestiv);
  if (/\b(alle|nie|jeder)\b/i.test(text)) vertretbar.push(NAMEN.verallgemeinerung);
  const andere = [KEIN_MITTEL, ...ALLE.map((m) => NAMEN[m])].filter((n) => !vertretbar.includes(n));
  return {
    text,
    stufe,
    auch,
    merkmale,
    falsch: mischen(andere, next).slice(0, 2),
    hinweis:
      mittel.length === 0
        ? "Wird hier etwas behauptet, das man nicht nachprüfen kann? Wird dir eine Antwort nahegelegt?"
        : "Frag dich: Wird hier ein Grund genannt, oder klingt es nur gut? Lässt mir die Frage eine Wahl?",
    mittel,
  };
}
