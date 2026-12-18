<template>
  <q-page class="page-pad">
    <div class="page-head">
      <h1 class="page-title">{{ t('lab.title') }}</h1>
      <div class="text-muted">{{ locale === 'en' ? 'Every tool from the course, unlocked for free play.' : 'Всички инструменти от курса — за свободна игра.' }}</div>
    </div>
    <div class="lab-tabs">
      <button v-for="l in labs" :key="l.id" type="button" class="lab-tab" :class="{ on: current === l.id }" @click="go(l.id)">
        <q-icon :name="l.icon" size="22px" />
        <span>{{ t('lab.' + l.id) }}</span>
        <q-icon v-if="game.labs[l.id]" name="check_circle" size="14px" color="positive" class="lab-done" />
      </button>
    </div>
    <div class="node-card q-mt-md">
      <LabHost :key="current" :lab="current" />
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import LabHost from 'components/labs/LabHost.vue'
import { useGameStore } from 'stores/game'
const { t, locale } = useI18n()
const route = useRoute()
const router = useRouter()
const game = useGameStore()
const labs = [
  { id: 'nash', icon: 'grid_view' }, { id: 'mixed', icon: 'casino' }, { id: 'tree', icon: 'account_tree' },
  { id: 'tournament', icon: 'emoji_events' }, { id: 'balance', icon: 'balance' }, { id: 'auction', icon: 'gavel' }
]
const current = computed(() => (labs.some(l => l.id === route.params.id) ? route.params.id : 'nash'))
const go = id => router.replace('/lab/' + id)
</script>
