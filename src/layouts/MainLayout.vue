<template>
  <q-layout view="hHh LpR fFf">
    <q-header class="app-header" bordered>
      <q-toolbar class="q-px-sm">
        <HubBack />
        <q-btn flat round dense icon="menu" class="gt-sm" :aria-label="t('nav.menu')" @click="drawer = !drawer" />
        <router-link to="/" class="brand">
          <svg class="brand-logo" viewBox="0 0 64 64" aria-hidden="true">
            <defs><linearGradient id="dieGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d5afe" /><stop offset="1" stop-color="#ff4081" /></linearGradient></defs>
            <g class="die">
              <rect x="6" y="6" width="52" height="52" rx="14" fill="url(#dieGrad)" />
              <g fill="#fff"><circle cx="20" cy="20" r="5" /><circle cx="44" cy="20" r="5" /><circle cx="32" cy="32" r="5" /><circle cx="20" cy="44" r="5" /><circle cx="44" cy="44" r="5" /></g>
            </g>
          </svg>
          <span class="brand-text">{{ t('app.title') }}</span>
        </router-link>
        <q-space />
        <div v-if="game.started" class="header-stats gt-xs">
          <StatPill v-for="k in headerStats" :key="k" :stat="k" compact />
        </div>
        <div class="lang-switch q-ml-sm" role="radiogroup" :aria-label="t('lang.toggle')">
          <button v-for="l in ['bg', 'en']" :key="l" type="button" role="radio" :aria-checked="settings.lang === l"
                  :class="{ on: settings.lang === l }" :title="t('lang.' + l)" @click="settings.setLang(l)">{{ l === 'bg' ? 'БГ' : 'EN' }}</button>
        </div>
        <q-btn flat round dense :icon="settings.dark ? 'light_mode' : 'dark_mode'" :aria-label="t('theme.toggle')" @click="settings.toggleDark()">
          <q-tooltip>{{ settings.dark ? t('theme.light') : t('theme.dark') }}</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above :breakpoint="1023" :width="236" class="app-drawer" bordered>
      <q-list padding class="nav-list">
        <q-item v-for="n in nav" :key="n.to" :to="n.to" :exact="n.to === '/'" clickable v-ripple active-class="nav-active" class="nav-item">
          <q-item-section avatar><q-icon :name="n.icon" /></q-item-section>
          <q-item-section>{{ t(n.label) }}</q-item-section>
        </q-item>
      </q-list>
      <div v-if="game.started" class="drawer-stats q-px-md q-pb-md">
        <div class="text-overline text-muted">{{ game.name }}</div>
        <StatPill v-for="(m, k) in STAT_META" :key="k" :stat="k" class="q-mb-xs" />
      </div>
    </q-drawer>

    <q-page-container>
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </q-page-container>

    <q-footer class="app-footer lt-md" bordered>
      <q-tabs dense no-caps switch-indicator active-color="primary" indicator-color="primary" class="footer-tabs">
        <q-route-tab v-for="n in nav" :key="n.to" :to="n.to" :exact="n.to === '/'" :icon="n.icon" :label="t(n.label)" />
      </q-tabs>
    </q-footer>
  </q-layout>
</template>

<script setup>
import HubBack from '../components/HubBack.vue'
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import StatPill from 'components/StatPill.vue'
import { useSettingsStore } from 'stores/settings'
import { useGameStore, STAT_META } from 'stores/game'
import { achievements } from 'src/content/achievements'

const { t, locale } = useI18n()
const $q = useQuasar()
const settings = useSettingsStore()
const game = useGameStore()
const drawer = ref(false)
const headerStats = ['knowledge', 'project', 'social', 'love', 'band', 'energy']

const nav = [
  { to: '/', icon: 'home', label: 'nav.home' },
  { to: '/play', icon: 'auto_stories', label: 'nav.play' },
  { to: '/map', icon: 'map', label: 'nav.map' },
  { to: '/notebook', icon: 'menu_book', label: 'nav.notebook' },
  { to: '/lab', icon: 'science', label: 'nav.lab' },
  { to: '/profile', icon: 'person', label: 'nav.profile' }
]

watch(() => game.toasts.length, n => {
  if (!n) return
  const list = game.toasts.splice(0)
  const changes = {}
  list.filter(x => x.changes).forEach(x => x.changes.forEach(c => { changes[c.stat] = (changes[c.stat] || 0) + c.delta }))
  const entries = Object.entries(changes).filter(([, d]) => d)
  if (entries.length) {
    const msg = entries.map(([k, d]) => `${d > 0 ? '+' : ''}${d} ${t('stats.' + k)}`).join(' · ')
    $q.notify({ message: msg, position: $q.screen.lt.md ? 'top' : 'bottom-right', timeout: 1800, classes: 'stat-toast', icon: 'trending_up' })
  }
  list.filter(x => x.achievement).forEach(x => {
    const a = achievements[x.achievement]
    $q.notify({ message: a.name[locale.value], caption: a.desc[locale.value], icon: a.icon, color: 'amber-8', textColor: 'black', position: 'top', timeout: 3200, classes: 'ach-toast' })
  })
})
</script>
