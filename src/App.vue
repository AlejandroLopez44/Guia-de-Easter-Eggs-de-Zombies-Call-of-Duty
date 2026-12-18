<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { getMapById } from '@/data/mapsRegistry'

const route = useRoute()

const currentTheme = computed(() => {
  if (route.name === 'map-detail' && route.params.id) {
    const mapMeta = getMapById(String(route.params.id))
    if (mapMeta?.theme) return mapMeta.theme
  }
  return 'hub'
})
</script>

<template>
  <div :data-theme="currentTheme" class="aether-shell text-slate-200 selection:bg-accent/30 selection:text-white">
    <RouterView />
  </div>
</template>
