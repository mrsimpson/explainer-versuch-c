// Das Wortnetz: ein Kernwort mit Nachbarwörtern und einem Steckbrief. Jede Verbindung hat einen Namen und eine Probe.
// Neu gebaut nach der Beschreibung im Bauauftrag dieses Explainers.
// Modus "verbinden": Das Kind gibt jedem Kandidaten den Namen der Verbindung. Antwort: die Namen in der Reihenfolge
// der Kandidaten. Modus "steckbrief": Das Kind füllt ein Feld, Ursache oder Wertung. Antwort: der gewählte Wert.
import { eintrag, mischen, reihenfolge, zufall } from "./Zufall.ts";

export const BEZIEHUNGEN = [
  "Synonym",
  "Gegenwort",
  "Oberbegriff",
  "Unterbegriff",
  "Wortfamilie",
  "keine Verbindung",
] as const;
export const URSACHEN = [
  "Sprachkontakt",
  "neue Sache oder Technik",
  "Sprachökonomie",
  "digitale Kommunikation",
  "Wandel der Norm",
] as const;
export const WERTUNGEN = ["aufwertend", "neutral", "abwertend"] as const;

/** Die Probe zu jedem Verbindungsnamen. */
const PROBEN: Record<string, string> = {
  Synonym: "Probe Synonym: Kann {wort} im Satz {kern} ersetzen, ohne dass sich der Sinn ändert?",
  Gegenwort: "Probe Gegenwort: Dreht sich der Sinn um, wenn {wort} statt {kern} im Satz steht?",
  Oberbegriff: "Probe Oberbegriff: Ist {kern} eine Art von {wort}?",
  Unterbegriff: "Probe Unterbegriff: Ist {wort} eine Art von {kern}?",
  Wortfamilie: "Probe Wortfamilie: Haben {wort} und {kern} denselben Wortstamm?",
  "keine Verbindung": "Prüfe bei {wort} noch einmal alle Proben: Passt wirklich keine?",
};

/** Die Probe zu einem Verbindungsnamen, mit den Wörtern der Aufgabe. */
export const probe = (name: string, kern: string, wort: string): string =>
  (PROBEN[name] ?? "").replaceAll("{kern}", `„${kern}“`).replaceAll("{wort}", wort);

export interface Kandidat {
  wort: string;
  /** Der Name der Verbindung zum Kernwort. */
  beziehung: string;
  /** Weitere Namen, die auch vertretbar sind. */
  auch?: string[];
  /** Warum diese Verbindung gilt, in einem Satz. */
  grund: string;
}
export interface Netz {
  kern: string;
  /** Ein Satz mit dem Kernwort, für die Proben. */
  satz: string;
  kandidaten: Kandidat[];
}
export interface Station {
  wann: string;
  was: string;
}
export interface Steckbrief {
  wort: string;
  bedeutung: string;
  herkunft: string;
  zeit: Station[];
  feld: "ursache" | "wertung";
  /** Alle vertretbaren Werte des Felds. */
  gilt: string[];
  /** Hilfe bei falscher Antwort. */
  hinweis: string;
  /** Bei "wertung": das Synonym, das anders wertet. */
  synonym?: string;
}
export interface Props {
  modus: "verbinden" | "steckbrief";
  netze?: Netz[] | undefined;
  steckbriefe?: Steckbrief[] | undefined;
}

export type Task =
  | { art: "verbinden"; netz: Netz; folge: number[] }
  | { art: "steckbrief"; brief: Steckbrief; werte: string[] };
export type Answer = string | string[];

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  if (props.modus === "verbinden") {
    const netz = eintrag(props.netze ?? [], seed);
    return { art: "verbinden", netz, folge: mischen(reihenfolge(netz.kandidaten.length), next) };
  }
  const brief = eintrag(props.steckbriefe ?? [], seed);
  return { art: "steckbrief", brief, werte: [...(brief.feld === "ursache" ? URSACHEN : WERTUNGEN)] };
}

const passt = (kandidat: Kandidat, name: string | undefined): boolean =>
  name !== undefined && (name === kandidat.beziehung || (kandidat.auch ?? []).includes(name));

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "steckbrief") return typeof answer === "string" && task.brief.gilt.includes(answer);
  return Array.isArray(answer) && task.netz.kandidaten.every((kandidat, i) => passt(kandidat, answer[i]));
}

export function solution(task: Task): Answer {
  return task.art === "steckbrief" ? (task.brief.gilt[0] ?? "") : task.netz.kandidaten.map((k) => k.beziehung);
}

export function wrong(task: Task): Answer {
  if (task.art === "steckbrief") return task.werte.find((w) => !task.brief.gilt.includes(w)) ?? "";
  return task.netz.kandidaten.map((k) => BEZIEHUNGEN.find((name) => !passt(k, name)) ?? "keine Verbindung");
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  if (task.art === "steckbrief") {
    const { brief } = task;
    if (brief.feld === "ursache")
      return `Frag dich: Kam das Wort von außen? Gab es die Sache vorher nicht? Ist es kürzer oder einfacher geworden? Gilt heute eine andere Form als richtig? ${brief.hinweis}`;
    return `„${brief.wort}“ und „${brief.synonym ?? ""}“ meinen dasselbe. ${brief.hinweis}`;
  }
  if (!Array.isArray(answer)) return undefined;
  for (const i of task.folge) {
    const kandidat = task.netz.kandidaten[i];
    const name = answer[i];
    if (!kandidat || passt(kandidat, name)) continue;
    if (!name) return `Bei „${kandidat.wort}“ fehlt noch der Name der Verbindung.`;
    return `„${kandidat.wort}“ passt so nicht. ${probe(name, task.netz.kern, `„${kandidat.wort}“`)}`;
  }
  return undefined;
}

export function unanswered(props: Props, _lang: string): string {
  return props.modus === "verbinden" ? "Wähle für jedes Wort eine Verbindung." : "Wähle einen Wert aus.";
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  if (task.art === "steckbrief") {
    const { brief } = task;
    const zeit = brief.zeit.map((s) => `${s.wann}: ${s.was}`).join("; ");
    return {
      task: `Steckbrief „${brief.wort}“. Bedeutung: ${brief.bedeutung} Herkunft: ${brief.herkunft} Zeitleiste: ${zeit}. Welche ${brief.feld === "ursache" ? "Ursache" : "Wertung"} passt? Zur Wahl: ${task.werte.join(", ")}.`,
      solution: `${brief.gilt.join(" oder ")}. ${brief.hinweis}`,
    };
  }
  const { netz } = task;
  return {
    task: `Kernwort „${netz.kern}“ im Satz: ${netz.satz} Wie ist jedes dieser Wörter damit verbunden: ${task.folge.map((i) => netz.kandidaten[i]?.wort).join(", ")}? Zur Wahl: ${BEZIEHUNGEN.join(", ")}.`,
    solution: netz.kandidaten.map((k) => `${k.wort}: ${k.beziehung}. ${k.grund}`).join(" "),
  };
}

export const about = {
  task: "Ein Wortnetz: ein Kernwort, darum Nachbarwörter oder ein Steckbrief. Das Kind benennt die Verbindungen oder füllt das Feld Ursache oder Wertung und drückt „Prüfen“.",
  answer: "Je Nachbarwort ein Verbindungsname, oder ein Wert des Steckbrieffelds.",
  correct: "Richtig, wenn jede Verbindung ihre Probe besteht oder der Wert vertretbar ist.",
  mistakes: ["Eine Verbindung, deren Probe nicht besteht.", "Eine Ursache oder Wertung, die nicht passt."],
};
