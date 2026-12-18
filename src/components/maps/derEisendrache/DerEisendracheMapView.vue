<script setup>
import { ref, computed, nextTick } from 'vue'
import { Info, X } from 'lucide-vue-next'
import { DE_TIPS_GUIDE } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import StickyMapHeader from '@/components/layout/StickyMapHeader.vue'
import DeRouteStepsTab from './DeRouteStepsTab.vue'
import DeStormBowTab from './DeStormBowTab.vue'
import DeQuickToolsTab from './DeQuickToolsTab.vue'
import DeBossTipsTab from './DeBossTipsTab.vue'
import DeMapGuidesTab from './DeMapGuidesTab.vue'

const { state } = useMapProgress('der-eisendrache')

const showTipsModal = ref(false)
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
      @select-tab="setActiveTab"
    >
      <template #extra-actions>
        <button
          type="button"
          title="Ver Guía Rápida de Chicles y Tips"
          class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[#ff6a00]/15 hover:bg-[#ff6a00]/25 text-[#ffb347] border border-[#ff6a00]/45 transition active:scale-95"
          @click="showTipsModal = true"
        >
          <Info class="w-3.5 h-3.5 text-[#ff8c1a]" />
          <span class="hidden sm:inline">Chicles y Tips</span>
        </button>
      </template>
    </StickyMapHeader>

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

    <!-- Modal rápido de Chicles y Supervivencia accesible desde cualquier pestaña -->
    <Teleport to="body">
      <div
        v-if="showTipsModal"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        @click.self="showTipsModal = false"
      >
        <div class="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl tactical-panel-accent p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-white/10">
            <div class="flex items-center gap-2.5">
              <span class="w-8 h-8 rounded-lg bg-[#ff6a00]/15 border border-[#ff6a00]/45 text-[#ffb347] flex items-center justify-center font-bold">
                ★
              </span>
              <h2 class="text-base sm:text-lg font-display font-bold uppercase text-white">
                Guía Rápida: Chicles y Supervivencia
              </h2>
            </div>
            <button
              type="button"
              class="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition"
              @click="showTipsModal = false"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <div class="space-y-3.5 text-sm text-neutral-300">
            <div class="rounded-xl bg-obsidian/90 border border-white/10 p-3.5">
              <h3 class="font-display font-bold uppercase text-[#ffb347] mb-2">Mejores Chicles Clásicos (Gratis)</h3>
              <ul class="space-y-1.5 text-xs sm:text-sm list-disc list-inside text-neutral-300">
                <li v-for="item in DE_TIPS_GUIDE.classicGums" :key="item.name">
                  <strong class="text-white">{{ item.name }}:</strong> {{ item.desc }}
                </li>
              </ul>
            </div>

            <div class="rounded-xl bg-obsidian/90 border border-white/10 p-3.5">
              <h3 class="font-display font-bold uppercase text-[#ff8c1a] mb-2">Mejores Chicles Mega (Opcionales)</h3>
              <ul class="space-y-1.5 text-xs sm:text-sm list-disc list-inside text-neutral-300">
                <li v-for="item in DE_TIPS_GUIDE.megaGums" :key="item.name">
                  <strong class="text-white">{{ item.name }}:</strong> {{ item.desc }}
                </li>
              </ul>
            </div>

            <div class="rounded-xl bg-obsidian/90 border border-white/10 p-3.5">
              <h3 class="font-display font-bold uppercase text-emerald-400 mb-2">Consejos Clave para Solo</h3>
              <ul class="space-y-1.5 text-xs sm:text-sm list-disc list-inside text-neutral-300">
                <li v-for="item in DE_TIPS_GUIDE.soloTips" :key="item.name">
                  <strong class="text-white">{{ item.name }}:</strong> {{ item.desc }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
