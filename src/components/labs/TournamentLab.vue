<template>
  <div class="lab">
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-5">
        <div class="text-subtitle2 q-mb-xs">{{ t('lab.strategies') }}</div>
        <div class="strat-list">
          <q-checkbox v-for="(s, k) in STRATEGIES" :key="k" v-model="selected" :val="k" :label="L(s.name)" dense class="q-mb-xs" />
        </div>
        <div class="q-mt-md">
          <div class="text-caption text-muted">{{ t('lab.rounds') }}: <b>{{ rounds }}</b></div>
          <q-slider v-model="rounds" :min="10" :max="400" :step="10" color="primary" />
          <div class="text-caption text-muted">{{ t('lab.noise') }}: <b>{{ (noise * 100).toFixed(0) }}%</b></div>
          <q-slider v-model="noise" :min="0" :max="0.2" :step="0.01" color="secondary" />
        </div>
        <q-btn class="full-width q-mt-sm" unelevated rounded color="primary" icon="play_arrow" :label="t('lab.run')" no-caps
               :loading="running" :disable="selected.length < 2" @click="run" />
        <div class="text-caption text-muted q-mt-sm">T=5 · R=3 · P=1 · S=0</div>
      </div>
      <div class="col-12 col-md-7">
        <div class="chart-card">
          <div class="chart-title">{{ locale === 'en' ? 'Average points per round' : 'Средно точки на рунд' }}</div>
          <div v-if="!results.length" class="text-muted q-pa-lg text-center">{{ t('lab.run') }} ▶</div>
          <TransitionGroup name="bars" tag="div" class="bars">
            <div v-for="(r, i) in results" :key="r.key" class="bar-row" :title="`${L(STRATEGIES[r.key].name)}: ${r.avg.toFixed(3)}`">
              <div class="bar-label">
                <q-icon v-if="i === 0" name="emoji_events" color="amber-8" size="16px" class="q-mr-xs" />{{ L(STRATEGIES[r.key].name) }}
              </div>
              <div class="bar-track">
                <div class="bar-fill" :class="{ top: i === 0 }" :style="{ width: (100 * r.avg / 5) + '%' }" />
              </div>
              <div class="bar-val">{{ r.avg.toFixed(2) }}</div>
            </div>
          </TransitionGroup>
        </div>
        <div v-if="results.length" class="text-body2 q-mt-sm insight">
          <q-icon name="lightbulb" color="amber-8" /> {{ insight }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { STRATEGIES, tournament } from 'src/utils/gt'
import { useGameStore } from 'stores/game'

const { t, locale } = useI18n()
const game = useGameStore()
const L = o => (typeof o === 'string' ? o : o?.[locale.value] ?? o?.bg)

const selected = ref(Object.keys(STRATEGIES))
const rounds = ref(200)
const noise = ref(0)
const results = ref([])
const running = ref(false)

function run () {
  running.value = true
  setTimeout(() => {
    results.value = tournament(selected.value, rounds.value, noise.value, 5)
    running.value = false
    game.recordLab('tournament')
  }, 30)
}

const nice = ['tft', 'gtft', 'tf2t', 'grim', 'pavlov', 'allc']
const insight = computed(() => {
  const top = results.value[0]?.key
  const en = locale.value === 'en'
  if (!top) return ''
  if (nice.includes(top)) return en ? 'A “nice” strategy (never defects first) wins. Reciprocity pays when there is a future.' : 'Печели „добра“ стратегия (никога не предава първа). Взаимността се отплаща, когато има бъдеще.'
  return en ? 'An exploiter wins here — there are too many naive or random players to feed on. Add more reciprocal strategies and run again.' : 'Тук печели експлоататор — има твърде много наивни или случайни играчи, от които да се храни. Добави повече взаимни стратегии и пусни пак.'
})
</script>
