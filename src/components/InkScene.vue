<template>
  <div ref="root" class="ink-scene" :class="{ framed, paused: !visible }" :style="{ height }">
    <svg class="ink-svg" :viewBox="art.vb || '0 0 800 420'" preserveAspectRatio="xMidYMid meet" role="img" :aria-label="scene">
      <defs>
        <filter v-if="wobble" :id="fid" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
      </defs>
      <g :filter="wobble ? `url(#${fid})` : null" v-html="art.svg" />
    </svg>
    <slot />
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { scenes, sceneAlias } from 'src/illustrations/scenes'
import { fmt } from 'src/content'
import { useGameStore } from 'stores/game'

const props = defineProps({
  scene: { type: String, default: 'campus' },
  height: { type: String, default: 'auto' },
  framed: { type: Boolean, default: true },
  data: { type: Object, default: null }
})
const { locale } = useI18n()
const game = useGameStore()
const fid = 'ink' + Math.random().toString(36).slice(2, 8)
const $q = useQuasar()
// The hand-drawn wobble filter is re-rasterised on every animation frame: keep it for larger screens only
const wobble = computed(() => $q.screen.gt.xs)
// Pause CSS animations while the illustration is off-screen
const root = ref(null)
const visible = ref(true)
let io = null
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  io = new IntersectionObserver(([e]) => { visible.value = e.isIntersecting })
  io.observe(root.value)
})
onBeforeUnmount(() => io?.disconnect())

const labels = {
  bg: { sofia: 'СОФИЙСКИ УНИВЕРСИТЕТ', everything: 'Всичко е игра', party: 'КУПОН · 8 ет.', blockKeys: 'БЛОК 8', todo: 'ПРЕДСТОИ', doing: 'РАБОТИ СЕ', done: 'ГОТОВО' },
  en: { sofia: 'SOFIA UNIVERSITY', everything: 'Everything is a game', party: 'PARTY · 8th fl.', blockKeys: 'BLOCK 8', todo: 'TO DO', doing: 'DOING', done: 'DONE' }
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const art = computed(() => {
  const key = scenes[props.scene] ? props.scene : sceneAlias[props.scene] || 'campus'
  const r = scenes[key](labels[locale.value] || labels.bg)
  const title = esc(fmt('{game}', game, locale.value))
  return { ...r, svg: r.svg.replaceAll('{game}', title) }
})
</script>
