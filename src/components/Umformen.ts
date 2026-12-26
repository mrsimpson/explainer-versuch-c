// Umformen zwischen Verbalstil und Nominalstil: die Logik zu Umformen.vue. Die Sätze baut Stil.ts.
import { erklaerung, KASUS, satz, type Task, umformAufgabe } from "./Stil.ts";

export interface Props {
  art: "auswahl" | "karten";
}
/** Die gewählte Umformung (Nummer) oder die Karten in ihrer Reihenfolge. */
export type Answer = number | number[];

export const generate = (seed: number, props: Props): Task => umformAufgabe(seed, props.art);

export function check(task: Task, answer: Answer): boolean {
  if (task.art === "auswahl") return typeof answer === "number" && task.optionen[answer]?.fehler === "";
  return Array.isArray(answer) && task.loesungen.some((l) => l.join() === answer.join());
}

export const solution = (task: Task): Answer =>
  task.art === "auswahl" ? task.optionen.findIndex((o) => o.fehler === "") : [...(task.loesungen[0] as number[])];

export const wrong = (task: Task): Answer =>
  task.art === "auswahl" ? task.optionen.findIndex((o) => o.fehler !== "") : [2, 3, 0, 1];

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const weg = erklaerung(task.plan, task.zeit, task.richtung);
  if (task.art === "karten")
    return `${task.richtung === "nominal" ? "Im Nominalstil steht „erfolgte“ an zweiter Stelle, und der Genitiv folgt direkt auf sein Nomen." : "Im Nebensatz steht das Verb am Ende, danach folgt sofort das Verb des Hauptsatzes."} ${weg}`;
  const fehler = typeof answer === "number" ? task.optionen[answer]?.fehler : undefined;
  if (fehler === "kasus")
    return `Der Fall stimmt nicht. ${task.richtung === "nominal" ? `Hier braucht die Präposition den ${KASUS[task.zeit]}.` : "Das Subjekt des Nebensatzes steht im Nominativ."} ${weg}`;
  return `Der Sinn hat sich verschoben: Vergleiche, was zuerst geschah oder was der Grund ist. ${weg}`;
}

export const unanswered = (props: Props, _lang: string): string =>
  props.art === "auswahl" ? "Wähle eine Umformung." : "Lege alle Karten.";

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const stil = task.richtung === "nominal" ? "Nominalstil" : "Verbalstil";
  const angebot =
    task.art === "auswahl"
      ? task.optionen.map((o) => `„${o.text}“`).join(" / ")
      : `Ordne die Karten: ${task.folge.map((i) => task.karten[i]).join(" | ")}`;
  return {
    task: `Forme in den ${stil} um: „${task.quelle}“ ${angebot}`,
    solution: `„${satz(task.karten)}“ ${erklaerung(task.plan, task.zeit, task.richtung)}`,
  };
}

export const about = {
  task: "Ein Satz im Verbalstil oder im Nominalstil. Das Kind wählt die richtige Umformung oder legt Wortkarten in die richtige Reihenfolge und drückt „Prüfen“.",
  answer: "Eine Umformung oder eine Kartenfolge.",
  correct: "Richtig, wenn Fall und Sinn stimmen.",
  mistakes: ["Eine Umformung mit falschem Fall.", "Eine Umformung mit anderem Sinn."],
};
