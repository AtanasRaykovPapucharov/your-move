<template>
  <q-page class="home">
    <section class="hero">
      <ThreeScene scene="hero" :height="$q.screen.lt.sm ? '250px' : '480px'" :rounded="false" :hint="false" :interactive="false" class="hero-scene" />
      <div class="hero-overlay">
        <div class="hero-inner">
          <div class="hero-kicker">
            <q-icon name="school" size="16px" /> {{ locale === 'en' ? 'Sofia University · Faculty of Maths & CS' : 'Софийски университет · ФМИ' }}
          </div>
          <h1 class="hero-title">{{ t('app.title') }}</h1>
          <div class="hero-sub">{{ t('app.subtitle') }}</div>
          <p class="hero-tag">{{ t('app.tagline') }}</p>
          <div class="hero-cta">
            <q-btn v-if="game.started" unelevated rounded size="lg" color="primary" icon="play_arrow" :label="t('home.continue')" to="/play" no-caps />
            <q-btn v-if="game.started" outline rounded size="lg" color="primary" icon="restart_alt" :label="t('home.newGame')" no-caps class="btn-glass" @click="askNew" />
            <q-btn v-else unelevated rounded size="lg" color="primary" icon="auto_stories" :label="t('home.start')" no-caps @click="askName" />
          </div>
          <div v-if="game.started" class="hero-save">
            {{ t('home.chapter') }} {{ game.currentChapter?.num }} · {{ L(game.currentChapter?.title) }} · {{ game.overall }}%
          </div>
        </div>
      </div>
    </section>

    <section class="page-pad">
      <div class="features">
        <div v-for="f in features" :key="f.k" class="feature">
          <div class="feature-ic" :style="{ background: f.c }"><q-icon :name="f.i" size="24px" color="white" /></div>
          <div class="feature-t">{{ t('home.' + f.k + 't') }}</div>
          <div class="feature-d">{{ t('home.' + f.k + 'd') }}</div>
        </div>
      </div>

      <h2 class="section-title">{{ locale === 'en' ? 'The cast' : 'Героите' }}</h2>
      <div class="cast">
        <div v-for="c in cast" :key="c.k" class="cast-card">
          <q-avatar size="52px" :style="{ background: characters[c.k].color }" text-color="white"><q-icon :name="characters[c.k].icon" /></q-avatar>
          <div>
            <div class="cast-name">{{ L(characters[c.k].name) }}</div>
            <div class="cast-d">{{ L(c.d) }}</div>
          </div>
        </div>
      </div>

      <h2 class="section-title">{{ t('home.curriculum') }}</h2>
      <div class="curriculum">
        <div v-for="ch in chapters" :key="ch.id" class="cur-item" :style="{ '--chc': ch.color }">
          <div class="cur-num">{{ ch.num }}</div>
          <div class="cur-body">
            <div class="cur-title">{{ L(ch.title) }}</div>
            <div class="cur-topic">{{ L(ch.topic) }}</div>
          </div>
          <q-icon :name="ch.icon" class="cur-ic" />
        </div>
      </div>
    </section>

    <q-dialog v-model="nameDialog">
      <q-card class="name-card">
        <q-card-section>
          <div class="text-h6">{{ t('home.namePrompt') }}</div>
          <div class="text-caption text-muted">{{ t('home.nameHint') }}</div>
        </q-card-section>
        <q-card-section class="q-pt-none">
          <q-input v-model="name" autofocus outlined rounded :placeholder="t('home.namePlaceholder')" maxlength="24" @keyup.enter="start" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat rounded :label="t('common.cancel')" v-close-popup no-caps />
          <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('home.start')" no-caps @click="start" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import { useRouter } from 'vue-router'
import ThreeScene from 'components/ThreeScene.vue'
import { useGameStore } from 'stores/game'
import { chapters, L as Lx } from 'src/content'
import { characters } from 'src/content/characters'

const { t, locale } = useI18n()
const $q = useQuasar()
const router = useRouter()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const nameDialog = ref(false)
const name = ref('')

const features = [
  { k: 'f1', i: 'favorite', c: 'linear-gradient(135deg,#ff4081,#f50057)' },
  { k: 'f2', i: 'school', c: 'linear-gradient(135deg,#536dfe,#3d5afe)' },
  { k: 'f3', i: 'view_in_ar', c: 'linear-gradient(135deg,#26c6da,#00897b)' },
  { k: 'f4', i: 'sports_esports', c: 'linear-gradient(135deg,#ffb300,#fb8c00)' }
]
const cast = [
  { k: 'kalo', d: { bg: 'Състезателен програмист от Варна. Говори за автомати за кафе като за икономически системи.', en: 'Competitive programmer from Varna. Talks about coffee machines like economic systems.' } },
  { k: 'viki', d: { bg: 'Художничка от Пловдив. Рисува пикселни човечета и не прощава закъснели комити.', en: 'Artist from Plovdiv. Draws pixel people and never forgives late commits.' } },
  { k: 'mira', d: { bg: 'Математичка и вокалистка на „Нулева сума“. Смята, че Pink Floyd е философия.', en: 'Maths student and singer of “Zero Sum”. Thinks Pink Floyd is philosophy.' } },
  { k: 'neshev', d: { bg: 'Преподава Теория на игрите. Чашата му казва „Nash happens“.', en: 'Teaches Game Theory. His mug says “Nash happens”.' } }
]

function askName () { name.value = ''; nameDialog.value = true }
function askNew () {
  $q.dialog({ message: t('home.confirmNew'), cancel: { flat: true, label: t('common.cancel'), noCaps: true }, ok: { label: t('common.yes'), color: 'primary', unelevated: true, noCaps: true } })
    .onOk(askName)
}
function start () {
  game.newGame(name.value || t('home.namePlaceholder'))
  nameDialog.value = false
  router.push('/play')
}
</script>
