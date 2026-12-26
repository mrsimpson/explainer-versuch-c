// Sach- und Beziehungsebene: Zu einer Äußerung wählt das Kind je Ebene die passende Deutung.
// Die richtige Deutung steht in den Daten immer an erster Stelle; angezeigt wird gemischt.
import { eintrag, mischen, reihenfolge, zufall } from "./Zufall.ts";

export interface Gespraech {
  situation: string;
  aeusserung: string;
  /** Drei Deutungen der Sachebene, die erste passt. */
  sache: string[];
  /** Drei Deutungen der Beziehungsebene, die erste passt. */
  beziehung: string[];
  /** Das Signal, das die Beziehungsebene trägt. */
  signal: string;
}
export interface Props {
  aufgaben: Gespraech[];
}
export interface Task {
  gespraech: Gespraech;
  folgeSache: number[];
  folgeBeziehung: number[];
}
export interface Answer {
  sache: number;
  beziehung: number;
}

export function generate(seed: number, props: Props): Task {
  const next = zufall(seed);
  const gespraech = eintrag(props.aufgaben, seed);
  return {
    gespraech,
    folgeSache: mischen(reihenfolge(gespraech.sache.length), next),
    folgeBeziehung: mischen(reihenfolge(gespraech.beziehung.length), next),
  };
}

export const check = (_task: Task, answer: Answer): boolean => answer.sache === 0 && answer.beziehung === 0;
export const solution = (_task: Task): Answer => ({ sache: 0, beziehung: 0 });
export const wrong = (_task: Task): Answer => ({ sache: 1, beziehung: 1 });

export function reason(task: Task, answer: Answer, _props?: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const teile: string[] = [];
  if (answer.sache !== 0)
    teile.push("Sachebene: Was sagt der Satz über die Sache? Nimm nur das, was auch ein Fremder überprüfen könnte.");
  if (answer.beziehung !== 0)
    teile.push(
      `Beziehungsebene: Was sagt der Satz darüber, wie die beiden zueinander stehen? Achte auf dieses Signal: ${task.gespraech.signal}`,
    );
  return teile.join(" ");
}

export const unanswered = (_props: Props, _lang: string): string => "Wähle auf jeder Ebene eine Deutung.";

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const { gespraech: g } = task;
  const liste = (folge: number[], texte: string[]) => folge.map((i) => texte[i]).join(" / ");
  return {
    task: `${g.situation} „${g.aeusserung}“ Sachebene: ${liste(task.folgeSache, g.sache)} Beziehungsebene: ${liste(task.folgeBeziehung, g.beziehung)}`,
    solution: `Sachebene: ${g.sache[0]} Beziehungsebene: ${g.beziehung[0]} Signal: ${g.signal}`,
  };
}

export const about = {
  task: "Eine Äußerung in einer kurzen Situation. Das Kind wählt je eine Deutung für die Sachebene und die Beziehungsebene und drückt „Prüfen“.",
  answer: "Je Ebene eine von drei Deutungen.",
  correct: "Richtig, wenn beide Deutungen passen.",
  mistakes: ["Die Sachebene enthält schon eine Wertung.", "Die Beziehungsebene übersieht das Signal."],
};
