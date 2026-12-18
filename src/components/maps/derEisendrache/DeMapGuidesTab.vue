<script setup>
import { computed } from 'vue'
import { ChevronDown, BookOpen } from 'lucide-vue-next'
import { DE_SURVIVAL_GUIDES } from '@/data/maps/derEisendrache/deData'
import { DE_MAP_CONFIG } from '@/data/maps/derEisendrache/deMapConfig'
import { useMapProgress } from '@/composables/useMapProgress'
import TacticalMapViewer from '@/components/maps/shared/TacticalMapViewer.vue'

const { state, toggleCheck } = useMapProgress('der-eisendrache')

// Mapa unificado de checks (pasos normales + wisps prefijados 'wisp:w1'..'wisp:w8')
const combinedCheckedMap = computed(() => {
  const merged = { ...state.checks }
  const wisps = state.extra.wisps || {}
  Object.keys(wisps).forEach(wKey => {
    if (wisps[wKey]) {
      merged[`wisp:${wKey}`] = true
    }
  })
  return merged
})

function handleMapToggleCheck(checkKey) {
  if (checkKey.startsWith('wisp:')) {
    const wId = checkKey.slice(5)
    state.extra.wisps[wId] = !state.extra.wisps[wId]
    return
  }
  toggleCheck(checkKey)
}

function toggleGuide(guideId) {
  if (!state.extra.openGuides) {
    state.extra.openGuides = {}
  }
  state.extra.openGuides[guideId] = !state.extra.openGuides[guideId]
}
</script>

<template>
  <div class="space-y-6">
    <!-- Visor Topográfico 2D de Der Eisendrache -->
    <TacticalMapViewer
      :config="DE_MAP_CONFIG"
      :active-category-prop="state.extra.mapCategory || 'shield'"
      :active-level-prop="state.extra.mapLevel || 'all-zones'"
      :checked-ids="combinedCheckedMap"
      @update:category="val => (state.extra.mapCategory = val)"
      @update:level="val => (state.extra.mapLevel = val)"
      @toggle-check="handleMapToggleCheck"
    />

    <!-- Guías Tácticas Colapsables de Der Eisendrache -->
    <section class="space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-sm sm:text-base font-display font-bold uppercase tracking-wide text-white flex items-center gap-2">
          <BookOpen class="w-4 h-4 text-bo3-hover" />
          <span>Guías de Estrategia y Supervivencia — Der Eisendrache</span>
        </h2>
        <span class="text-xs font-mono text-neutral-400">Solo / Dúo / Escuadra</span>
      </div>

      <div
        v-for="guide in DE_SURVIVAL_GUIDES"
        :id="guide.anchor"
        :key="guide.id"
        class="rounded-2xl tactical-panel overflow-hidden transition"
      >
        <button
          type="button"
          class="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition"
          @click="toggleGuide(guide.id)"
        >
          <span class="text-sm font-bold text-white">{{ guide.title }}</span>
          <ChevronDown
            class="w-4 h-4 text-bo3-hover shrink-0 transition-transform duration-200"
            :class="state.extra.openGuides?.[guide.id] ? 'rotate-180' : ''"
          />
        </button>

        <div
          v-if="state.extra.openGuides?.[guide.id]"
          class="px-4 sm:px-5 pb-4 pt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-white/10"
        >
          {{ guide.body }}
        </div>
      </div>
    </section>
  </div>
</template>
