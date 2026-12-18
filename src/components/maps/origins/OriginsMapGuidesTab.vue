<script setup>
import { ChevronDown, BookOpen } from 'lucide-vue-next'
import { ORIGINS_GUIDES } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import OriginsTacticalMap from './OriginsTacticalMap.vue'

const { state } = useMapProgress('origins')

function toggleGuide(id) {
  state.extra.openGuides[id] = !state.extra.openGuides[id]
}
</script>

<template>
  <div class="space-y-6">
    <!-- Plano Topográfico 2D Interactivo de Origins -->
    <OriginsTacticalMap />

    <!-- Guías Rápidas Colapsables -->
    <section class="space-y-3">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-sm sm:text-base font-display font-bold uppercase tracking-wide text-white flex items-center gap-2">
          <BookOpen class="w-4 h-4 text-bo3-hover" />
          <span>Guías de Supervivencia Rápida — Origins</span>
        </h2>
        <span class="text-xs font-mono text-neutral-400">Solo / Dúo / Escuadra</span>
      </div>

      <div
        v-for="guide in ORIGINS_GUIDES"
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
            :class="state.extra.openGuides[guide.id] ? 'rotate-180' : ''"
          />
        </button>

        <div
          v-if="state.extra.openGuides[guide.id]"
          class="px-4 sm:px-5 pb-4 pt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-white/10"
        >
          {{ guide.body }}
        </div>
      </div>
    </section>
  </div>
</template>
