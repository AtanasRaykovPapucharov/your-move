import { defineStore, acceptHMRUpdate } from 'pinia'
import { Dark, Quasar } from 'quasar'
import { i18n } from 'boot/i18n'
import qBg from 'quasar/lang/bg.js'
import qEn from 'quasar/lang/en-US.js'

const KEY = 'gtq-settings'

function load () {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
}

export const useSettingsStore = defineStore('settings', {
  state: () => {
    const s = load()
    const prefersDark = typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
    return {
      lang: s.lang === 'en' ? 'en' : 'bg',
      dark: typeof s.dark === 'boolean' ? s.dark : !!prefersDark,
      textSize: s.textSize || 'md',
      motion: s.motion !== false
    }
  },
  actions: {
    apply () {
      Dark.set(this.dark) // only two modes: true / false — never 'auto'
      i18n.global.locale.value = this.lang
      document.documentElement.setAttribute('lang', this.lang)
      const t = i18n.global.t
      document.title = `${t('app.title')} · ${t('app.subtitle')}`
      document.querySelector('meta[name="description"]')?.setAttribute('content', t('app.tagline'))
      document.documentElement.dataset.textSize = this.textSize
      document.documentElement.classList.toggle('no-motion', !this.motion)
      Quasar.lang.set(this.lang === 'en' ? qEn : qBg)
    },
    save () {
      localStorage.setItem(KEY, JSON.stringify({ lang: this.lang, dark: this.dark, textSize: this.textSize, motion: this.motion }))
      this.apply()
    },
    toggleDark () { this.dark = !this.dark; this.save() },
    setLang (l) { this.lang = l; this.save() },
    toggleLang () { this.setLang(this.lang === 'bg' ? 'en' : 'bg') },
    setTextSize (s) { this.textSize = s; this.save() },
    setMotion (m) { this.motion = m; this.save() }
  }
})

if (import.meta.hot) import.meta.hot.accept(acceptHMRUpdate(useSettingsStore, import.meta.hot))
