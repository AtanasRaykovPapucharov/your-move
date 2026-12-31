<template>
  <q-page class="page-pad">
    <div class="page-head">
      <h1 class="page-title">{{ t('notebook.title') }}</h1>
    </div>
    <q-tabs v-model="tab" dense no-caps align="left" active-color="primary" indicator-color="primary" class="q-mb-md">
      <q-tab name="lessons" icon="school" :label="t('notebook.lessons')" />
      <q-tab name="practice" icon="fitness_center" :label="t('notebook.practice')" />
      <q-tab name="glossary" icon="translate" :label="t('notebook.glossary')" />
    </q-tabs>

    <div v-if="tab === 'lessons'">
      <div v-if="!unlocked.length" class="empty-state">
        <q-icon name="menu_book" size="56px" color="primary" />
        <div class="q-mt-sm">{{ t('notebook.empty') }}</div>
      </div>
      <q-list v-else class="notebook-list">
        <q-expansion-item v-for="l in unlocked" :key="l.chapter.id + l.id" group="nb" expand-separator class="nb-item"
                          :header-style="{ borderLeft: '4px solid ' + l.chapter.color }">
          <template #header>
            <q-item-section avatar><q-avatar size="36px" :style="{ background: l.chapter.color }" text-color="white">{{ l.chapter.num }}</q-avatar></q-item-section>
            <q-item-section>
              <q-item-label class="text-weight-medium">{{ fmtx(L(l.node.title)) }}</q-item-label>
              <q-item-label caption>{{ L(l.chapter.title) }}</q-item-label>
            </q-item-section>
          </template>
          <div class="q-pa-md lesson" v-html="fmtx(L(l.node.body))" />
        </q-expansion-item>
      </q-list>
      <div v-if="locked > 0" class="text-caption text-muted q-mt-md"><q-icon name="lock" /> {{ locked }} {{ locale === 'en' ? 'more lessons ahead' : 'урока предстоят' }}</div>
    </div>

    <div v-else-if="tab === 'practice'">
      <div v-if="pool.length < 3" class="empty-state">
        <q-icon name="fitness_center" size="56px" color="primary" />
        <div class="q-mt-sm">{{ t('notebook.practiceEmpty') }}</div>
      </div>
      <template v-else>
        <div class="row items-center q-mb-md q-gutter-sm">
          <div class="text-body2 text-muted col">{{ t('notebook.practiceHint', { n: pool.length }) }}</div>
          <q-btn unelevated rounded no-caps color="primary" icon="shuffle" :label="t('notebook.newSet')" @click="newSet" />
        </div>
        <div class="node-card">
          <QuizBlock :key="setKey" :quiz-key="'practice-' + setKey" :questions="practiceSet" :record="false" @done="newSet" />
        </div>
      </template>
    </div>

    <div v-else>
      <div class="row items-center q-mb-md q-gutter-md">
        <q-input v-model="search" outlined dense rounded clearable :placeholder="t('notebook.search')" class="q-mb-md" style="max-width: 420px">
        <template #prepend><q-icon name="search" /></template>
        </q-input>
        <q-toggle v-model="cards" icon="style" :label="t('notebook.flashcards')" color="primary" />
      </div>
      <div class="glossary">
        <component :is="cards ? 'button' : 'div'" v-for="g in terms" :key="g.t.bg" class="gloss" :type="cards ? 'button' : undefined"
                   :class="{ card: cards, flipped: cards && flipped.has(g.t.bg) }" :aria-pressed="cards ? flipped.has(g.t.bg) : undefined"
                   @click="cards && flip(g.t.bg)">
          <div class="gloss-t">{{ L(g.t) }} <span class="gloss-alt">{{ locale === 'en' ? g.t.bg : g.t.en }}</span></div>
          <div class="gloss-d">{{ L(g.d) }}</div>
          <q-icon v-if="cards" :name="flipped.has(g.t.bg) ? 'visibility_off' : 'touch_app'" class="gloss-flip" size="18px" />
        </component>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import QuizBlock from 'components/QuizBlock.vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'
import { allLessons, glossary, chapters, L as Lx, fmt } from 'src/content'
const { t, locale } = useI18n()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const fmtx = s => fmt(s, game, locale.value)
const tab = ref('lessons')
const search = ref('')
const all = allLessons()
const unlocked = computed(() => all.filter(l => game.visited[`${l.chapter.id}:${l.id}`]))
const locked = computed(() => all.length - unlocked.value.length)

// ---- practice: mixed questions from every quiz of the chapters already reached
const pool = computed(() => chapters.flatMap(ch => Object.entries(ch.nodes)
  .filter(([id, n]) => n.type === 'quiz' && (game.visited[`${ch.id}:${id}`] || game.completed.includes(ch.id)))
  .flatMap(([, n]) => n.questions)))
const setKey = ref(1)
const practiceSet = computed(() => {
  void setKey.value
  const arr = [...pool.value]
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]] }
  return arr.slice(0, Math.min(8, arr.length))
})
const newSet = () => { setKey.value++ }

// ---- glossary flashcards
const cards = ref(false)
const flipped = reactive(new Set())
const flip = k => (flipped.has(k) ? flipped.delete(k) : flipped.add(k))
const terms = computed(() => {
  const q = (search.value || '').toLowerCase()
  return glossary.filter(g => !q || [g.t.bg, g.t.en, g.d.bg, g.d.en].some(s => s.toLowerCase().includes(q)))
})
</script>
