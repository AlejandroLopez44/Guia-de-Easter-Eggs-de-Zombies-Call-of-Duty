<script setup>
import { Check, MapPin } from '@lucide/vue'

const props = defineProps({
  selectedMarker: {
    type: Object,
    default: null
  },
  visibleMarkers: {
    type: Array,
    default: () => []
  },
  currentLevelLabel: {
    type: String,
    default: ''
  },
  checkedIds: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['select-marker', 'toggle-check'])

function isMarkerChecked(marker) {
  if (!marker?.checkKey) return false
  return !!props.checkedIds[marker.checkKey]
}
</script>

<template>
  <div class="space-y-3">
    <!-- Detalle del Pin Seleccionado -->
    <div
      v-if="selectedMarker"
      class="rounded-2xl bg-obsidian/95 border border-bo3/55 p-4 space-y-2.5 shadow-lg"
    >
      <div class="flex items-center justify-between gap-2">
        <span
          class="px-2.5 py-0.5 rounded text-[11px] font-mono font-extrabold border"
          :style="{
            backgroundColor: `${selectedMarker.color}20`,
            borderColor: `${selectedMarker.color}66`,
            color: selectedMarker.color
          }"
        >
          {{ selectedMarker.groupLabel || selectedMarker.short }}
        </span>
        <span class="text-[11px] font-mono text-neutral-400">
          {{ selectedMarker.zone }}
        </span>
      </div>

      <h3 class="text-sm sm:text-base font-display font-bold text-white leading-snug">
        {{ selectedMarker.title }}
      </h3>

      <p class="text-xs text-neutral-300 leading-relaxed">
        {{ selectedMarker.desc }}
      </p>

      <!-- Acción de sincronización con tracker (ej. Wisps, Paneles, Generadores) -->
      <button
        v-if="selectedMarker.checkKey"
        type="button"
        class="w-full mt-1 py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition active:scale-95"
        :class="isMarkerChecked(selectedMarker)
          ? 'bg-emerald-500/20 border-emerald-400/55 text-emerald-300'
          : 'bg-bo3/15 hover:bg-bo3/25 border-bo3/50 text-bo3-light'"
        @click="emit('toggle-check', selectedMarker.checkKey)"
      >
        <Check class="w-3.5 h-3.5" />
        <span>{{ isMarkerChecked(selectedMarker) ? 'Completado / Marcado en Tracker' : 'Marcar como Completado' }}</span>
      </button>
    </div>

    <div
      v-else
      class="rounded-2xl bg-obsidian/80 border border-dashed border-white/15 p-3.5 text-xs text-neutral-400 leading-relaxed"
    >
      Ningún pin seleccionado. Haz clic sobre cualquier marcador del plano o de la lista inferior para inspeccionar su ubicación exacta.
    </div>

    <!-- Índice rápido de puntos visibles en esta capa -->
    <div class="rounded-2xl bg-obsidian/80 border border-white/10 p-3.5 space-y-2">
      <div class="flex items-center justify-between text-xs">
        <span class="font-display font-bold uppercase text-neutral-200 flex items-center gap-1.5">
          <MapPin class="w-3.5 h-3.5 text-bo3-hover" />
          <span>Puntos en Vista ({{ visibleMarkers.length }})</span>
        </span>
        <span class="text-[11px] font-mono text-neutral-400">{{ currentLevelLabel }}</span>
      </div>

      <div class="max-h-60 overflow-y-auto space-y-1.5 pr-1">
        <button
          v-for="m in visibleMarkers"
          :key="`list-${m.id}`"
          type="button"
          class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-left transition"
          :class="selectedMarker?.id === m.id
            ? 'bg-bo3/15 border-bo3/55 text-white'
            : 'bg-bunker/70 border-white/5 text-neutral-300 hover:bg-bunkerHover'"
          @click="emit('select-marker', m)"
        >
          <div class="flex items-center gap-2 min-w-0">
            <span
              class="w-6 h-5 rounded text-[10px] font-mono font-extrabold flex items-center justify-center shrink-0 border"
              :style="{
                backgroundColor: `${m.color}1f`,
                borderColor: `${m.color}55`,
                color: m.color
              }"
            >
              {{ isMarkerChecked(m) ? '✓' : m.short }}
            </span>
            <span class="text-xs font-medium truncate" :class="isMarkerChecked(m) ? 'line-through text-neutral-500' : ''">
              {{ m.title }}
            </span>
          </div>
          <span class="text-[10px] font-mono text-neutral-400 shrink-0">{{ m.zone }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
