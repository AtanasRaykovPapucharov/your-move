<template>
  <q-page class="page-pad">
    <div class="page-head">
      <h1 class="page-title">{{ t('notebook.title') }}</h1>
    </div>
    <q-tabs v-model="tab" dense no-caps align="left" active-color="primary" indicator-color="primary" class="q-mb-md">
      <q-tab name="lessons" icon="school" :label="t('notebook.lessons')" />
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

    <div v-else>
      <q-input v-model="search" outlined dense rounded clearable :placeholder="t('notebook.search')" class="q-mb-md" style="max-width: 420px">
        <template #prepend><q-icon name="search" /></template>
      </q-input>
      <div class="glossary">
        <div v-for="(g, i) in terms" :key="i" class="gloss">
          <div class="gloss-t">{{ L(g.t) }} <span class="gloss-alt">{{ locale === 'en' ? g.t.bg : g.t.en }}</span></div>
          <div class="gloss-d">{{ L(g.d) }}</div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore } from 'stores/game'
import { allLessons, glossary, L as Lx, fmt } from 'src/content'
const { t, locale } = useI18n()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const fmtx = s => fmt(s, game, locale.value)
const tab = ref('lessons')
const search = ref('')
const all = allLessons()
const unlocked = computed(() => all.filter(l => game.visited[`${l.chapter.id}:${l.id}`]))
const locked = computed(() => all.length - unlocked.value.length)
const terms = computed(() => {
  const q = (search.value || '').toLowerCase()
  return glossary.filter(g => !q || [g.t.bg, g.t.en, g.d.bg, g.d.en].some(s => s.toLowerCase().includes(q)))
})
</script>
