import { defineBoot } from '#q-app/wrappers'
import { createI18n } from 'vue-i18n'
import messages from 'src/i18n'

const saved = (() => {
  try { return JSON.parse(localStorage.getItem('gtq-settings') || '{}').lang } catch { return null }
})()

export const i18n = createI18n({
  locale: saved === 'en' ? 'en' : 'bg',
  fallbackLocale: 'bg',
  globalInjection: true,
  legacy: false,
  messages
})

export default defineBoot(({ app }) => {
  app.use(i18n)
})
