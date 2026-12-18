<template>
  <div class="story-text">
    <template v-for="(p, i) in parts" :key="i">
      <div v-if="p.who" class="bubble" :class="{ me: p.who === 'you' }" :style="{ '--who': p.color }">
        <q-avatar size="38px" class="bubble-av" :style="{ background: p.color }" text-color="white">
          <q-icon :name="p.icon" size="20px" />
        </q-avatar>
        <div class="bubble-body">
          <div class="bubble-name">{{ p.name }}</div>
          <div class="bubble-text" v-html="p.html" />
        </div>
      </div>
      <p v-else class="narr" v-html="p.html" />
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { characters } from 'src/content/characters'
import { L, fmt } from 'src/content'
import { useGameStore } from 'stores/game'

const props = defineProps({ text: { type: [Object, Array], required: true } })
const { locale } = useI18n()
const game = useGameStore()

const parts = computed(() => {
  const arr = L(props.text, locale.value) || []
  return arr.map(raw => {
    const s = fmt(raw, game, locale.value)
    const m = s.match(/^@(\w+)\|([\s\S]*)$/)
    if (!m) return { html: s }
    const ch = characters[m[1]] || characters.you
    return { who: m[1], name: fmt(L(ch.name, locale.value), game, locale.value), color: ch.color, icon: ch.icon, html: m[2] }
  })
})
</script>
