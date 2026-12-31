<template>
  <q-page class="page-pad play-page">
    <div v-if="!game.started" class="empty-state">
      <q-icon name="auto_stories" size="64px" color="primary" />
      <div class="text-h6 q-mt-md">{{ t('play.notStarted') }}</div>
      <q-btn class="q-mt-md" unelevated rounded color="primary" :label="t('home.start')" to="/" no-caps />
    </div>

    <div v-else-if="node" class="play-wrap">
      <!-- chapter header -->
      <div class="ch-head">
        <q-btn flat round dense icon="arrow_back" :disable="!game.history.length" :aria-label="t('play.back')" @click="game.back()">
          <q-tooltip>{{ t('play.back') }}</q-tooltip>
        </q-btn>
        <div class="ch-badge" :style="{ background: chapter.color }"><q-icon :name="chapter.icon" size="18px" /></div>
        <div class="ch-meta">
          <div class="ch-kicker">{{ t('home.chapter') }} {{ chapter.num }} · {{ L(chapter.topic) }}</div>
          <div class="ch-title">{{ L(chapter.title) }}</div>
        </div>
        <q-space />
        <div class="ch-progress gt-xs">
          <q-linear-progress :value="game.chapterProgress(chapter.id)" rounded size="6px" :style="{ '--q-primary': chapter.color }" color="primary" />
        </div>
      </div>

      <q-banner v-if="game.resume" rounded dense class="resume-banner q-mb-md">
        <template #avatar><q-icon name="history" color="primary" /></template>
        {{ t('play.replaying', { n: chapter.num }) }}
        <template #action>
          <q-btn flat rounded no-caps color="primary" icon="redo" :label="t('play.resume', { n: resumeChapter?.num })" @click="game.resumeReplay()" />
        </template>
      </q-banner>

      <div class="xs-stats lt-sm">
        <StatPill v-for="(m, k) in STAT_META" :key="k" :stat="k" compact />
      </div>

      <!-- 3D: teaching visualisations only (theory) -->
      <ThreeScene v-if="visual && visual.kind === '3d'" :key="'3d' + visual.scene" :scene="visual.scene" :data="visual.data" :height="sceneHeight" class="q-mb-md scene-card">
        <div class="scene-type" :class="'t-' + node.type"><q-icon :name="typeIcon" size="14px" class="q-mr-xs" />{{ typeLabel }}</div>
      </ThreeScene>
      <div v-else-if="node.place" class="place-line"><q-icon name="place" size="15px" /> {{ L(node.place) }}</div>

      <transition name="node" mode="out-in">
        <div :key="game.chapter + ':' + game.node" class="node-card">
          <!-- STORY -->
          <template v-if="node.type === 'story'">
            <StoryText :text="node.text" />
            <div v-if="choices.length" class="choices">
              <button v-for="(c, i) in choices" :key="i" type="button" class="choice" @click="pick(c)">
                <span class="choice-n">{{ i + 1 }}</span>
                <span class="choice-t">{{ fmtx(L(c.text)) }}</span>
                <span v-if="c.effects" class="choice-fx">
                  <q-icon v-for="(v, k) in c.effects" :key="k" :name="STAT_META[k]?.icon" size="14px" :class="v > 0 ? 'fx-up' : 'fx-down'" />
                </span>
              </button>
            </div>
            <div v-else class="row justify-end q-mt-lg">
              <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('play.next')" no-caps @click="advance(node)" />
            </div>
          </template>

          <!-- THEORY -->
          <template v-else-if="node.type === 'theory'">
            <h2 class="lesson-title">{{ fmtx(L(node.title)) }}</h2>
            <div class="lesson" v-html="fmtx(L(node.body))" />
            <div class="row justify-end q-mt-lg">
              <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('play.next')" no-caps @click="advance(node)" />
            </div>
          </template>

          <!-- QUIZ -->
          <template v-else-if="node.type === 'quiz'">
            <h2 class="lesson-title"><q-icon name="quiz" color="secondary" /> {{ L(node.title) }}</h2>
            <QuizBlock :quiz-key="node.key" :questions="node.questions" @done="advance(node)" />
          </template>

          <!-- TASK -->
          <template v-else-if="node.type === 'task'">
            <h2 class="lesson-title"><q-icon name="edit_note" color="accent" /> {{ fmtx(L(node.title)) }}</h2>
            <TaskBlock :node="node" :task-key="node.key" />
            <div class="row justify-end q-mt-lg">
              <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('play.next')" no-caps @click="advance(node)" />
            </div>
          </template>

          <!-- LAB -->
          <template v-else-if="node.type === 'lab'">
            <h2 class="lesson-title"><q-icon name="science" color="info" /> {{ L(node.title) }}</h2>
            <p class="lab-intro">{{ L(node.intro) }}</p>
            <LabHost :lab="node.lab" :preset="node.preset" />
            <div class="row justify-end q-mt-lg">
              <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('play.next')" no-caps @click="advance(node)" />
            </div>
          </template>

          <!-- CHAPTER END -->
          <template v-else-if="node.type === 'end'">
            <div class="text-center q-mb-md">
              <q-icon name="workspace_premium" size="56px" :style="{ color: chapter.color }" class="animated bounceIn" />
              <h2 class="lesson-title text-center">{{ t('play.chapterDone') }}</h2>
              <div class="text-muted">{{ L(chapter.title) }}</div>
            </div>
            <div class="callout key">
              <div class="callout-t">{{ t('play.keyIdea') }}</div>
              <ul class="pretty"><li v-for="(s, i) in L(node.summary)" :key="i">{{ s }}</li></ul>
            </div>
            <div class="stats-grid q-my-md">
              <StatPill v-for="(m, k) in STAT_META" :key="k" :stat="k" />
            </div>
            <p class="teaser"><q-icon name="auto_awesome" color="secondary" /> {{ L(node.teaser) }}</p>
            <div class="row justify-between q-mt-md q-gutter-sm">
              <q-btn flat rounded color="primary" icon="map" :label="t('play.toMap')" to="/map" no-caps />
              <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('play.nextChapter')" no-caps @click="advance(node)" />
            </div>
          </template>

          <!-- ENDING -->
          <template v-else-if="node.type === 'ending'">
            <div class="ending-head" :class="'tier-' + node.tier">
              <q-icon :name="node.tier === 'gold' ? 'emoji_events' : node.tier === 'silver' ? 'military_tech' : 'flag'" size="64px" class="animated bounceIn" />
              <div class="text-overline">{{ t('play.ending') }}</div>
              <h2 class="lesson-title text-center">{{ L(node.title) }}</h2>
            </div>
            <StoryText :text="node.text" />
            <q-separator class="q-my-md" />
            <div class="epilogue">
              <p v-for="(e, i) in epilogue" :key="i" v-html="fmtx(L(e))" />
            </div>
            <div class="certificate q-mt-lg">
              <div class="cert-kicker">{{ t('play.certificate') }} · {{ t('app.title') }}</div>
              <div class="cert-name">{{ game.name }}</div>
              <div class="cert-sub">{{ locale === 'en' ? 'has completed the course' : 'завърши курса' }} „{{ locale === 'en' ? 'Game Theory' : 'Теория на игрите' }}“</div>
              <div class="cert-grid">
                <div><b>{{ game.quizTotals.pct }}%</b><span>{{ t('profile.quizzes') }}</span></div>
                <div><b>{{ game.tasksSolved }}</b><span>{{ t('profile.tasks') }}</span></div>
                <div><b>{{ game.achievements.length }}</b><span>{{ t('profile.achievements') }}</span></div>
              </div>
              <div class="cert-game"><q-icon name="sports_esports" /> {{ fmtx('{game}') }}</div>
              <div class="cert-endings">
                <span v-for="tier in ['gold', 'silver', 'bronze']" :key="tier" class="end-dot" :class="[tier, { on: game.endings.includes(tier) }]">
                  <q-icon :name="game.endings.includes(tier) ? endingIcon[tier] : 'lock'" size="16px" />
                </span>
                <span class="text-caption text-muted q-ml-xs">{{ t('play.endingsFound', { n: game.endings.length }) }}</span>
              </div>
              <q-btn class="q-mt-md" unelevated rounded no-caps color="secondary" icon="download" :label="t('play.downloadCert')" :loading="certBusy" @click="saveCert" />
            </div>
            <div class="row justify-center q-gutter-sm q-mt-lg">
              <q-btn flat rounded color="primary" icon="person" :label="t('nav.profile')" to="/profile" no-caps />
              <q-btn unelevated rounded color="primary" icon="replay" :label="t('play.restart')" no-caps @click="restart" />
            </div>
          </template>
        </div>
      </transition>

      <!-- Story illustration at the bottom -->
      <InkScene v-if="visual && visual.kind === 'ink'" :key="'ink' + visual.scene" :scene="visual.scene" :height="sceneHeight" class="q-mt-md scene-card ink-bottom" />
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import ThreeScene from 'components/ThreeScene.vue'
import InkScene from 'components/InkScene.vue'
import { conceptScenes } from 'src/three/sceneList'
import { scenes as inkScenes, sceneAlias } from 'src/illustrations/scenes'
import StoryText from 'components/StoryText.vue'
import QuizBlock from 'components/QuizBlock.vue'
import TaskBlock from 'components/TaskBlock.vue'
import StatPill from 'components/StatPill.vue'
import LabHost from 'components/labs/LabHost.vue'
import { useGameStore, STAT_META } from 'stores/game'
import { L as Lx, fmt, chapterById } from 'src/content'
import { downloadCertificate } from 'src/utils/certificate'

const { t, locale } = useI18n()
const $q = useQuasar()
const router = useRouter()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const fmtx = s => fmt(s, game, locale.value)

const chapter = computed(() => game.currentChapter)
const resumeChapter = computed(() => (game.resume ? chapterById(game.resume.chapter) : null))
const endingIcon = { gold: 'emoji_events', silver: 'military_tech', bronze: 'flag' }
const certBusy = ref(false)
async function saveCert () {
  certBusy.value = true
  try {
    await downloadCertificate({
      lang: locale.value, name: game.name, game: fmt('{game}', game, locale.value), score: game.finalScore,
      quizPct: game.quizTotals.pct, tasks: game.tasksSolved, achievements: game.achievements.length, endings: game.endings.length
    })
  } finally { certBusy.value = false }
}
const node = computed(() => game.currentNode)
const sceneHeight = computed(() => ($q.screen.lt.sm ? '220px' : $q.screen.lt.md ? '300px' : '360px'))
const visual = computed(() => {
  const n = node.value, ch = chapter.value
  if (!n || n.type === 'lab') return null
  if (n.type === 'theory') {
    const sc = n.scene || ch.scene
    if (conceptScenes.includes(sc)) return { kind: '3d', scene: sc, data: n.sceneData || null }
    return { kind: 'ink', scene: ch.ink }
  }
  const sc = n.scene
  const ink = sc && inkScenes[sc] ? sc : (sc && sceneAlias[sc]) || ch.ink || 'campus'
  return { kind: 'ink', scene: ink }
})
const choices = computed(() => (node.value?.choices || []).filter(c => !c.req || c.req(game)))
const epilogue = computed(() => (node.value?.epilogue || []).filter(e => e.if(game)))

const typeMeta = {
  story: ['auto_stories', 'play.story'], theory: ['school', 'play.theory'], quiz: ['quiz', 'play.quiz'],
  task: ['edit_note', 'play.task'], lab: ['science', 'play.lab'], end: ['flag', 'play.chapterDone'], ending: ['emoji_events', 'play.ending']
}
const typeIcon = computed(() => typeMeta[node.value?.type]?.[0] || 'auto_stories')
const typeLabel = computed(() => t(typeMeta[node.value?.type]?.[1] || 'play.story'))

watch(() => game.chapter + game.node, () => window.scrollTo({ top: 0, behavior: 'smooth' }))

// Guard against double activation: a click on a node that is already leaving (or a second click
// in the same frame) must not apply effects twice or advance from the *new* node.
function pick (c) {
  if (!node.value?.choices?.includes(c)) return
  game.choose(c)
}
function advance (from) {
  if (from !== node.value || !from.next) return
  game.goto(from.next)
}

function restart () {
  $q.dialog({ message: t('home.confirmNew'), cancel: { flat: true, label: t('common.cancel') }, ok: { label: t('common.yes'), color: 'primary', unelevated: true } })
    .onOk(() => { game.resetAll(); router.push('/') })
}

function onKey (e) {
  if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
  if (e.target.closest('input, textarea, button, a, [role="button"], .q-btn')) return
  if (node.value?.type === 'story') {
    const n = Number(e.key)
    if (n >= 1 && n <= choices.value.length) pick(choices.value[n - 1])
    else if (e.key === 'Enter' && !choices.value.length) advance(node.value)
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>
