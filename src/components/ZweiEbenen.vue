<script setup lang="ts">
// Eine Äußerung, darunter Sachebene und Beziehungsebene. Nur die Eingabe. Logik in ZweiEbenen.ts.
import { computed, ref, useId } from "vue";
import { type Gespraech, generate } from "./ZweiEbenen.ts";

const props = defineProps<{ aufgaben: Gespraech[]; seed: number; checked: boolean }>();
const emit = defineEmits<{ answer: [{ sache: number; beziehung: number } | undefined] }>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const sache = ref(-1);
const beziehung = ref(-1);

function melde(): void {
  emit(
    "answer",
    sache.value >= 0 && beziehung.value >= 0 ? { sache: sache.value, beziehung: beziehung.value } : undefined,
  );
}
function waehleSache(i: number): void {
  sache.value = i;
  melde();
}
function waehleBeziehung(i: number): void {
  beziehung.value = i;
  melde();
}
</script>

<template>
  <div class="ebenen">
    <p>{{ task.gespraech.situation }}</p>
    <p class="ebenen-aeusserung">„{{ task.gespraech.aeusserung }}“</p>
    <div class="ebenen-felder">
      <fieldset>
        <legend>Sachebene</legend>
        <label v-for="i in task.folgeSache" :key="i">
          <input type="radio" :name="`${id}-sache`" :checked="sache === i" @change="waehleSache(i)" />
          <span>{{ task.gespraech.sache[i] }}</span>
        </label>
      </fieldset>
      <fieldset>
        <legend>Beziehungsebene</legend>
        <label v-for="i in task.folgeBeziehung" :key="i">
          <input type="radio" :name="`${id}-beziehung`" :checked="beziehung === i" @change="waehleBeziehung(i)" />
          <span>{{ task.gespraech.beziehung[i] }}</span>
        </label>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.ebenen-aeusserung {
  font-weight: 700;
}
.ebenen-felder {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: 0.75rem;
}
fieldset {
  margin: 0;
  padding: 0.5rem 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  min-width: 0;
}
legend {
  font-weight: 600;
}
label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
}
</style>
