<script setup>
import { computed } from 'vue'
import { Check, RotateCcw } from 'lucide-vue-next'
import { DE_WISP_LOCATIONS } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'

defineProps({
  expanded: {
    type: Boolean,
    default: false
  }
})

const { state } = useMapProgress('der-eisendrache')

const wispCount = computed(() =>
  Object.values(state.extra.wisps || {}).filter(Boolean).length
)

function isWispChecked(id) {
  return !!state.extra.wisps?.[id]
}

function toggleWisp(id) {
  state.extra.wisps[id] = !state.extra.wisps[id]
}

function resetWisps() {
  state.extra.wisps = {}
}
</script>

<template>
  <div id="tool-wisps" class="rounded-2xl tactical-panel p-4 sm:p-5 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between gap-2 mb-3">
        <div>
          <div class="text-[10px] font-mono uppercase tracking-widest text-sky-400">8 UBICACIONES POSIBLES</div>
          <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">Wisps / Orbes Azules</h3>
        </div>
        <span
          class="text-xs font-mono font-bold px-2.5 py-1 rounded-full border"
          :class="wispCount >= 4
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : 'bg-sky-500/15 text-sky-300 border-sky-500/35'"
        >
          {{ wispCount }} / 4
        </span>
      </div>

      <div
        class="space-y-1.5 pr-1"
        :class="expanded ? 'grid grid-cols-1 md:grid-cols-2 gap-2 space-y-0' : 'max-h-64 overflow-y-auto'"
      >
        <button
          v-for="w in DE_WISP_LOCATIONS"
          :key="w.id"
          type="button"
          class="w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
          :class="isWispChecked(w.id)
            ? 'border-emerald-500/35 bg-emerald-500/10'
            : 'border-slate-800 bg-obsidian/75 hover:bg-slate-900'"
          @click="toggleWisp(w.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isWispChecked(w.id)
              ? 'bg-emerald-500 border-emerald-400 text-obsidian'
              : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isWispChecked(w.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <span
            class="text-xs leading-snug"
            :class="isWispChecked(w.id) ? 'step-done-text' : 'text-slate-100'"
          >
            {{ w.label }}
          </span>
        </button>
      </div>
    </div>

    <div class="pt-3 mt-3 border-t border-slate-800/80">
      <button
        type="button"
        class="w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/35 transition active:scale-95"
        @click="resetWisps"
      >
        <RotateCcw class="w-3.5 h-3.5" />
        <span>Reiniciar Wisps (para Viaje #2)</span>
      </button>
    </div>
  </div>
</template>
