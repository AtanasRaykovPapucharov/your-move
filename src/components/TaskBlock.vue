<template>
  <div class="task">
    <div class="task-prompt" v-html="fmtx(L(node.prompt))" />
    <div v-if="node.options" class="quiz-opts q-mt-md">
      <button v-for="(o, i) in L(node.options)" :key="i" type="button" class="quiz-opt"
              :class="{ sel: choice === i, ok: status === 'solved' && i === node.answer.option, bad: status === 'wrong' && choice === i }"
              :disabled="status === 'solved'" @click="choice = i; status = null">
        <span class="qo-letter">{{ (locale === 'en' ? 'ABCDEF' : 'АБВГДЕ')[i] }}</span><span class="qo-text">{{ o }}</span>
      </button>
    </div>
    <div v-else class="row items-start q-gutter-sm q-mt-md">
      <q-input v-model="text" outlined dense rounded :label="t('task.answer')" class="col" :disable="status === 'solved'"
               inputmode="decimal" @keyup.enter="check" />
      <q-btn unelevated rounded color="primary" :label="t('task.check')" no-caps :disable="status === 'solved' || !text" @click="check" />
    </div>
    <div v-if="node.options" class="row justify-end q-mt-sm">
      <q-btn unelevated rounded color="primary" :label="t('task.check')" no-caps :disable="status === 'solved' || choice === null" @click="check" />
    </div>

    <transition name="fade">
      <q-banner v-if="status" rounded dense class="q-mt-md" :class="status === 'solved' ? 'banner-ok' : 'banner-bad'">
        <template #avatar><q-icon :name="status === 'solved' ? 'celebration' : 'psychology_alt'" /></template>
        {{ status === 'solved' ? t('task.solved') : t('task.wrong') }}
      </q-banner>
    </transition>

    <div class="q-mt-md">
      <q-expansion-item dense icon="lightbulb" :label="t('task.hint')" header-class="text-warning" class="task-exp">
        <div class="q-pa-sm text-body2" v-html="fmtx(L(node.hint))" />
      </q-expansion-item>
      <q-expansion-item dense icon="visibility" :label="t('task.showSolution')" header-class="text-primary" class="task-exp" @show="reveal">
        <div class="q-pa-sm text-body2" v-html="fmtx(L(node.solution))" />
      </q-expansion-item>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { L as Lx, fmt } from 'src/content'
import { parseNum } from 'src/utils/gt'
import { useGameStore } from 'stores/game'
import { hubTask } from 'src/hub'

const props = defineProps({ node: Object, taskKey: String })
const { t, locale } = useI18n()
const game = useGameStore()
const L = o => Lx(o, locale.value)
const fmtx = s => fmt(s, game, locale.value)

const text = ref('')
const choice = ref(null)
const status = ref(game.tasks[props.taskKey] === 'solved' ? 'solved' : null)

function check () {
  const a = props.node.answer
  let ok = false
  if (a.option !== undefined) ok = choice.value === a.option
  else if (a.num !== undefined) { const v = parseNum(text.value); ok = isFinite(v) && Math.abs(v - a.num) <= (a.tol ?? 1e-6) }
  status.value = ok ? 'solved' : 'wrong'
  hubTask(props.taskKey, ok)
  if (ok) game.recordTask(props.taskKey, 'solved')
}
function reveal () { if (!game.tasks[props.taskKey]) game.recordTask(props.taskKey, 'shown') }
</script>
