<script setup>
import { computed, nextTick } from 'vue'
import { ORIGINS_LOADOUT } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import StickyMapHeader from '@/components/layout/StickyMapHeader.vue'
import OriginsRouteTab from './OriginsRouteTab.vue'
import OriginsSetupTab from './OriginsSetupTab.vue'
import OriginsStavesTab from './OriginsStavesTab.vue'
import OriginsEasterEggTab from './OriginsEasterEggTab.vue'
import OriginsMapGuidesTab from './OriginsMapGuidesTab.vue'

const { state } = useMapProgress('origins')

const activeTab = computed(() => state.extra.activeTab || 'tab-ruta')

function setActiveTab(tabId) {
  state.extra.activeTab = tabId
}

async function handleJump({ tab, el, staff, guide, mapCategory, mapLevel }) {
  if (tab) state.extra.activeTab = tab
  if (staff) {
    state.extra.activeStaff = staff
    state.extra.puzzles.excavationColor = staff
  }
  if (mapCategory) state.extra.mapCategory = mapCategory
  if (mapLevel) state.extra.mapLevel = mapLevel
  if (guide) {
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
      map-id="origins"
      :active-tab="activeTab"
      :loadout="ORIGINS_LOADOUT"
      @select-tab="setActiveTab"
    />

    <main class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-5 py-6">
      <OriginsRouteTab v-if="activeTab === 'tab-ruta'" @jump="handleJump" />
      <OriginsSetupTab v-else-if="activeTab === 'tab-setup'" />
      <OriginsStavesTab v-else-if="activeTab === 'tab-bastones'" />
      <OriginsEasterEggTab v-else-if="activeTab === 'tab-ee'" @jump="handleJump" />
      <OriginsMapGuidesTab v-else-if="activeTab === 'tab-mapa'" />
    </main>

    <footer class="max-w-7xl w-full mx-auto px-4 py-6 text-center text-xs text-neutral-500 border-t border-white/10 mt-8">
      Origins — Terminal Táctica (Sitio de Excavación 64, 1918) • Aether Tactical Hub • Guardado automático local.
    </footer>
  </div>
</template>
