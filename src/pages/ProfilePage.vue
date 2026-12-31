<template>
  <q-page class="page-pad">
    <div class="page-head row items-center">
      <q-avatar size="56px" class="profile-av" text-color="white"><q-icon name="person" /></q-avatar>
      <div class="q-ml-md">
        <h1 class="page-title q-mb-none">{{ game.name || t('profile.title') }}</h1>
        <div class="text-muted">{{ t('home.nameHint') }}</div>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-6">
        <div class="node-card">
          <div class="card-title">{{ t('profile.progress') }}</div>
          <div class="kpis">
            <div class="kpi"><b>{{ game.overall }}%</b><span>{{ t('nav.map') }}</span></div>
            <div class="kpi"><b>{{ game.quizTotals.pct }}%</b><span>{{ t('profile.quizzes') }}</span></div>
            <div class="kpi"><b>{{ game.tasksSolved }}</b><span>{{ t('profile.tasks') }}</span></div>
          </div>
          <div class="stats-grid q-mt-md">
            <StatPill v-for="(m, k) in STAT_META" :key="k" :stat="k" />
          </div>
          <div class="q-mt-md text-body2">
            <q-icon name="sports_esports" color="secondary" /> {{ t('profile.game') }}:
            <b>{{ game.flags.gameTitle ? fmtx('{game}') : t('profile.noGame') }}</b>
          </div>
        </div>

        <div class="node-card q-mt-md">
          <div class="card-title">{{ t('profile.quizzes') }}</div>
          <div v-if="!Object.keys(game.quiz).length" class="text-muted">—</div>
          <div v-for="ch in chaptersWithQuiz" :key="ch.key" class="quiz-row">
            <span>{{ ch.title }}</span>
            <q-linear-progress :value="game.quiz[ch.key] ? game.quiz[ch.key].score / game.quiz[ch.key].total : 0" rounded size="8px" color="secondary" class="col" />
            <b>{{ game.quiz[ch.key] ? `${game.quiz[ch.key].score}/${game.quiz[ch.key].total}` : '—' }}</b>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-6">
        <div class="node-card">
          <div class="card-title">{{ t('profile.achievements') }} · {{ game.achievements.length }}/{{ Object.keys(achievements).length }}</div>
          <div class="ach-grid">
            <div v-for="(a, k) in achievements" :key="k" class="ach" :class="{ on: game.achievements.includes(k) }">
              <q-icon :name="game.achievements.includes(k) ? a.icon : 'lock'" size="26px" />
              <div class="ach-n">{{ L(a.name) }}</div>
              <q-tooltip>{{ L(a.desc) }}</q-tooltip>
            </div>
          </div>
        </div>

        <div class="node-card q-mt-md">
          <div class="card-title">{{ t('profile.endings') }} · {{ game.endings.length }}/3</div>
          <div class="endings-grid">
            <div v-for="e in endingList" :key="e.tier" class="ending-card" :class="[e.tier, { on: game.endings.includes(e.tier) }]">
              <q-icon :name="game.endings.includes(e.tier) ? e.icon : 'lock'" size="30px" />
              <div class="ending-name">{{ game.endings.includes(e.tier) ? L(e.name) : '???' }}</div>
              <div class="ending-hint">{{ L(e.hint) }}</div>
            </div>
          </div>
          <q-btn v-if="game.endings.length" class="q-mt-md" unelevated rounded no-caps color="secondary" icon="download"
                 :label="t('play.downloadCert')" :loading="certBusy" @click="saveCert" />
        </div>

        <div class="node-card q-mt-md">
          <div class="card-title">{{ t('profile.settings') }}</div>
          <q-list>
            <q-item tag="label" v-ripple>
              <q-item-section avatar><q-icon :name="settings.dark ? 'dark_mode' : 'light_mode'" /></q-item-section>
              <q-item-section>{{ settings.dark ? t('theme.dark') : t('theme.light') }}</q-item-section>
              <q-item-section side><q-toggle :model-value="settings.dark" color="primary" @update:model-value="settings.toggleDark()" /></q-item-section>
            </q-item>
            <q-item>
              <q-item-section avatar><q-icon name="translate" /></q-item-section>
              <q-item-section>{{ t('lang.toggle') }}</q-item-section>
              <q-item-section side>
                <q-btn-toggle :model-value="settings.lang" no-caps rounded unelevated dense toggle-color="primary"
                              :options="[{ label: 'БГ', value: 'bg' }, { label: 'EN', value: 'en' }]" @update:model-value="settings.setLang" />
              </q-item-section>
            </q-item>
            <q-item>
              <q-item-section avatar><q-icon name="format_size" /></q-item-section>
              <q-item-section>{{ t('profile.textSize') }}</q-item-section>
              <q-item-section side>
                <q-btn-toggle :model-value="settings.textSize" no-caps rounded unelevated dense toggle-color="primary"
                              :options="[{ label: 'A', value: 'sm' }, { label: 'A+', value: 'md' }, { label: 'A++', value: 'lg' }]" @update:model-value="settings.setTextSize" />
              </q-item-section>
            </q-item>
            <q-item tag="label" v-ripple>
              <q-item-section avatar><q-icon name="animation" /></q-item-section>
              <q-item-section>{{ t('profile.motion') }}</q-item-section>
              <q-item-section side><q-toggle :model-value="settings.motion" color="primary" @update:model-value="settings.setMotion" /></q-item-section>
            </q-item>
          </q-list>
          <div class="row q-gutter-sm q-mt-sm">
            <q-btn flat rounded no-caps icon="download" :label="t('profile.export')" color="primary" @click="exportSave" />
            <q-btn flat rounded no-caps icon="upload" :label="t('profile.import')" color="primary" @click="fileInput.click()" />
            <input ref="fileInput" type="file" accept="application/json" hidden @change="importSave" />
            <q-space />
            <q-btn flat rounded no-caps icon="delete_forever" :label="t('profile.reset')" color="negative" @click="reset" />
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import StatPill from 'components/StatPill.vue'
import { useGameStore, STAT_META } from 'stores/game'
import { useSettingsStore } from 'stores/settings'
import { achievements } from 'src/content/achievements'
import { chapters, L as Lx, fmt } from 'src/content'
import { downloadCertificate } from 'src/utils/certificate'

const { t, locale } = useI18n()
const $q = useQuasar()
const game = useGameStore()
const settings = useSettingsStore()
const L = o => Lx(o, locale.value)
const fmtx = s => fmt(s, game, locale.value)
const fileInput = ref(null)

const endingList = [
  { tier: 'gold', icon: 'emoji_events', name: { bg: 'Наградата на публиката', en: 'The Audience Award' }, hint: { bg: 'Силен проект, много знания и почти безгрешен финален тест.', en: 'A strong project, lots of knowledge and a near-perfect final exam.' } },
  { tier: 'silver', icon: 'military_tech', name: { bg: 'Опашката до щанда', en: 'The queue at the booth' }, hint: { bg: 'Добър проект или добър финален тест.', en: 'A good project or a good final exam.' } },
  { tier: 'bronze', icon: 'flag', name: { bg: 'Ниво 1', en: 'Level 1' }, hint: { bg: 'Твърде много купони, твърде малко работа.', en: 'Too many parties, too little work.' } }
]
const certBusy = ref(false)
async function saveCert () {
  certBusy.value = true
  try {
    await downloadCertificate({
      lang: locale.value, name: game.name || '—', game: fmt('{game}', game, locale.value), score: game.finalScore,
      quizPct: game.quizTotals.pct, tasks: game.tasksSolved, achievements: game.achievements.length, endings: game.endings.length
    })
  } finally { certBusy.value = false }
}

const chaptersWithQuiz = computed(() => chapters.flatMap(ch => Object.values(ch.nodes).filter(n => n.type === 'quiz').map(n => ({ key: n.key, title: `${ch.num}. ${L(ch.title)}` }))))

function reset () {
  $q.dialog({ message: t('profile.resetConfirm'), cancel: { flat: true, label: t('common.cancel'), noCaps: true }, ok: { label: t('common.yes'), color: 'negative', unelevated: true, noCaps: true } })
    .onOk(() => game.resetAll())
}
function exportSave () {
  const blob = new Blob([localStorage.getItem('gtq-save-v1') || '{}'], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'hod-na-igrata-save.json'
  a.click()
  URL.revokeObjectURL(a.href)
}
function importSave (e) {
  const f = e.target.files?.[0]
  if (!f) return
  f.text().then(txt => {
    try {
      const data = JSON.parse(txt)
      if (!data || typeof data !== 'object' || !data.stats) throw new Error('bad')
      localStorage.setItem('gtq-save-v1', JSON.stringify(data))
      game.$patch({ ...data, toasts: [] })
      $q.notify({ type: 'positive', message: 'OK' })
    } catch { $q.notify({ type: 'negative', message: locale.value === 'en' ? 'Invalid save file' : 'Невалиден файл' }) }
  })
}
</script>
