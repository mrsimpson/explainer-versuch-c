// Der Regler: eine Leiste mit zwei Polen und fünf Stufen. Neu gebaut nach der Beschreibung im Bauauftrag.
// "einordnen": Äußerung auf eine Stufe schieben und mit einem Merkmal begründen.
// "fassung": aus mehreren Fassungen einer Botschaft die wählen, die auf die Zielstufe gehört.
// "reihe": Äußerungen vom linken zum rechten Pol ordnen.
import { beeinflussungsProbe } from "./Beeinflussung.ts";
import { stilProbe } from "./Stil.ts";
import { eintrag, mischen, reihenfolge, zufall } from "./Zufall.ts";

export const STUFEN = [1, 2, 3, 4, 5] as const;

/** Eine Äußerung in Anführungszeichen; ein Gespräch, das selbst schon welche hat, bleibt, wie es ist. */
export const zitat = (text: string): string => (text.includes("„") ? text : `„${text}“`);

export interface Einordnung {
  text: string;
  stufe: number;
  /** Weitere vertretbare Stufen. */
  auch?: number[];
  /** Die Merkmale, die den Platz begründen; jedes gilt. */
  merkmale: string[];
  /** Merkmale, die an der Äußerung nicht zu zeigen sind. */
  falsch: string[];
  /** Wohin man schauen soll, ohne die Lösung zu nennen. */
  hinweis: string;
}
export interface Fassung {
  text: string;
  stufe: number;
  /** Was diese Fassung ausmacht. */
  hinweis: string;
}
export interface Botschaft {
  botschaft: string;
  ziel: number;
  fassungen: Fassung[];
}
export interface Reihe {
  auftrag: string;
  karten: Fassung[];
}
export interface Props {
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  /** Was die Stufen 1 bis 5 bedeuten. */
  stufen?: string[] | undefined;
  einordnungen?: Einordnung[] | undefined;
  botschaften?: Botschaft[] | undefined;
  reihen?: Reihe[] | undefined;
  /** Aufgaben zum Einordnen aus einem Bauplan statt aus der Liste. */
  quelle?: "stil" | "beeinflussung" | undefined;
}

export type Task = { links: string; rechts: string } & (
  | { art: "einordnen"; probe: Einordnung; wahl: string[] }
  | { art: "fassung"; botschaft: Botschaft; folge: number[] }
  | { art: "reihe"; reihe: Reihe; folge: number[] }
);
export interface Einordnungsantwort {
  stufe: number;
  merkmal: string;
}
export type Answer = Einordnungsantwort | number | number[];

function probeVon(seed: number, props: Props): Einordnung {
  if (props.quelle === "stil") return stilProbe(seed);
  if (props.quelle === "beeinflussung") return beeinflussungsProbe(seed);
  return eintrag(props.einordnungen ?? [], seed);
}

const sortiert = (karten: readonly Fassung[], folge: readonly number[]): boolean =>
  folge.every((k, i) => i === 0 || (karten[folge[i - 1] as number]?.stufe ?? 0) <= (karten[k]?.stufe ?? 0));

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const pole = { links: props.links, rechts: props.rechts };
  if (props.modus === "fassung") {
    const botschaft = eintrag(props.botschaften ?? [], seed);
    return { ...pole, art: "fassung", botschaft, folge: mischen(reihenfolge(botschaft.fassungen.length), next) };
  }
  if (props.modus === "reihe") {
    const reihe = eintrag(props.reihen ?? [], seed);
    let folge = mischen(reihenfolge(reihe.karten.length), next);
    // nie schon fertig sortiert anbieten
    if (sortiert(reihe.karten, folge)) folge = [...folge].reverse();
    return { ...pole, art: "reihe", reihe, folge };
  }
  const probe = probeVon(seed, props);
  const merkmal = probe.merkmale[0] as string;
  const weitere = probe.merkmale.slice(1, 2);
  return { ...pole, art: "einordnen", probe, wahl: mischen([merkmal, ...weitere, ...probe.falsch.slice(0, 2)], next) };
}

const gueltig = (probe: Einordnung, stufe: number): boolean =>
  stufe === probe.stufe || (probe.auch ?? []).includes(stufe);

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "fassung")
    return typeof answer === "number" && task.botschaft.fassungen[answer]?.stufe === task.botschaft.ziel;
  if (task.art === "reihe")
    return (
      Array.isArray(answer) &&
      new Set(answer).size === task.reihe.karten.length &&
      answer.length === task.reihe.karten.length &&
      sortiert(task.reihe.karten, answer)
    );
  return (
    typeof answer === "object" &&
    !Array.isArray(answer) &&
    gueltig(task.probe, answer.stufe) &&
    task.probe.merkmale.includes(answer.merkmal)
  );
}

export function solution(task: Task): Answer {
  if (task.art === "fassung") return task.botschaft.fassungen.findIndex((f) => f.stufe === task.botschaft.ziel);
  if (task.art === "reihe")
    return reihenfolge(task.reihe.karten.length).sort(
      (a, b) => (task.reihe.karten[a]?.stufe ?? 0) - (task.reihe.karten[b]?.stufe ?? 0),
    );
  return { stufe: task.probe.stufe, merkmal: task.probe.merkmale[0] as string };
}

export function wrong(task: Task): Answer {
  if (task.art === "fassung") return task.botschaft.fassungen.findIndex((f) => f.stufe !== task.botschaft.ziel);
  if (task.art === "reihe") return [...(solution(task) as number[])].reverse();
  return {
    stufe: STUFEN.find((s) => !gueltig(task.probe, s)) ?? 1,
    merkmal: task.probe.falsch[0] as string,
  };
}

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const seite = (ist: number, soll: number) => (ist < soll ? task.rechts : task.links);
  if (task.art === "fassung") {
    const gewaehlt = typeof answer === "number" ? task.botschaft.fassungen[answer] : undefined;
    if (!gewaehlt) return undefined;
    return `Diese Fassung gehört weiter in Richtung „${seite(task.botschaft.ziel, gewaehlt.stufe)}“ als verlangt: ${gewaehlt.hinweis}`;
  }
  if (task.art === "reihe") {
    if (!Array.isArray(answer)) return undefined;
    const karten = task.reihe.karten;
    for (let i = 1; i < answer.length; i++) {
      const davor = karten[answer[i - 1] as number];
      const danach = karten[answer[i] as number];
      if (davor && danach && davor.stufe > danach.stufe)
        return `Vergleiche „${davor.text}“ und „${danach.text}“: Welche liegt näher bei „${task.links}“? Zur ersten: ${davor.hinweis}`;
    }
    return undefined;
  }
  if (typeof answer !== "object" || Array.isArray(answer)) return undefined;
  if (!gueltig(task.probe, answer.stufe))
    return `Die Äußerung liegt eher weiter bei „${seite(answer.stufe, task.probe.stufe)}“. ${task.probe.hinweis}`;
  return "Die Stufe passt. Dieses Merkmal kannst du an der Äußerung aber nicht zeigen.";
}

export function unanswered(props: Props, _lang: string): string {
  if (props.modus === "fassung") return "Wähle eine Fassung.";
  if (props.modus === "reihe") return "Verschiebe die Karten in die richtige Reihenfolge.";
  return "Wähle eine Stufe und ein Merkmal.";
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const pole = `Regler von „${task.links}“ (Stufe 1) bis „${task.rechts}“ (Stufe 5).`;
  if (task.art === "fassung") {
    const { botschaft: b, folge } = task;
    return {
      task: `${pole} Botschaft: ${b.botschaft} Welche Fassung gehört auf Stufe ${b.ziel}? ${folge.map((i) => `„${b.fassungen[i]?.text}“`).join(" / ")}`,
      solution: `„${b.fassungen.find((f) => f.stufe === b.ziel)?.text}“`,
    };
  }
  if (task.art === "reihe") {
    const { reihe, folge } = task;
    return {
      task: `${pole} ${reihe.auftrag} ${folge.map((i) => `„${reihe.karten[i]?.text}“`).join(" / ")}`,
      solution: (solution(task) as number[]).map((i) => `„${reihe.karten[i]?.text}“`).join(", dann "),
    };
  }
  return {
    task: `${pole} ${zitat(task.probe.text)} Auf welche Stufe gehört die Äußerung, und welches Merkmal zeigt das: ${task.wahl.join(" / ")}`,
    solution: `Stufe ${[task.probe.stufe, ...(task.probe.auch ?? [])].sort((a, b) => a - b).join(" oder ")}. Merkmal: ${task.probe.merkmale.join(" oder ")}`,
  };
}

export const about = {
  task: "Ein Regler mit zwei Polen und fünf Stufen. Das Kind ordnet eine Äußerung ein und wählt ein Merkmal, wählt die Fassung für eine Stufe oder ordnet Äußerungen und drückt „Prüfen“.",
  answer: "Stufe und Merkmal, eine Fassung oder eine Reihenfolge.",
  correct: "Richtig, wenn die Stufe vertretbar ist und das Merkmal an der Äußerung zu zeigen ist.",
  mistakes: ["Eine Stufe, die zu weit bei einem Pol liegt.", "Ein Merkmal, das die Äußerung nicht hat."],
};
