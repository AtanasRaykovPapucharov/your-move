<template>
  <component :is="comp" :preset="preset" />
</template>

<script setup>
import { computed } from 'vue'
import NashLab from './NashLab.vue'
import MixedLab from './MixedLab.vue'
import TreeLab from './TreeLab.vue'
import TournamentLab from './TournamentLab.vue'
import BalanceLab from './BalanceLab.vue'
import AuctionLab from './AuctionLab.vue'

const props = defineProps({ lab: { type: String, required: true }, preset: { type: String, default: undefined } })
const map = { nash: NashLab, mixed: MixedLab, tree: TreeLab, tournament: TournamentLab, balance: BalanceLab, auction: AuctionLab }
const comp = computed(() => map[props.lab] || NashLab)
</script>
