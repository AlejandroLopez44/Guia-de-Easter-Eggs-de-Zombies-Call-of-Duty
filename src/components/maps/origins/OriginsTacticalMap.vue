<script setup>
import { ORIGINS_MAP_CONFIG } from '@/data/maps/origins/originsMapConfig'
import { useMapProgress } from '@/composables/useMapProgress'
import TacticalMapViewer from '@/components/maps/shared/TacticalMapViewer.vue'

const { state, toggleCheck } = useMapProgress('origins')
</script>

<template>
  <TacticalMapViewer
    :config="ORIGINS_MAP_CONFIG"
    :active-category-prop="state.extra.mapCategory || 'shield'"
    :active-level-prop="state.extra.mapLevel || 'surface'"
    :checked-ids="state.checks"
    @update:category="val => (state.extra.mapCategory = val)"
    @update:level="val => (state.extra.mapLevel = val)"
    @toggle-check="toggleCheck"
  />
</template>
