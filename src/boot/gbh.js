// Връзка с Game Book Hub (gamebookhub.com/yourmove/): прогресът в облака и краищата в профила.
// Първо в boot списъка – сваля прогреса от облака, преди store-овете да го прочетат от localStorage.
// Без мрежа или отворена направо (не от хъба) – книгата работи само локално, както досега.
import { defineBoot } from '#q-app/wrappers'
import { gbh } from '../gbh.js'
import { reportSavedEndings } from '../hub.js'

const GBH_API = 'https://cnuswftyjhnbghkxkqup.supabase.co/functions/v1/gbh-api'

export default defineBoot(async ({ router }) => {
  // токените от хъба не трябва да остават в адреса
  router?.isReady().then(() => {
    const q = { ...router.currentRoute.value.query }
    if ('gbh_api' in q || 'gbh_token' in q) {
      delete q.gbh_api
      delete q.gbh_token
      router.replace({ query: q })
    }
  })

  try {
    await gbh.init({ book: 'your-move', apiUrl: GBH_API })
    // всичко с „gtq-“ отпред е прогресът; gtq-settings (език, тема…) е за устройството
    await gbh.syncStorage({ prefix: 'gtq-', exclude: ['gtq-settings'] })
    reportSavedEndings()
  } catch (e) {
    console.warn('[gbh]', e)
  }
})
