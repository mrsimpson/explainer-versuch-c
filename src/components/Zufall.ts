// Fester Zufall: dieselbe Aufgabennummer gibt immer dieselbe Aufgabe.

/** Ein kleiner Zufallsgenerator mit Startwert (mulberry32). */
export function zufall(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Eine gemischte Kopie der Liste. */
export function mischen<T>(liste: readonly T[], next: () => number): T[] {
  const kopie = [...liste];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j] as T, kopie[i] as T];
  }
  return kopie;
}

/** Die Zahlen 0 bis n − 1. */
export const reihenfolge = (n: number): number[] => Array.from({ length: n }, (_, i) => i);

/** Der Eintrag zur Aufgabennummer: Nummer 1 ist der erste, danach geht es im Kreis. */
export function eintrag<T>(liste: readonly T[], seed: number): T {
  const wert = liste[(((seed - 1) % liste.length) + liste.length) % liste.length];
  if (wert === undefined) throw new Error("Die Liste der Aufgaben ist leer.");
  return wert;
}
