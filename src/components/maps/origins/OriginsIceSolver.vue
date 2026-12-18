<script setup>
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'
import { ICE_TABLE, ICE_TOMBS } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import DotSymbolSvg from '@/components/ui/DotSymbolSvg.vue'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const { state, isChecked, toggleCheck } = useMapProgress('origins')

const selectedEntry = computed(() =>
  ICE_TABLE.find(i => i.dec === state.extra.puzzles.iceSelected) || ICE_TABLE[0]
)

function selectSymbol(dec) {
  state.extra.puzzles.iceSelected = dec
}

function addHit() {
  state.extra.puzzles.iceHits = Math.min(6, (state.extra.puzzles.iceHits || 0) + 1)
}

function resetHits() {
  state.extra.puzzles.iceHits = 0
}
</script>

<template>
  <div class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-5" style="border-color: rgba(56, 189, 248, 0.4)">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-base sm:text-lg font-display font-bold uppercase text-[#38bdf8]">
          ❄️ Solucionador de Hielo (Base 3 → Base 4)
        </h3>
        <p class="text-xs text-slate-300 mt-0.5">
          Toca el símbolo que ves en la <strong>PARED</strong> y te iluminamos la <strong>BALDOSA</strong> exacta del TECHO.
          Regla: <span class="font-mono text-[#38bdf8] font-bold">○=0, ●=1, :=2, ⋮=3</span>
        </p>
      </div>
      <PlayerAssignBadge map-id="origins" assign-key="staff_ice" />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <!-- Cuadrícula 12 Símbolos de Pared -->
      <div class="lg:col-span-7 grid grid-cols-3 sm:grid-cols-4 gap-2.5">
        <button
          v-for="item in ICE_TABLE"
          :key="item.dec"
          type="button"
          class="p-2.5 rounded-xl border flex flex-col items-center justify-center transition active:scale-95"
          :class="item.dec === selectedEntry.dec
            ? 'bg-[#38bdf8]/20 border-[#38bdf8] ring-2 ring-[#38bdf8]/40'
            : 'bg-obsidian/80 border-slate-800 hover:border-[#38bdf8]/50'"
          @click="selectSymbol(item.dec)"
        >
          <DotSymbolSvg :tokens="item.wall" color="#38bdf8" :size="42" />
          <span class="text-[10px] font-mono font-bold text-slate-400 mt-1">Pared #{{ item.dec }}</span>
        </button>
      </div>

      <!-- Panel de Resultado Grande -->
      <div class="lg:col-span-5 rounded-2xl bg-obsidian/95 border border-[#38bdf8]/50 p-4 text-center space-y-4">
        <div class="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
          Conversión Instantánea (Valor {{ selectedEntry.dec }})
        </div>
        <div class="grid grid-cols-2 gap-3 items-center">
          <div class="p-3 rounded-xl bg-slate-950/90 border border-slate-800">
            <div class="text-[11px] font-mono font-semibold text-slate-400 mb-2">VES EN PARED</div>
            <DotSymbolSvg :tokens="selectedEntry.wall" color="#94a3b8" :size="62" />
          </div>
          <div class="p-3 rounded-xl bg-[#38bdf8]/15 border-2 border-[#38bdf8] shadow-lg shadow-[#38bdf8]/20">
            <div class="text-[11px] font-mono font-extrabold text-[#38bdf8] mb-2">DISPARA AL TECHO</div>
            <DotSymbolSvg :tokens="selectedEntry.ceil" color="#38bdf8" :size="62" />
          </div>
        </div>

        <div class="flex items-center justify-between pt-2 border-t border-slate-800">
          <span class="text-xs font-semibold text-slate-300">
            Aciertos seguidos:
            <strong class="font-mono text-[#38bdf8]">{{ state.extra.puzzles.iceHits }} / 6</strong>
          </span>
          <div class="flex gap-2">
            <button
              type="button"
              class="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#38bdf8]/20 hover:bg-[#38bdf8]/30 text-[#38bdf8] border border-[#38bdf8]/40 transition active:scale-95"
              @click="addHit"
            >
              +1 Acierto
            </button>
            <button
              type="button"
              class="px-2.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              @click="resetHits"
            >
              0
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Paso Exterior: 3 Tumbas -->
    <div class="pt-3 border-t border-slate-800/90">
      <h4 class="text-xs font-display font-bold uppercase tracking-wider text-[#38bdf8] mb-2.5">
        Paso Exterior: Congelar con Hielo y romper con balas las 3 Tumbas
      </h4>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        <button
          v-for="tomb in ICE_TOMBS"
          :key="tomb.id"
          type="button"
          class="flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
          :class="isChecked(tomb.id)
            ? 'border-emerald-500/35 bg-emerald-500/8'
            : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
          @click="toggleCheck(tomb.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isChecked(tomb.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(tomb.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <div class="leading-snug">
            <div class="text-xs font-semibold" :class="isChecked(tomb.id) ? 'step-done-text' : 'text-slate-100'">
              {{ tomb.label }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ tomb.sub }}</div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
