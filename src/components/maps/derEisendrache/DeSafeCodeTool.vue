<script setup>
import { DE_SYMBOLS } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import DeSymbolIcon from './DeSymbolIcon.vue'

const { state } = useMapProgress('der-eisendrache')

function getSym(id) {
  return DE_SYMBOLS.find(s => s.id === id) || null
}

function pushSymbol(symId) {
  if (state.extra.safeCode.length < 3) {
    state.extra.safeCode.push(symId)
  }
}

function undoLast() {
  state.extra.safeCode.pop()
}

function clearCode() {
  state.extra.safeCode = []
}
</script>

<template>
  <div id="tool-safe" class="rounded-2xl tactical-panel p-4 sm:p-5 flex flex-col justify-between">
    <div>
      <div class="flex items-center justify-between gap-2 mb-3.5">
        <div>
          <div class="text-[10px] font-mono uppercase tracking-widest text-accent">VIAJE AL PASADO #1</div>
          <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">Código Caja Fuerte</h3>
        </div>
        <span class="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-obsidian text-sky-300 border border-slate-800">
          3 símbolos
        </span>
      </div>

      <!-- 3 Ranuras -->
      <div class="grid grid-cols-3 gap-2.5 mb-3.5">
        <div
          v-for="idx in [0, 1, 2]"
          :key="idx"
          class="h-20 rounded-xl border flex flex-col items-center justify-center gap-1 transition"
          :class="getSym(state.extra.safeCode[idx])
            ? 'border-sky-400/60 bg-sky-500/12 text-sky-300 shadow-md shadow-sky-500/10'
            : 'border-slate-800 bg-obsidian/80 text-slate-600'"
        >
          <template v-if="getSym(state.extra.safeCode[idx])">
            <DeSymbolIcon :symbol-id="state.extra.safeCode[idx]" size-class="w-7 h-7" />
            <span class="text-[11px] font-mono font-semibold text-sky-200">
              {{ getSym(state.extra.safeCode[idx]).name }}
            </span>
          </template>
          <span v-else class="text-xs font-mono font-bold">{{ idx + 1 }}°</span>
        </div>
      </div>

      <!-- Botones de Símbolos -->
      <div class="grid grid-cols-4 gap-2 mb-3.5">
        <button
          v-for="sym in DE_SYMBOLS"
          :key="sym.id"
          type="button"
          class="py-3 px-1.5 rounded-xl bg-obsidian/90 hover:bg-sky-500/20 border border-slate-800 hover:border-sky-400/50 text-slate-200 hover:text-sky-300 flex flex-col items-center justify-center gap-1.5 transition active:scale-95"
          :title="sym.name"
          @click="pushSymbol(sym.id)"
        >
          <DeSymbolIcon :symbol-id="sym.id" size-class="w-6 h-6" />
          <span class="text-[10px] font-medium leading-none">{{ sym.name }}</span>
        </button>
      </div>
    </div>

    <div class="flex items-center gap-2 pt-3 border-t border-slate-800/80">
      <button
        type="button"
        class="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 transition active:scale-95"
        @click="undoLast"
      >
        Borrar último
      </button>
      <button
        type="button"
        class="px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition active:scale-95"
        @click="clearCode"
      >
        Limpiar
      </button>
    </div>
  </div>
</template>
