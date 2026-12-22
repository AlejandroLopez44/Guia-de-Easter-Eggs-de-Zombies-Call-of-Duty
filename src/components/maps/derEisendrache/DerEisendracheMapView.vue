<script setup>
import { computed, nextTick } from 'vue'
import { DE_LOADOUT } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import StickyMapHeader from '@/components/layout/StickyMapHeader.vue'
import DeRouteStepsTab from './DeRouteStepsTab.vue'
import DeStormBowTab from './DeStormBowTab.vue'
import DeQuickToolsTab from './DeQuickToolsTab.vue'
import DeBossTipsTab from './DeBossTipsTab.vue'
import DeMapGuidesTab from './DeMapGuidesTab.vue'

const { state } = useMapProgress('der-eisendrache')

const activeTab = computed(() => state.extra.activeTab || 'tab-ruta')

function setActiveTab(tabId) {
  state.extra.activeTab = tabId
}

async function handleJump({ tab, el, mapCategory, mapLevel, guide }) {
  if (tab) state.extra.activeTab = tab
  if (mapCategory) state.extra.mapCategory = mapCategory
  if (mapLevel) state.extra.mapLevel = mapLevel
  if (guide) {
    if (!state.extra.openGuides) state.extra.openGuides = {}
    state.extra.openGuides[guide] = true
  }

  await nextTick()
  setTimeout(() => {
    if (el) {
      const target = document.getElementById(el)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        target.classList.add('deep-link-highlight')
        setTimeout(() => target.classList.remove('deep-link-highlight'), 2400)
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, 50)
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <StickyMapHeader
      map-id="der-eisendrache"
      :active-tab="activeTab"
      :loadout="DE_LOADOUT"
      @select-tab="setActiveTab"
    />

    <main class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-6">
      <DeRouteStepsTab v-if="activeTab === 'tab-ruta'" @jump="handleJump" />
      <DeStormBowTab v-else-if="activeTab === 'tab-arco'" @jump="handleJump" />
      <DeQuickToolsTab v-else-if="activeTab === 'tab-herramientas'" />
      <DeBossTipsTab v-else-if="activeTab === 'tab-jefe'" />
      <DeMapGuidesTab v-else-if="activeTab === 'tab-mapa'" />
    </main>

    <footer class="max-w-7xl w-full mx-auto px-4 py-6 text-center text-xs text-neutral-500 border-t border-white/10 mt-8">
      Der Eisendrache — Terminal Táctica (Castillo Griffin, 1945) • Aether Tactical Hub • Guardado automático local.
    </footer>
  </div>
</template>
