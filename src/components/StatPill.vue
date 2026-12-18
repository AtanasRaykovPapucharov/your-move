<template>
  <div class="stat-pill" :class="{ compact }">
    <q-icon :name="meta.icon" :color="meta.color" size="18px" />
    <div class="sp-body">
      <div v-if="!compact" class="sp-label">{{ t('stats.' + stat) }}</div>
      <div class="sp-bar"><div class="sp-fill" :class="'bg-' + meta.color" :style="{ width: value + '%' }" /></div>
    </div>
    <div class="sp-val">{{ value }}</div>
    <q-tooltip v-if="compact">{{ t('stats.' + stat) }}: {{ value }}</q-tooltip>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useGameStore, STAT_META } from 'stores/game'
const props = defineProps({ stat: String, compact: Boolean })
const { t } = useI18n()
const game = useGameStore()
const meta = computed(() => STAT_META[props.stat])
const value = computed(() => game.stats[props.stat])
</script>
