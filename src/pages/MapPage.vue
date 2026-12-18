<template>
  <q-page class="page-pad">
    <div class="page-head">
      <h1 class="page-title">{{ t('map.title') }}</h1>
      <div class="text-muted">{{ game.overall }}% · {{ game.completed.length }}/{{ chapters.length }}</div>
    </div>
    <div class="map-path">
      <div v-for="(ch, i) in chapters" :key="ch.id" class="map-node" :class="state(ch)" :style="{ '--chc': ch.color }">
        <div class="map-rail"><div class="map-dot"><q-icon :name="state(ch) === 'locked' ? 'lock' : state(ch) === 'done' ? 'check' : ch.icon" size="20px" /></div></div>
        <div class="map-card">
          <div class="row items-center no-wrap">
            <div class="col">
              <div class="map-kicker">{{ t('home.chapter') }} {{ ch.num }} · {{ L(ch.topic) }}</div>
              <div class="map-title">{{ L(ch.title) }}</div>
            </div>
            <q-chip dense square :icon="stateIcon(ch)" class="map-chip">{{ stateLabel(ch) }}</q-chip>
          </div>
          <div class="map-topics">
            <span v-for="(tp, k) in L(ch.topics)" :key="k" class="topic">{{ tp }}</span>
          </div>
          <q-linear-progress :value="game.chapterProgress(ch.id)" rounded size="5px" class="q-mt-sm" :style="{ color: ch.color }" />
          <div class="row justify-end q-mt-sm">
            <q-btn v-if="state(ch) !== 'locked'" unelevated rounded dense no-caps class="q-px-md" :style="{ background: ch.color, color: '#fff' }"
                   :icon="state(ch) === 'done' ? 'replay' : 'play_arrow'" :label="state(ch) === 'done' ? t('map.replay') : t('map.play')" @click="open(ch)" />
          </div>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useGameStore } from 'stores/game'
import { chapters, L as Lx } from 'src/content'
const { t, locale } = useI18n()
const router = useRouter()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const state = ch => (game.completed.includes(ch.id) ? 'done' : !game.started ? (ch.num === 1 ? 'open' : 'locked') : game.chapter === ch.id ? 'current' : game.isUnlocked(ch.id) ? 'open' : 'locked')
const stateLabel = ch => ({ done: t('map.done'), current: t('map.inProgress'), open: t('map.play'), locked: t('map.locked') })[state(ch)]
const stateIcon = ch => ({ done: 'check_circle', current: 'radio_button_checked', open: 'lock_open', locked: 'lock' })[state(ch)]
function open (ch) {
  if (!game.started) { router.push('/'); return }
  if (game.chapter !== ch.id) game.jumpToChapter(ch.id)
  router.push('/play')
}
</script>
