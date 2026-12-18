<template>
  <div class="lab">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-5">
        <q-btn-toggle v-model="kind" spread no-caps rounded unelevated :color="$q.dark.isActive ? 'grey-9' : 'grey-3'" :text-color="$q.dark.isActive ? 'grey-3' : 'grey-9'" toggle-color="primary" class="q-mb-md"
                      :options="[{ label: locale === 'en' ? 'Second price (Vickrey)' : 'Втора цена (Викри)', value: 2 }, { label: locale === 'en' ? 'First price' : 'Първа цена', value: 1 }]" />
        <div class="text-body2">{{ locale === 'en' ? 'Your value' : 'Твоята стойност' }}: <b>{{ value }}</b></div>
        <q-slider v-model="value" :min="10" :max="100" :step="1" color="secondary" />
        <div class="text-body2">{{ locale === 'en' ? 'Your bid' : 'Твоята оферта' }}: <b>{{ bid }}</b></div>
        <q-slider v-model="bid" :min="0" :max="100" :step="1" color="primary" />
        <div class="text-body2">{{ locale === 'en' ? 'Rivals' : 'Съперници' }}: <b>{{ rivals }}</b></div>
        <q-slider v-model="rivals" :min="1" :max="6" :step="1" color="grey-7" markers />
        <div class="lab-result q-mt-sm">
          <div class="mix-line">{{ locale === 'en' ? 'Average profit at your bid' : 'Средна печалба при твоята оферта' }}: <b>{{ at(bid).toFixed(2) }}</b></div>
          <div class="mix-line">{{ locale === 'en' ? 'Best bid found' : 'Най-добра оферта' }}: <b>{{ best.bid }}</b> → {{ best.v.toFixed(2) }}</div>
          <div class="text-caption text-muted q-mt-xs">{{ note }}</div>
        </div>
      </div>
      <div class="col-12 col-md-7">
        <div class="chart-card">
          <div class="chart-title">{{ locale === 'en' ? 'Average profit vs. your bid (2,000 simulated auctions each)' : 'Средна печалба според офертата (по 2000 симулирани търга)' }}</div>
          <svg :viewBox="`0 0 ${W} ${H}`" class="chart" @pointermove="onHover" @pointerleave="hover = null">
            <g class="grid"><line v-for="g in yt" :key="g" :x1="pad.l" :x2="W - pad.r" :y1="y(g)" :y2="y(g)" /></g>
            <g class="axis">
              <text v-for="g in yt" :key="'t' + g" :x="pad.l - 6" :y="y(g) + 4" text-anchor="end">{{ +g.toFixed(1) }}</text>
              <text v-for="g in [0, 25, 50, 75, 100]" :key="'x' + g" :x="x(g)" :y="H - pad.b + 16" text-anchor="middle">{{ g }}</text>
              <text :x="(W + pad.l) / 2" :y="H - 4" text-anchor="middle" class="axis-title">{{ locale === 'en' ? 'bid' : 'оферта' }}</text>
            </g>
            <line :x1="x(value)" :x2="x(value)" :y1="pad.t" :y2="H - pad.b" class="eqline" />
            <text :x="x(value) + 6" :y="pad.t + 12" class="dl">{{ locale === 'en' ? 'value' : 'стойност' }}</text>
            <path :d="path" class="ln p1" fill="none" />
            <circle :cx="x(best.bid)" :cy="y(best.v)" r="6" class="eqdot" />
            <circle :cx="x(bid)" :cy="y(at(bid))" r="5" class="dot p2" />
            <g v-if="hover !== null" class="tip" :transform="`translate(${Math.min(x(hover) + 10, W - 150)}, ${pad.t + 20})`">
              <rect width="140" height="34" rx="8" />
              <text x="10" y="22">{{ hover }} → {{ at(hover).toFixed(2) }}</text>
            </g>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'

const { locale } = useI18n()
const game = useGameStore()
const kind = ref(2), value = ref(60), bid = ref(40), rivals = ref(3), hover = ref(null)

// deterministic pseudo-random rivals so the curve is smooth & stable
function rng (seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } }
const samples = computed(() => {
  const r = rng(42 + rivals.value * 7)
  const out = []
  for (let i = 0; i < 2000; i++) {
    const bids = []
    for (let k = 0; k < rivals.value; k++) {
      const v = r() * 100
      bids.push(kind.value === 2 ? v : v * rivals.value / (rivals.value + 1)) // rivals bid optimally for each format
    }
    out.push(Math.max(...bids))
  }
  return out
})
const curve = computed(() => {
  const res = []
  for (let b = 0; b <= 100; b++) {
    let sum = 0
    samples.value.forEach(top => { if (b > top) sum += value.value - (kind.value === 2 ? top : b) })
    res.push(sum / samples.value.length)
  }
  return res
})
const at = b => curve.value[Math.round(b)] ?? 0
const best = computed(() => { let bi = 0; curve.value.forEach((v, i) => { if (v > curve.value[bi]) bi = i }); return { bid: bi, v: curve.value[bi] } })
const note = computed(() => {
  const en = locale.value === 'en'
  if (kind.value === 2) return en ? 'Second price: the peak sits at your value — bidding the truth is optimal.' : 'Втора цена: върхът е точно при стойността ти — честната оферта е оптимална.'
  return en ? 'First price: you should shade your bid below your value — and how much depends on the rivals.' : 'Първа цена: трябва да предложиш по-малко от стойността — колко, зависи от съперниците.'
})

const W = 520, H = 280, pad = { l: 44, r: 14, t: 14, b: 40 }
const hi = computed(() => Math.max(1, ...curve.value) * 1.15)
const lo = computed(() => Math.min(0, ...curve.value) * 1.15)
const x = v => pad.l + (v / 100) * (W - pad.l - pad.r)
const y = v => H - pad.b - ((v - lo.value) / (hi.value - lo.value)) * (H - pad.t - pad.b)
const yt = computed(() => {
  const raw = (hi.value - lo.value) / 4
  const p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p
  const step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p
  const out = []
  for (let v = Math.ceil(lo.value / step) * step; v <= hi.value + 1e-9; v += step) out.push(+v.toFixed(6))
  return out
})
const path = computed(() => curve.value.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(''))
function onHover (e) {
  const r = e.currentTarget.getBoundingClientRect()
  const v = Math.round((((e.clientX - r.left) / r.width) * W - pad.l) / (W - pad.l - pad.r) * 100)
  hover.value = v >= 0 && v <= 100 ? v : null
}
let touched = false
watch([value, bid, rivals, kind], () => { if (!touched) { touched = true; game.recordLab('auction') } })
</script>
