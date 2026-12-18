<template>
  <div class="lab">
    <div class="lab-presets q-mb-sm">
      <q-chip v-for="(p, k) in presets" :key="k" clickable :outline="preset !== k" color="primary"
              :text-color="preset === k ? 'white' : 'primary'" @click="load(k)">{{ L(p.name) }}</q-chip>
    </div>
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-5">
        <div class="matrix-edit">
          <div class="me-row me-head">
            <div class="me-corner"><span class="pr">{{ L(cur.rowName) }}</span> \ <span class="pc">{{ L(cur.colName) }}</span></div>
            <div v-for="(c, j) in cur.cols" :key="j" class="me-colh pc">{{ L(c) }}</div>
          </div>
          <div v-for="(row, i) in cells" :key="i" class="me-row">
            <div class="me-rowh pr">{{ L(cur.rows[i]) }}</div>
            <div v-for="(cell, j) in row" :key="j" class="me-cell">
              <input v-model.number="cell[0]" type="number" step="0.05" class="pr" />
              <input v-model.number="cell[1]" type="number" step="0.05" class="pc" />
            </div>
          </div>
        </div>
        <div class="lab-result q-mt-md">
          <div class="text-subtitle2">{{ t('lab.equilibriumMix') }}</div>
          <template v-if="eq">
            <div class="mix-line"><span class="pr">{{ L(cur.rowName) }}</span>: {{ L(cur.rows[0]) }} <b>{{ pct(eq.p) }}</b>, {{ L(cur.rows[1]) }} <b>{{ pct(1 - eq.p) }}</b></div>
            <div class="mix-line"><span class="pc">{{ L(cur.colName) }}</span>: {{ L(cur.cols[0]) }} <b>{{ pct(eq.q) }}</b>, {{ L(cur.cols[1]) }} <b>{{ pct(1 - eq.q) }}</b></div>
            <div class="text-caption text-muted q-mt-xs">{{ t('lab.expected') }}: {{ eq.v1.toFixed(3) }} / {{ eq.v2.toFixed(3) }}</div>
          </template>
          <div v-else class="text-muted">{{ locale === 'en' ? 'No fully mixed equilibrium — some pure strategy is better.' : 'Няма напълно смесено равновесие — някоя чиста стратегия е по-добра.' }}</div>
        </div>
      </div>
      <div class="col-12 col-md-7">
        <div class="chart-card">
          <div class="chart-title">
            {{ t('lab.expected') }} · {{ L(cur.rowName) }}
            <span class="chart-legend">
              <span><i class="sw" style="background: var(--c-p1)" />{{ L(cur.rows[0]) }}</span>
              <span><i class="sw" style="background: var(--c-p2)" />{{ L(cur.rows[1]) }}</span>
            </span>
          </div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="chart" role="img" :aria-label="t('lab.expected')"
               @pointermove="onHover" @pointerleave="hover = null">
            <g class="grid">
              <line v-for="g in yTicks" :key="'g' + g" :x1="pad.l" :x2="W - pad.r" :y1="y(g)" :y2="y(g)" />
            </g>
            <g class="axis">
              <text v-for="g in yTicks" :key="'t' + g" :x="pad.l - 6" :y="y(g) + 4" text-anchor="end">{{ fmtN(g) }}</text>
              <text v-for="g in [0, 0.25, 0.5, 0.75, 1]" :key="'x' + g" :x="x(g)" :y="H - pad.b + 16" text-anchor="middle">{{ g }}</text>
              <text :x="(W + pad.l) / 2" :y="H - 4" text-anchor="middle" class="axis-title">q = P({{ L(cur.colName) }} → {{ L(cur.cols[0]) }})</text>
            </g>
            <line :x1="x(0)" :y1="y(E(0, 0))" :x2="x(1)" :y2="y(E(0, 1))" class="ln p1" />
            <line :x1="x(0)" :y1="y(E(1, 0))" :x2="x(1)" :y2="y(E(1, 1))" class="ln p2" />
            <text :x="x(1) - 4" :y="y(E(0, 1)) - 8" text-anchor="end" class="dl">{{ L(cur.rows[0]) }}</text>
            <text :x="x(1) - 4" :y="y(E(1, 1)) + 16" text-anchor="end" class="dl">{{ L(cur.rows[1]) }}</text>
            <g v-if="eq">
              <line :x1="x(eq.q)" :x2="x(eq.q)" :y1="pad.t" :y2="H - pad.b" class="eqline" />
              <circle :cx="x(eq.q)" :cy="y(eq.v1)" r="6" class="eqdot" />
              <text :x="x(eq.q) + 8" :y="pad.t + 12" class="dl">q* = {{ eq.q.toFixed(3) }}</text>
            </g>
            <g>
              <line :x1="x(q)" :x2="x(q)" :y1="pad.t" :y2="H - pad.b" class="cross" />
              <circle :cx="x(q)" :cy="y(E(0, q))" r="5" class="dot p1" />
              <circle :cx="x(q)" :cy="y(E(1, q))" r="5" class="dot p2" />
            </g>
            <g v-if="hover !== null" class="tip" :transform="`translate(${Math.min(x(hover) + 10, W - 150)}, ${pad.t + 20})`">
              <rect width="140" height="50" rx="8" />
              <text x="10" y="18">q = {{ hover.toFixed(2) }}</text>
              <text x="10" y="36">{{ E(0, hover).toFixed(2) }} · {{ E(1, hover).toFixed(2) }}</text>
            </g>
          </svg>
        </div>
        <div class="q-px-sm q-mt-sm">
          <div class="text-caption text-muted">{{ t('lab.probability') }} q: <b>{{ q.toFixed(2) }}</b> → {{ t('lab.bestResponse') }}: <b>{{ brText }}</b></div>
          <q-slider v-model="q" :min="0" :max="1" :step="0.01" color="primary" label />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { mixed2x2 } from 'src/utils/gt'
import { useGameStore } from 'stores/game'

const props = defineProps({ preset: { type: String, default: 'pennies' } })
const { t, locale } = useI18n()
const game = useGameStore()
const L = o => (typeof o === 'string' ? o : o?.[locale.value] ?? o?.bg)

const presets = {
  pennies: { name: { bg: 'Ези-тура', en: 'Pennies' }, rowName: '1', colName: '2', rows: [{ bg: 'Ези', en: 'Heads' }, { bg: 'Тура', en: 'Tails' }], cols: [{ bg: 'Ези', en: 'Heads' }, { bg: 'Тура', en: 'Tails' }], cells: [[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]] },
  penalty: { name: { bg: 'Дузпа', en: 'Penalty' }, rowName: { bg: 'Изпълнител', en: 'Kicker' }, colName: { bg: 'Вратар', en: 'Keeper' }, rows: [{ bg: 'Ляво', en: 'Left' }, { bg: 'Дясно', en: 'Right' }], cols: [{ bg: 'Ляво', en: 'Left' }, { bg: 'Дясно', en: 'Right' }], cells: [[[0.58, -0.58], [0.95, -0.95]], [[0.93, -0.93], [0.7, -0.7]]] },
  bos: { name: { bg: 'Битка на половете', en: 'Battle of sexes' }, rowName: { bg: 'Ти', en: 'You' }, colName: { bg: 'Мира', en: 'Mira' }, rows: [{ bg: 'Хакатон', en: 'Hackathon' }, { bg: 'Концерт', en: 'Gig' }], cols: [{ bg: 'Хакатон', en: 'Hackathon' }, { bg: 'Концерт', en: 'Gig' }], cells: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]] },
  chicken: { name: { bg: 'Страхливец', en: 'Chicken' }, rowName: { bg: 'Боби', en: 'Bobi' }, colName: { bg: 'Кало', en: 'Kalo' }, rows: [{ bg: 'Отбива', en: 'Swerve' }, { bg: 'Право', en: 'Straight' }], cols: [{ bg: 'Отбива', en: 'Swerve' }, { bg: 'Право', en: 'Straight' }], cells: [[[0, 0], [-1, 1]], [[1, -1], [-10, -10]]] }
}
const preset = ref(props.preset in presets ? props.preset : 'pennies')
const cells = ref(JSON.parse(JSON.stringify(presets[preset.value].cells)))
const cur = computed(() => presets[preset.value])
const q = ref(0.5)
const hover = ref(null)
function load (k) { preset.value = k; cells.value = JSON.parse(JSON.stringify(presets[k].cells)) }

const eq = computed(() => mixed2x2(cells.value))
const E = (r, qq) => (+cells.value[r][0][0] || 0) * qq + (+cells.value[r][1][0] || 0) * (1 - qq)
const brText = computed(() => {
  const a = E(0, q.value), b = E(1, q.value)
  if (Math.abs(a - b) < 1e-6) return locale.value === 'en' ? 'indifferent' : 'безразличен'
  return L(cur.value.rows[a > b ? 0 : 1])
})

const W = 520, H = 280, pad = { l: 44, r: 14, t: 14, b: 40 }
const range = computed(() => {
  const vals = [E(0, 0), E(0, 1), E(1, 0), E(1, 1)]
  let lo = Math.min(...vals), hi = Math.max(...vals)
  if (hi - lo < 1e-6) { lo -= 1; hi += 1 }
  const m = (hi - lo) * 0.12
  return [lo - m, hi + m]
})
const x = v => pad.l + v * (W - pad.l - pad.r)
const y = v => { const [lo, hi] = range.value; return H - pad.b - ((v - lo) / (hi - lo)) * (H - pad.t - pad.b) }
const yTicks = computed(() => {
  const [lo, hi] = range.value
  const step = niceStep((hi - lo) / 4)
  const out = []
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(6))
  return out
})
function niceStep (s) { const p = Math.pow(10, Math.floor(Math.log10(s))); const f = s / p; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p }
const fmtN = v => (Math.abs(v) < 10 ? +v.toFixed(2) : Math.round(v))
const pct = v => `${(v * 100).toFixed(1)}%`

function onHover (e) {
  const svg = e.currentTarget
  const r = svg.getBoundingClientRect()
  const px = ((e.clientX - r.left) / r.width) * W
  const v = (px - pad.l) / (W - pad.l - pad.r)
  hover.value = v >= 0 && v <= 1 ? v : null
}

let touched = false
watch([cells, q], () => { if (!touched) { touched = true; game.recordLab('mixed') } }, { deep: true })
</script>
