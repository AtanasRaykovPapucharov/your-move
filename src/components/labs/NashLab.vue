<template>
  <div class="lab">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <div class="lab-presets q-mb-sm">
          <q-chip v-for="(p, k) in presets" :key="k" clickable :outline="preset !== k" color="primary"
                  :text-color="preset === k ? 'white' : 'primary'" @click="load(k)">{{ L(p.name) }}</q-chip>
          <q-chip clickable color="secondary" text-color="white" icon="casino" @click="randomGame">{{ t('lab.random') }}</q-chip>
        </div>
        <div class="matrix-edit" role="table" :aria-label="t('lab.nash')">
          <div class="me-row me-head">
            <div class="me-corner">
              <span class="pr">{{ L(cur.rowName) }}</span> \ <span class="pc">{{ L(cur.colName) }}</span>
            </div>
            <div v-for="(c, j) in cur.cols" :key="j" class="me-colh pc">{{ L(c) }}</div>
          </div>
          <div v-for="(row, i) in cells" :key="i" class="me-row">
            <div class="me-rowh pr">{{ L(cur.rows[i]) }}</div>
            <div v-for="(cell, j) in row" :key="j" class="me-cell" :class="{ eq: isEq(i, j) }">
              <input v-model.number="cell[0]" type="number" class="pr" :aria-label="`u1 ${i},${j}`" />
              <input v-model.number="cell[1]" type="number" class="pc" :aria-label="`u2 ${i},${j}`" />
              <q-icon v-if="isEq(i, j)" name="star" class="eq-star" />
              <div class="br-marks">
                <span v-if="br.rowBR[j].includes(i)" class="br pr">●</span>
                <span v-if="br.colBR[i].includes(j)" class="br pc">●</span>
              </div>
            </div>
          </div>
        </div>
        <div class="lab-legend q-mt-sm">
          <span><span class="dot pr" /> {{ t('lab.rowPlayer') }}</span>
          <span><span class="dot pc" /> {{ t('lab.colPlayer') }}</span>
          <span>● = {{ t('lab.bestResponse') }}</span>
        </div>
      </div>
      <div class="col-12 col-md-6">
        <ThreeScene scene="matrix" :key="cells.length + 'x' + cells[0].length" :data="sceneData" height="260px" />
        <div class="lab-result q-mt-md">
          <div class="text-subtitle2">{{ t('lab.equilibria') }}</div>
          <div v-if="eqs.length" class="q-gutter-xs">
            <q-chip v-for="([r, c], k) in eqs" :key="k" color="amber-7" text-color="black" icon="star">
              ({{ L(cur.rows[r]) }}, {{ L(cur.cols[c]) }}) → {{ cells[r][c][0] }}, {{ cells[r][c][1] }}
            </q-chip>
          </div>
          <div v-else class="text-muted">{{ t('lab.none') }}</div>
          <div class="text-subtitle2 q-mt-sm">{{ t('lab.dominant') }}</div>
          <div class="text-body2">
            <span class="pr">{{ L(cur.rowName) }}:</span> {{ dom.row >= 0 ? L(cur.rows[dom.row]) : '—' }} ·
            <span class="pc">{{ L(cur.colName) }}:</span> {{ dom.col >= 0 ? L(cur.cols[dom.col]) : '—' }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import ThreeScene from 'components/ThreeScene.vue'
import { pureNash, dominant, bestResponses } from 'src/utils/gt'
import { useGameStore } from 'stores/game'

const props = defineProps({ preset: { type: String, default: 'pd' } })
const { t, locale } = useI18n()
const game = useGameStore()
const L = o => (typeof o === 'string' ? o : o?.[locale.value] ?? o?.bg)

const presets = {
  pd: { name: { bg: 'Дилемата', en: 'Dilemma' }, rowName: { bg: 'Ти', en: 'You' }, colName: { bg: 'Кало', en: 'Kalo' }, rows: [{ bg: 'Мълча', en: 'Silent' }, { bg: 'Обвинявам', en: 'Blame' }], cols: [{ bg: 'Мълчи', en: 'Silent' }, { bg: 'Обвинява', en: 'Blame' }], cells: [[[-1, -1], [-10, 0]], [[0, -10], [-5, -5]]] },
  stag: { name: { bg: 'Лов на елени', en: 'Stag hunt' }, rowName: { bg: 'Вики', en: 'Viki' }, colName: { bg: 'Ти', en: 'You' }, rows: [{ bg: 'Елен', en: 'Stag' }, { bg: 'Заек', en: 'Hare' }], cols: [{ bg: 'Елен', en: 'Stag' }, { bg: 'Заек', en: 'Hare' }], cells: [[[4, 4], [0, 2]], [[2, 0], [2, 2]]] },
  bos: { name: { bg: 'Битка на половете', en: 'Battle of sexes' }, rowName: { bg: 'Ти', en: 'You' }, colName: { bg: 'Мира', en: 'Mira' }, rows: [{ bg: 'Хакатон', en: 'Hackathon' }, { bg: 'Концерт', en: 'Gig' }], cols: [{ bg: 'Хакатон', en: 'Hackathon' }, { bg: 'Концерт', en: 'Gig' }], cells: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]] },
  chicken: { name: { bg: 'Страхливец', en: 'Chicken' }, rowName: { bg: 'Боби', en: 'Bobi' }, colName: { bg: 'Кало', en: 'Kalo' }, rows: [{ bg: 'Отбива', en: 'Swerve' }, { bg: 'Право', en: 'Straight' }], cols: [{ bg: 'Отбива', en: 'Swerve' }, { bg: 'Право', en: 'Straight' }], cells: [[[0, 0], [-1, 1]], [[1, -1], [-10, -10]]] },
  pennies: { name: { bg: 'Ези-тура', en: 'Pennies' }, rowName: '1', colName: '2', rows: [{ bg: 'Ези', en: 'Heads' }, { bg: 'Тура', en: 'Tails' }], cols: [{ bg: 'Ези', en: 'Heads' }, { bg: 'Тура', en: 'Tails' }], cells: [[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]] },
  meet: { name: { bg: 'Срещата 3×3', en: 'Meeting 3×3' }, rowName: { bg: 'Ти', en: 'You' }, colName: { bg: 'Те', en: 'Them' }, rows: [{ bg: 'Библ.', en: 'Library' }, { bg: 'Кафене', en: 'Café' }, { bg: 'Автомат', en: 'Machine' }], cols: [{ bg: 'Библ.', en: 'Library' }, { bg: 'Кафене', en: 'Café' }, { bg: 'Автомат', en: 'Machine' }], cells: [[[2, 2], [0, 0], [0, 0]], [[0, 0], [2, 2], [0, 0]], [[0, 0], [0, 0], [3, 3]]] },
  free: { name: { bg: '3×3 задача', en: '3×3 problem' }, rowName: 'A', colName: 'B', rows: ['T', 'M', 'B'], cols: ['L', 'C', 'R'], cells: [[[4, 3], [5, 1], [6, 2]], [[2, 1], [8, 4], [3, 6]], [[3, 0], [9, 6], [2, 8]]] }
}

const preset = ref(props.preset in presets ? props.preset : 'pd')
const cells = ref(JSON.parse(JSON.stringify(presets[preset.value].cells)))
const cur = computed(() => presets[preset.value])

function randomGame () {
  const size = Math.random() < 0.5 ? 2 : 3
  const lbl = n => Array.from({ length: n }, (_, i) => 'ABC'[i])
  const r = () => Math.floor(Math.random() * 10) - 2
  presets.rnd = {
    name: { bg: 'Случайна', en: 'Random' }, rowName: '1', colName: '2',
    rows: lbl(size), cols: lbl(size).map(x => x.toLowerCase()),
    cells: Array.from({ length: size }, () => Array.from({ length: size }, () => [r(), r()]))
  }
  preset.value = null // force labels/headers to refresh even when re-rolling
  load('rnd')
}

function load (k) {
  preset.value = k
  cells.value = JSON.parse(JSON.stringify(presets[k].cells))
}

const eqs = computed(() => pureNash(cells.value))
const dom = computed(() => dominant(cells.value))
const br = computed(() => bestResponses(cells.value))
const isEq = (i, j) => eqs.value.some(([a, b]) => a === i && b === j)
const sceneData = computed(() => ({ cells: cells.value, hl: eqs.value }))

let touched = false
watch(cells, () => { if (!touched) { touched = true; game.recordLab('nash') } }, { deep: true })
</script>
