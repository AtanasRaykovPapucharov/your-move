<template>
  <div class="lab">
    <div class="lab-presets q-mb-sm">
      <q-chip v-for="(p, k) in presets" :key="k" clickable :outline="preset !== k" color="primary"
              :text-color="preset === k ? 'white' : 'primary'" @click="load(k)">{{ L(p.name) }}</q-chip>
    </div>
    <div class="row q-col-gutter-md items-start">
      <div class="col-12 col-md-7">
        <div class="tree-lab">
          <svg viewBox="0 0 400 270" class="tree-svg-lab">
            <g class="edges">
              <line x1="200" y1="36" x2="105" y2="120" :class="{ best: step >= 3 && choice1 === 0, dim: step >= 3 && choice1 !== 0 }" />
              <line x1="200" y1="36" x2="295" y2="120" :class="{ best: step >= 3 && choice1 === 1, dim: step >= 3 && choice1 !== 1 }" />
              <line x1="105" y1="120" x2="55" y2="205" :class="{ best: step >= 1 && c2[0] === 0, dim: step >= 1 && c2[0] !== 0 }" />
              <line x1="105" y1="120" x2="155" y2="205" :class="{ best: step >= 1 && c2[0] === 1, dim: step >= 1 && c2[0] !== 1 }" />
              <line x1="295" y1="120" x2="245" y2="205" :class="{ best: step >= 2 && c2[1] === 0, dim: step >= 2 && c2[1] !== 0 }" />
              <line x1="295" y1="120" x2="345" y2="205" :class="{ best: step >= 2 && c2[1] === 1, dim: step >= 2 && c2[1] !== 1 }" />
            </g>
            <g class="lbl">
              <text x="140" y="70" text-anchor="end">{{ L(cur.moves[0]) }}</text>
              <text x="260" y="70">{{ L(cur.moves[1]) }}</text>
              <text x="72" y="165" text-anchor="end">{{ L(cur.moves[2]) }}</text>
              <text x="138" y="165">{{ L(cur.moves[3]) }}</text>
              <text x="262" y="165" text-anchor="end">{{ L(cur.moves[4]) }}</text>
              <text x="328" y="165">{{ L(cur.moves[5]) }}</text>
            </g>
            <g class="nodes">
              <circle cx="200" cy="36" r="17" class="p1" /><text x="200" y="41">1</text>
              <circle cx="105" cy="120" r="17" class="p2" :class="{ pulse: step === 1 }" /><text x="105" y="125">2</text>
              <circle cx="295" cy="120" r="17" class="p2" :class="{ pulse: step === 2 }" /><text x="295" y="125">2</text>
              <text v-if="step >= 1" x="105" y="96" class="val">({{ val(0).join(', ') }})</text>
              <text v-if="step >= 2" x="295" y="96" class="val">({{ val(1).join(', ') }})</text>
              <text v-if="step >= 3" x="200" y="12" class="val">({{ val(choice1).join(', ') }})</text>
            </g>
          </svg>
          <div class="leaf-inputs">
            <div v-for="(lf, i) in leaves" :key="i" class="leaf" :class="{ win: step >= 3 && i === winLeaf }">
              <input v-model.number="lf[0]" type="number" class="pr" />
              <input v-model.number="lf[1]" type="number" class="pc" />
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-5">
        <div class="lab-result">
          <div class="row items-center q-gutter-sm q-mb-sm">
            <q-btn unelevated color="primary" icon="skip_next" :label="step < 3 ? t('lab.step') : t('lab.reset')" no-caps @click="next" />
            <q-btn flat color="primary" icon="bolt" :label="t('lab.solve')" no-caps @click="solveAll" />
          </div>
          <q-timeline color="secondary" layout="dense" class="q-mt-none">
            <q-timeline-entry v-for="(s, i) in stepsText" :key="i" :title="s.title" :subtitle="`${t('lab.step')} ${i + 1}`"
                              :color="step > i ? 'secondary' : 'grey-5'" :icon="step > i ? 'check' : 'more_horiz'">
              <div v-if="step > i" class="text-body2">{{ s.body }}</div>
            </q-timeline-entry>
          </q-timeline>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'

const { t, locale } = useI18n()
const game = useGameStore()
const L = o => (typeof o === 'string' ? o : o?.[locale.value] ?? o?.bg)

const presets = {
  ultimatum: { name: { bg: 'Ултиматумът на бай Жоро', en: 'Zhoro’s ultimatum' }, moves: [{ bg: '100', en: '100' }, { bg: '400', en: '400' }, { bg: 'Приема', en: 'Accept' }, { bg: 'Отказва', en: 'Reject' }, { bg: 'Приема', en: 'Accept' }, { bg: 'Отказва', en: 'Reject' }], leaves: [[700, 100], [0, 0], [400, 400], [0, 0]] },
  task: { name: { bg: 'Задачата от главата', en: 'Chapter problem' }, moves: ['L', 'R', 'a', 'b', 'c', 'd'], leaves: [[3, 1], [0, 0], [2, 2], [1, 3]] },
  entry: { name: { bg: 'Нов дюнер до Ректората', en: 'New kebab stand' }, moves: [{ bg: 'Влиза', en: 'Enter' }, { bg: 'Не влиза', en: 'Stay out' }, { bg: 'Ценова война', en: 'Price war' }, { bg: 'Приема', en: 'Accommodate' }, { bg: '—', en: '—' }, { bg: '—', en: '—' }], leaves: [[-2, -1], [2, 3], [0, 6], [0, 6]] }
}
const preset = ref('ultimatum')
const leaves = ref(JSON.parse(JSON.stringify(presets.ultimatum.leaves)))
const cur = computed(() => presets[preset.value])
const step = ref(0)
function load (k) { preset.value = k; leaves.value = JSON.parse(JSON.stringify(presets[k].leaves)); step.value = 0 }

// P2 chooses at each node by maximising the 2nd number; P1 at root by the 1st.
const c2 = computed(() => [0, 1].map(n => (+leaves.value[n * 2 + 1][1] > +leaves.value[n * 2][1] ? 1 : 0)))
const val = n => leaves.value[n * 2 + c2.value[n]]
const choice1 = computed(() => (+val(1)[0] > +val(0)[0] ? 1 : 0))
const winLeaf = computed(() => choice1.value * 2 + c2.value[choice1.value])

const stepsText = computed(() => {
  const m = cur.value.moves.map(L)
  const en = locale.value === 'en'
  return [
    { title: en ? `Player 2 after “${m[0]}”` : `Играч 2 след „${m[0]}“`, body: en ? `Compares ${leaves.value[0][1]} and ${leaves.value[1][1]} → picks “${m[2 + c2.value[0]]}”.` : `Сравнява ${leaves.value[0][1]} и ${leaves.value[1][1]} → избира „${m[2 + c2.value[0]]}“.` },
    { title: en ? `Player 2 after “${m[1]}”` : `Играч 2 след „${m[1]}“`, body: en ? `Compares ${leaves.value[2][1]} and ${leaves.value[3][1]} → picks “${m[4 + c2.value[1]]}”.` : `Сравнява ${leaves.value[2][1]} и ${leaves.value[3][1]} → избира „${m[4 + c2.value[1]]}“.` },
    { title: en ? 'Player 1 at the root' : 'Играч 1 в корена', body: en ? `Foresees ${val(0)[0]} vs ${val(1)[0]} → plays “${m[choice1.value]}”. Outcome (${val(choice1.value).join(', ')}).` : `Предвижда ${val(0)[0]} срещу ${val(1)[0]} → играе „${m[choice1.value]}“. Изход (${val(choice1.value).join(', ')}).` }
  ]
})

function next () { step.value = step.value >= 3 ? 0 : step.value + 1; game.recordLab('tree') }
function solveAll () { step.value = 3; game.recordLab('tree') }
watch(leaves, () => { step.value = 0 }, { deep: true })
</script>
