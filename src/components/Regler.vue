<script setup lang="ts">
// Der Regler mit zwei Polen und fünf Stufen. Er ist nur die Eingabe: "Prüfen", Rückmeldung und "Neue Aufgabe" kommen
// vom Explainer. Logik in Regler.ts.
import { computed, ref, useId } from "vue";
import { type Botschaft, type Einordnung, generate, type Reihe, STUFEN, zitat } from "./Regler.ts";

const props = defineProps<{
  modus: "einordnen" | "fassung" | "reihe";
  links: string;
  rechts: string;
  stufen?: string[];
  einordnungen?: Einordnung[];
  botschaften?: Botschaft[];
  reihen?: Reihe[];
  quelle?: "stil" | "beeinflussung";
  seed: number;
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [{ stufe: number; merkmal: string } | number | number[] | undefined] }>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const stufe = ref(0);
const merkmal = ref("");
const fassung = ref(-1);
const folge = ref<number[]>(task.value.art === "reihe" ? [...task.value.folge] : []);

function einordnen(): void {
  emit("answer", stufe.value && merkmal.value ? { stufe: stufe.value, merkmal: merkmal.value } : undefined);
}
function waehleStufe(wert: number): void {
  stufe.value = wert;
  einordnen();
}
function waehleMerkmal(wert: string): void {
  merkmal.value = wert;
  einordnen();
}
function waehleFassung(wert: number): void {
  fassung.value = wert;
  emit("answer", wert);
}
function schiebe(von: number, um: number): void {
  const liste = [...folge.value];
  const nach = von + um;
  [liste[von], liste[nach]] = [liste[nach] as number, liste[von] as number];
  folge.value = liste;
  emit("answer", [...liste]);
}
</script>

<template>
  <div class="regler">
    <template v-if="task.art === 'einordnen'">
      <p class="regler-text">{{ zitat(task.probe.text) }}</p>
    </template>
    <template v-else-if="task.art === 'fassung'">
      <p>Botschaft: {{ task.botschaft.botschaft }}</p>
      <p>Welche Fassung gehört auf Stufe {{ task.botschaft.ziel }}?</p>
    </template>
    <p v-else>{{ task.reihe.auftrag }}</p>

    <div class="regler-leiste" aria-hidden="false">
      <p class="regler-pole">
        <span>← {{ links }}</span>
        <span>{{ rechts }} →</span>
      </p>
      <div
        v-if="task.art === 'einordnen'"
        role="radiogroup"
        :aria-label="`Stufe von ${links} bis ${rechts}`"
        class="regler-stufen"
      >
        <label v-for="s in STUFEN" :key="s" :class="{ 'regler-gewaehlt': stufe === s }">
          <input type="radio" :name="`${id}-stufe`" :checked="stufe === s" @change="waehleStufe(s)" />
          {{ s }}
        </label>
      </div>
      <div v-else class="regler-stufen" aria-hidden="true">
        <span
          v-for="s in STUFEN"
          :key="s"
          :class="{ 'regler-gewaehlt': task.art === 'fassung' && task.botschaft.ziel === s }"
          >{{ s }}</span
        >
      </div>
      <ol v-if="stufen" class="regler-bedeutung">
        <li v-for="b in stufen" :key="b">{{ b }}</li>
      </ol>
    </div>

    <fieldset v-if="task.art === 'einordnen'">
      <legend>Welches Merkmal zeigt das?</legend>
      <label v-for="m in task.wahl" :key="m" class="regler-wahl">
        <input type="radio" :name="`${id}-merkmal`" :checked="merkmal === m" @change="waehleMerkmal(m)" />
        <span>{{ m }}</span>
      </label>
    </fieldset>

    <fieldset v-else-if="task.art === 'fassung'">
      <legend>Fassungen</legend>
      <label v-for="i in task.folge" :key="i" class="regler-wahl">
        <input type="radio" :name="`${id}-fassung`" :checked="fassung === i" @change="waehleFassung(i)" />
        <span>„{{ task.botschaft.fassungen[i]?.text }}“</span>
      </label>
    </fieldset>

    <ol v-else class="regler-karten">
      <li v-for="(k, position) in folge" :key="k">
        <span>„{{ task.reihe.karten[k]?.text }}“</span>
        <span class="regler-knoepfe">
          <button
            type="button"
            :disabled="position === 0"
            :aria-label="`„${task.reihe.karten[k]?.text}“ nach oben, Richtung ${links}`"
            @click="schiebe(position, -1)"
          >
            ↑
          </button>
          <button
            type="button"
            :disabled="position === folge.length - 1"
            :aria-label="`„${task.reihe.karten[k]?.text}“ nach unten, Richtung ${rechts}`"
            @click="schiebe(position, 1)"
          >
            ↓
          </button>
        </span>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.regler-text {
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.regler-pole {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin: 0 0 0.25rem;
  font-weight: 600;
}
.regler-pole span:last-child {
  text-align: right;
}
.regler-stufen {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  overflow: hidden;
}
.regler-stufen > * {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  min-height: 44px;
  border-right: 1px solid var(--page-border);
}
.regler-stufen > *:last-child {
  border-right: 0;
}
.regler-gewaehlt {
  background: var(--page-accent);
  color: var(--page-on-accent);
  font-weight: 700;
  text-decoration: underline;
}
.regler-bedeutung {
  margin: 0.25rem 0 0;
  padding-left: 1.5rem;
  color: var(--page-muted);
}
fieldset {
  border: 0;
  padding: 0;
  margin: 1rem 0 0;
}
.regler-wahl {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
.regler-karten {
  padding-left: 1.5rem;
}
.regler-karten li {
  margin-bottom: 0.5rem;
}
.regler-knoepfe {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.25rem;
}
.regler-knoepfe button {
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}
.regler-knoepfe button:disabled {
  opacity: 0.4;
}
</style>
