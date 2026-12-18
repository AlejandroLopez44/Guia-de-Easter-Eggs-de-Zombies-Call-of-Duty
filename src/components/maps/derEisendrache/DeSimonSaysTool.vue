<script setup>
import { DE_SYMBOLS } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import DeSymbolIcon from './DeSymbolIcon.vue'

const { state } = useMapProgress('der-eisendrache')

function getSym(id) {
  return DE_SYMBOLS.find(s => s.id === id) || null
}

function selectSlot(idx) {
  state.extra.activeSimonSlot = idx
}

function assignSymbol(symId) {
  const slot = state.extra.activeSimonSlot || 0
  state.extra.simonSays[slot] = symId
  state.extra.activeSimonSlot = (slot + 1) % 4
}

function clearSimon() {
  state.extra.simonSays = [null, null, null, null]
  state.extra.activeSimonSlot = 0
}
</script>

<template>
  <div id="tool-simon" class="rounded-2xl tactical-panel p-4 sm:p-5 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between gap-2 mb-3.5">
        <div>
          <div class="text-[10px] font-mono uppercase tracking-widest text-amber-400">TORRE & COHETE (DESTROY)</div>
          <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">Simón Dice (Izq → Der)</h3>
        </div>
        <span class="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-obsidian text-amber-300 border border-slate-800">
          4 pantallas
        </span>
      </div>

      <!-- 4 Ranuras editables -->
      <div class="grid grid-cols-4 gap-2 mb-3.5">
        <button
          v-for="idx in [0, 1, 2, 3]"
          :key="idx"
          type="button"
          class="h-20 rounded-xl border flex flex-col items-center justify-center gap-1 transition"
          :class="state.extra.activeSimonSlot === idx
            ? 'border-amber-400 ring-2 ring-amber-400/30 bg-amber-500/12'
            : getSym(state.extra.simonSays[idx])
              ? 'border-sky-400/50 bg-sky-500/12'
              : 'border-slate-800 bg-obsidian/80 hover:border-slate-700'"
          @click="selectSlot(idx)"
        >
          <template v-if="getSym(state.extra.simonSays[idx])">
            <span class="text-sky-300">
              <DeSymbolIcon :symbol-id="state.extra.simonSays[idx]" size-class="w-7 h-7" />
            </span>
            <span class="text-[10px] font-mono font-bold text-slate-300">P{{ idx + 1 }}</span>
          </template>
          <span
            v-else
            class="text-xs font-mono font-bold"
            :class="state.extra.activeSimonSlot === idx ? 'text-amber-300' : 'text-slate-500'"
          >
            P{{ idx + 1 }}
          </span>
        </button>
      </div>

      <!-- Botones de Símbolos -->
      <div class="grid grid-cols-4 gap-2 mb-3.5">
        <button
          v-for="sym in DE_SYMBOLS"
          :key="sym.id"
          type="button"
          class="py-3 px-1.5 rounded-xl bg-obsidian/90 hover:bg-amber-500/20 border border-slate-800 hover:border-amber-400/50 text-slate-200 hover:text-amber-300 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
          :title="sym.name"
          @click="assignSymbol(sym.id)"
        >
          <DeSymbolIcon :symbol-id="sym.id" size-class="w-6 h-6" />
          <span class="text-[10px] font-medium leading-none">{{ sym.name }}</span>
        </button>
      </div>
    </div>

    <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
      <span class="text-[11px] text-slate-400">Toca P1–P4 para editar una ranura</span>
      <button
        type="button"
        class="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition active:scale-95"
        @click="clearSimon"
      >
        Limpiar
      </button>
    </div>
  </div>
</template>
