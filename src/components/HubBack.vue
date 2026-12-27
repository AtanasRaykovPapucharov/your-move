<!--
  Game Book Hub: бутон ← обратно към хъба. Вижда се само когато е отворено през gamebookhub.com.
  float – плаващ горе вляво (за страници без горна лента); float right – плаващ горе вдясно.
-->
<template>
  <a v-if="inHub" :href="HUB_BACK" class="hub-back" :class="{ 'hub-back--float': float, 'hub-back--right': float && right }" aria-label="Game Book Hub" title="Game Book Hub">
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" fill="currentColor" />
    </svg>
  </a>
</template>

<script setup>
import { HUB_BACK, inHub } from '../hub.js'

defineProps({ float: { type: Boolean, default: false }, right: { type: Boolean, default: false } })
</script>

<style scoped>
.hub-back {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: inherit;
  text-decoration: none;
  opacity: 0.85;
  transition: background 0.2s, opacity 0.2s;
}
.hub-back:hover,
.hub-back:focus-visible {
  background: rgba(127, 127, 127, 0.18);
  opacity: 1;
}
.hub-back--float {
  position: fixed;
  z-index: 3000;
  left: calc(10px + env(safe-area-inset-left));
  top: calc(10px + env(safe-area-inset-top));
  color: #fff;
  background: rgba(0, 0, 0, 0.38);
  backdrop-filter: blur(6px);
}
.hub-back--right {
  left: auto;
  right: calc(10px + env(safe-area-inset-right));
}
</style>
