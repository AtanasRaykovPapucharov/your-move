<template>
  <div class="three-scene" :class="{ 'is-loading': loading, 'is-failed': failed, rounded }" :style="{ height }">
    <div ref="host" class="three-host" />
    <transition name="fade">
      <div v-if="loading" class="three-loader">
        <q-spinner-cube size="34px" color="primary" />
      </div>
    </transition>
    <div v-if="failed" class="three-fallback">
      <q-icon name="view_in_ar" size="48px" />
    </div>
    <div v-if="hint && !failed" class="three-hint">
      <q-icon name="360" size="14px" class="q-mr-xs" />{{ $t('play.drag') }}
    </div>
    <slot />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, toRaw } from 'vue'
import { useSettingsStore } from 'stores/settings'

const props = defineProps({
  scene: { type: String, default: 'hero' },
  data: { type: Object, default: null },
  height: { type: String, default: '300px' },
  hint: { type: Boolean, default: true },
  rounded: { type: Boolean, default: true },
  interactive: { type: Boolean, default: true }
})

const settings = useSettingsStore()
const host = ref(null)
const loading = ref(true)
const failed = ref(false)
let engine = null
let token = 0

function webglOk () {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

async function mount () {
  const my = ++token
  engine?.dispose()
  engine = null
  if (!host.value) return
  if (!webglOk()) { failed.value = true; loading.value = false; return }
  loading.value = true
  try {
    const { createEngine } = await import('src/three/engine.js')
    if (my !== token || !host.value) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    engine = createEngine(host.value, {
      scene: props.scene,
      dark: settings.dark,
      data: props.data ? JSON.parse(JSON.stringify(toRaw(props.data))) : null,
      motion: settings.motion && !reduce,
      interactive: props.interactive
    })
    failed.value = false
  } catch (e) {
    console.warn('3D scene failed', e)
    failed.value = true
  } finally {
    if (my === token) loading.value = false
  }
}

onMounted(mount)
onBeforeUnmount(() => { token++; engine?.dispose(); engine = null })
watch(() => [props.scene, settings.dark, settings.motion], mount)
watch(() => props.data, d => { if (engine && d) engine.setData(JSON.parse(JSON.stringify(toRaw(d)))) }, { deep: true })
</script>

<style lang="scss" scoped>
.three-scene {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--scene-bg);
  &.rounded { border-radius: 20px; }
}
.three-host { position: absolute; inset: 0; }
.three-loader, .three-fallback {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  color: var(--muted);
}
.three-hint {
  position: absolute; right: 12px; bottom: 10px;
  font-size: 11px; letter-spacing: .02em; padding: 3px 9px; border-radius: 99px;
  background: var(--chip-bg); color: var(--muted); backdrop-filter: blur(6px);
  pointer-events: none; display: flex; align-items: center;
}
.fade-enter-active, .fade-leave-active { transition: opacity .4s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
