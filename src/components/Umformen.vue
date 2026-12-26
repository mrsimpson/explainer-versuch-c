<script setup lang="ts">
// Umformen zwischen Verbal- und Nominalstil: eine von drei Umformungen wählen oder Karten legen. Nur die Eingabe.
import { computed, ref, useId } from "vue";
import { generate } from "./Umformen.ts";
import { satz } from "./Stil.ts";

const props = defineProps<{ art: "auswahl" | "karten"; seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [number | number[] | undefined] }>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const wahl = ref(-1);
const gelegt = ref<number[]>([]);

function waehle(i: number): void {
  wahl.value = i;
  emit("answer", i);
}
function melde(): void {
  emit("answer", gelegt.value.length === task.value.karten.length ? [...gelegt.value] : undefined);
}
function lege(i: number): void {
  gelegt.value = [...gelegt.value, i];
  melde();
}
function zurueck(): void {
  gelegt.value = [];
  melde();
}
</script>

<template>
  <div class="umformen">
    <p>Forme in den {{ task.richtung === "nominal" ? "Nominalstil" : "Verbalstil" }} um:</p>
    <p class="umformen-quelle">„{{ task.quelle }}“</p>
    <fieldset v-if="task.art === 'auswahl'">
      <legend>Welche Umformung stimmt?</legend>
      <label v-for="(o, i) in task.optionen" :key="i">
        <input type="radio" :name="`${id}-wahl`" :checked="wahl === i" @change="waehle(i)" />
        <span>„{{ o.text }}“</span>
      </label>
    </fieldset>
    <template v-else>
      <p>Tippe die Karten in der richtigen Reihenfolge an.</p>
      <div class="umformen-karten">
        <button v-for="i in task.folge" :key="i" type="button" :disabled="gelegt.includes(i)" @click="lege(i)">
          {{ task.karten[i] }}
        </button>
      </div>
      <p class="umformen-satz" aria-live="polite">
        {{ gelegt.length ? satz(gelegt.map((i) => task.karten[i] ?? "")) : "Dein Satz erscheint hier." }}
      </p>
      <button type="button" class="umformen-neu" @click="zurueck">Zurücksetzen</button>
    </template>
  </div>
</template>

<style scoped>
.umformen-quelle,
.umformen-satz {
  padding: 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}
.umformen-karten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
button {
  min-height: 44px;
  padding: 0.25rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
}
button:disabled {
  opacity: 0.4;
}
fieldset {
  border: 0;
  padding: 0;
  margin: 0;
}
label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  margin-bottom: 0.5rem;
}
</style>
