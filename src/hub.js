// Game Book Hub: адресът на хъба, дали книгата е отворена през него и краищата.
import { gbh } from './gbh.js'

export const HUB_URL = 'https://gamebookhub.com'
/** къде води бутонът ← (блокът в хъба) */
export const HUB_BACK = `${HUB_URL}/#books`

/** отворена като път на хъба (gamebookhub.com/yourmove/) */
export const inHub = typeof location !== 'undefined' && /(^|\.)gamebookhub\.com$/.test(location.hostname)

/** открит край → в профила в хъба („N от M края“). Без връзка с хъба се пази и се праща по-късно. */
export function reportEnding(id) {
  if (id) gbh.ending(String(id)).catch(() => {})
}

/** краищата, открити преди връзката с хъба (или на друго устройство) – от запазената игра в localStorage */
export function reportSavedEndings(key = 'gtq-save-v1', field = 'achievements') {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null')
    const ids = Array.isArray(saved?.[field]) ? saved[field] : []
    const known = new Set(gbh.localEndings())
    for (const id of ids) if (!known.has(id)) reportEnding(id)
  } catch {
    /* няма запис или е повреден */
  }
}

// ---- допълнителни отчети към профила в хъба (всички са безопасни без връзка) ----

/** решен въпрос/задача – „вярно/грешно“ за отчета */
export function hubTask (ref, correct) {
  try { gbh.task(ref, correct) } catch { /* без връзка */ }
}

/** стигната глава */
export function hubChapter (ref) {
  try { gbh.chapter(ref) } catch { /* без връзка */ }
}

/** „докъде си стигнал“ – етикет на двата езика и процент */
export function hubStatus (label, labelEn, percent) {
  try { gbh.status({ label, label_en: labelEn, percent }) } catch { /* без връзка */ }
}

/** книгата е завършена с резултат 0–100 (сертификат в хъба за абонатите) */
export function hubComplete (score) {
  try { return gbh.complete(Math.max(0, Math.min(100, Math.round(score)))).catch(() => null) } catch { return Promise.resolve(null) }
}
