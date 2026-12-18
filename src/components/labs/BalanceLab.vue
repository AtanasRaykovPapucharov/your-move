<template>
  <div class="lab">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-5">
        <div v-for="s in sliders" :key="s.k" class="q-mb-sm">
          <div class="text-body2"><b>{{ L(s.win) }}</b> → {{ L(s.lose) }}: <b>{{ w[s.k] }}</b></div>
          <q-slider v-model="w[s.k]" :min="0.5" :max="6" :step="0.5" :color="s.color" markers />
        </div>
        <div class="lab-result">
          <div class="text-subtitle2">{{ t('lab.equilibriumMix') }}</div>
          <div v-for="(u, i) in units" :key="i" class="mix-line">
            {{ L(u) }}: <b>{{ (probs[i] * 100).toFixed(1) }}%</b>
          </div>
          <div class="text-caption text-muted q-mt-xs">
            {{ locale === 'en' ? 'No unit is dominant: each has a counter. Raise one unit’s win and watch which share grows.' : 'Няма доминантна единица: всяка има отговор. Увеличи победата на една и виж чий дял расте.' }}
          </div>
        </div>
      </div>
      <div class="col-12 col-md-7">
        <ThreeScene scene="balance" :data="w" height="320px" />
        <div class="payoff-wrap q-mt-sm" v-html="table" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import ThreeScene from 'components/ThreeScene.vue'
import { useGameStore } from 'stores/game'

const { t, locale } = useI18n()
const game = useGameStore()
const L = o => (typeof o === 'string' ? o : o?.[locale.value] ?? o?.bg)

const w = reactive({ a: 3, b: 1, c: 2 })
const units = [{ bg: 'Рицар', en: 'Knight' }, { bg: 'Магьосник', en: 'Mage' }, { bg: 'Стрелец', en: 'Archer' }]
const sliders = [
  { k: 'a', win: units[0], lose: units[2], color: 'primary' },
  { k: 'b', win: units[1], lose: units[0], color: 'deep-purple-5' },
  { k: 'c', win: units[2], lose: units[1], color: 'teal' }
]
// knight = rock (a), mage = paper (b), archer = scissors (c)
const probs = computed(() => { const s = w.a + w.b + w.c; return [w.c / s, w.a / s, w.b / s] })
const table = computed(() => {
  const n = units.map(L)
  // row payoff matrix [K, M, A] vs [K, M, A]
  const M = [[0, -w.b, w.a], [w.b, 0, -w.c], [-w.a, w.c, 0]]
  let h = '<table class="payoff small"><thead><tr><th class="corner"></th>' + n.map(x => `<th class="pc">${x}</th>`).join('') + '</tr></thead><tbody>'
  M.forEach((row, i) => { h += `<tr><th class="pr">${n[i]}</th>` + row.map(v => `<td><span class="pr">${v}</span>, <span class="pc">${-v}</span></td>`).join('') + '</tr>' })
  return h + '</tbody></table>'
})
let touched = false
watch(w, () => { if (!touched) { touched = true; game.recordLab('balance') } })
</script>
