<template>
  <q-page class="page-pad">
    <div class="gallery">
      <div v-for="s in names" :key="s">
        <div class="text-caption text-muted">{{ s }}</div>
        <InkScene :scene="s" />
      </div>
    </div>
  </q-page>
</template>
<script setup>
import InkScene from 'components/InkScene.vue'
import { scenes } from 'src/illustrations/scenes'
const names = Object.keys(scenes)
</script>
<style scoped>
.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: 14px; }
</style>
