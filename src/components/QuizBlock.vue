<template>
  <div class="quiz">
    <template v-if="!done">
      <div class="row items-center justify-between q-mb-sm">
        <div class="text-caption text-muted">{{ t('quiz.question', { n: idx + 1, total: qs.length }) }}</div>
        <div class="quiz-dots">
          <span v-for="(r, i) in answers" :key="i" class="qd" :class="r === null ? (i === idx ? 'cur' : '') : r ? 'ok' : 'bad'" />
        </div>
      </div>
      <q-linear-progress :value="idx / qs.length" rounded size="6px" color="secondary" class="q-mb-md" />
      <div class="quiz-q" v-html="fmtx(L(q.q))" />
      <div class="quiz-opts">
        <button v-for="(o, i) in L(q.o)" :key="i" type="button" class="quiz-opt"
                :class="{ sel: picked === i, ok: checked && i === q.a, bad: checked && picked === i && i !== q.a }"
                :disabled="checked" @click="picked = i">
          <span class="qo-letter">{{ 'ABCDEF'[i] }}</span>
          <span class="qo-text" v-html="fmtx(o)" />
          <q-icon v-if="checked && i === q.a" name="check_circle" color="positive" size="22px" />
          <q-icon v-else-if="checked && picked === i" name="cancel" color="negative" size="22px" />
        </button>
      </div>
      <transition name="fade">
        <div v-if="checked" class="quiz-explain" :class="picked === q.a ? 'ok' : 'bad'">
          <b>{{ picked === q.a ? t('quiz.correct') : t('quiz.wrong') }}</b> <span v-html="fmtx(L(q.e))" />
        </div>
      </transition>
      <div class="row justify-end q-mt-md">
        <q-btn v-if="!checked" unelevated rounded color="primary" :label="t('quiz.check')" :disable="picked === null" no-caps @click="check" />
        <q-btn v-else unelevated rounded color="primary" :label="idx + 1 < qs.length ? t('quiz.next') : t('quiz.finish')" icon-right="arrow_forward" no-caps @click="next" />
      </div>
    </template>
    <div v-else class="quiz-done text-center">
      <q-circular-progress show-value :value="Math.round(100 * score / qs.length)" size="110px" :thickness="0.14"
                           :color="score === qs.length ? 'positive' : score >= qs.length / 2 ? 'primary' : 'warning'" track-color="grey-3" class="q-mb-sm">
        <span class="text-h6">{{ score }}/{{ qs.length }}</span>
      </q-circular-progress>
      <div class="text-subtitle1 q-mb-md">{{ t('quiz.result', { score, total: qs.length }) }}</div>
      <div class="row justify-center q-gutter-sm">
        <q-btn flat rounded color="primary" icon="replay" :label="t('quiz.retry')" no-caps @click="reset" />
        <q-btn unelevated rounded color="primary" icon-right="arrow_forward" :label="t('play.continue')" no-caps @click="$emit('done', score)" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { L as Lx, fmt } from 'src/content'
import { useGameStore } from 'stores/game'

const props = defineProps({ quizKey: String, questions: Array })
const emit = defineEmits(['done'])
const { t, locale } = useI18n()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const fmtx = s => fmt(s, game, locale.value)

const qs = computed(() => props.questions)
const idx = ref(0), picked = ref(null), checked = ref(false), done = ref(false)
const answers = ref(props.questions.map(() => null))
const q = computed(() => qs.value[idx.value])
const score = computed(() => answers.value.filter(Boolean).length)

function check () { checked.value = true; answers.value[idx.value] = picked.value === q.value.a }
function next () {
  if (idx.value + 1 < qs.value.length) { idx.value++; picked.value = null; checked.value = false }
  else { done.value = true; game.recordQuiz(props.quizKey, score.value, qs.value.length) }
}
function reset () { idx.value = 0; picked.value = null; checked.value = false; done.value = false; answers.value = qs.value.map(() => null) }
defineExpose({ reset })
</script>
