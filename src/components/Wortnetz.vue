<script setup lang="ts">
// Das Wortnetz: Kernwort in der Mitte, Kandidaten darum, oder der Steckbrief eines Worts. Nur die Eingabe; "Prüfen"
// und die Rückmeldung kommen vom Explainer. Logik in Wortnetz.ts.
import { computed, ref, useId } from "vue";
import { BEZIEHUNGEN, generate, type Netz, PROBEN, type Steckbrief } from "./Wortnetz.ts";

const props = defineProps<{
  modus: "verbinden" | "steckbrief";
  netze?: Netz[];
  steckbriefe?: Steckbrief[];
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [string | string[] | undefined] }>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const namen = ref<string[]>(task.value.art === "verbinden" ? task.value.netz.kandidaten.map(() => "") : []);
const wert = ref("");

function verbinde(i: number, event: Event): void {
  namen.value[i] = (event.target as HTMLSelectElement).value;
  emit("answer", namen.value.some((n) => n !== "") ? [...namen.value] : undefined);
}
function waehle(w: string): void {
  wert.value = w;
  emit("answer", w);
}
const probe = (p: string, kern: string) =>
  p.replace("Kernwort", kern).replace("Kandidat“", "… “").replace("Ein Kandidat ", "Ein … ");
</script>

<template>
  <div class="wortnetz">
    <template v-if="task.art === 'verbinden'">
      <p>{{ task.netz.satz }}</p>
      <p class="wortnetz-kern">{{ task.netz.kern }}</p>
      <ul class="wortnetz-netz">
        <li v-for="i in task.folge" :key="i">
          <label :for="`${id}-${i}`">{{ task.netz.kandidaten[i]?.wort }}</label>
          <select :id="`${id}-${i}`" :value="namen[i]" @change="verbinde(i, $event)">
            <option value="">Verbindung wählen …</option>
            <option v-for="b in BEZIEHUNGEN" :key="b" :value="b">{{ b }}</option>
          </select>
        </li>
      </ul>
      <details>
        <summary>Die Proben</summary>
        <ul>
          <li v-for="b in BEZIEHUNGEN.slice(0, 5)" :key="b">{{ probe(PROBEN[b] ?? "", task.netz.kern) }}</li>
        </ul>
      </details>
    </template>

    <template v-else>
      <div class="wortnetz-karte">
        <p class="wortnetz-kern">{{ task.brief.wort }}</p>
        <dl>
          <dt>Bedeutung</dt>
          <dd>{{ task.brief.bedeutung }}</dd>
          <dt>Herkunft</dt>
          <dd>{{ task.brief.herkunft }}</dd>
          <template v-if="task.brief.synonym">
            <dt>Synonym</dt>
            <dd>{{ task.brief.synonym }}</dd>
          </template>
        </dl>
        <p class="wortnetz-titel">Zeitleiste</p>
        <ol class="wortnetz-zeit">
          <li v-for="s in task.brief.zeit" :key="s.wann">
            <strong>{{ s.wann }}:</strong> {{ s.was }}
          </li>
        </ol>
      </div>
      <fieldset>
        <legend>
          {{
            task.brief.feld === "ursache"
              ? "Ursache: Warum kam oder änderte sich das Wort?"
              : `Wertung: Wie wirkt „${task.brief.wort}“?`
          }}
        </legend>
        <label v-for="w in task.werte" :key="w" class="wortnetz-wahl">
          <input type="radio" :name="`${id}-wert`" :checked="wert === w" @change="waehle(w)" />
          <span>{{ w }}</span>
        </label>
      </fieldset>
    </template>
  </div>
</template>

<style scoped>
.wortnetz-kern {
  width: fit-content;
  margin: 0.5rem auto;
  padding: 0.5rem 1rem;
  border: 2px solid var(--page-accent);
  border-radius: 999px;
  font-weight: 700;
}
.wortnetz-netz {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}
.wortnetz-netz li {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.wortnetz-netz label {
  font-weight: 600;
}
select {
  min-height: 44px;
  max-width: 100%;
  background: var(--page-background);
  color: var(--page-text);
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}
summary {
  min-height: 44px;
  display: flex;
  align-items: center;
}
.wortnetz-karte {
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
dt,
.wortnetz-titel {
  font-weight: 600;
}
dd {
  margin: 0 0 0.5rem;
}
.wortnetz-zeit {
  list-style: none;
  padding-left: 0.75rem;
  border-left: 3px solid var(--page-accent);
}
fieldset {
  border: 0;
  padding: 0;
  margin: 1rem 0 0;
}
.wortnetz-wahl {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
</style>
