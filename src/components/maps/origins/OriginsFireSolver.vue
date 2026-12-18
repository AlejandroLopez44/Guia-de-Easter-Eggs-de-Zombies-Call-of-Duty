<script setup>
import { computed } from 'vue'
import { FIRE_SYMBOLS, CHURCH_TORCHES } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import DotSymbolSvg from '@/components/ui/DotSymbolSvg.vue'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const { state } = useMapProgress('origins')

const selectedNums = computed(() => state.extra.puzzles.fireSelected || [])

function toggleCauldron(n) {
  state.extra.puzzles.fireCauldrons = state.extra.puzzles.fireCauldrons === n ? n - 1 : n
}

function toggleFireSymbol(num) {
  const arr = state.extra.puzzles.fireSelected || []
  state.extra.puzzles.fireSelected = arr.includes(num)
    ? arr.filter(x => x !== num)
    : [...arr, num]
}

function clearFireSelection() {
  state.extra.puzzles.fireSelected = []
}
</script>

<template>
  <div class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-5" style="border-color: rgba(239, 68, 68, 0.42)">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-base sm:text-lg font-display font-bold uppercase text-[#ef4444]">
          🔥 Calderos & Solucionador de Antorchas (Iglesia)
        </h3>
        <p class="text-xs text-slate-300 mt-0.5">
          Paso 1: Llena los 4 calderos en el Crazy Place. Paso 2: Toca los símbolos que brillan arriba en la Iglesia para ver qué antorchas prender abajo.
        </p>
      </div>
      <PlayerAssignBadge map-id="origins" assign-key="staff_fire" />
    </div>

    <!-- Paso 1: 4 Calderos -->
    <div class="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-obsidian/80 border border-slate-800">
      <span class="text-xs font-bold text-slate-200">Paso 1 — Calderos llenos en el Crazy Place:</span>
      <div class="flex items-center gap-2">
        <button
          v-for="n in [1, 2, 3, 4]"
          :key="n"
          type="button"
          class="w-10 h-10 rounded-xl border font-mono font-bold text-xs transition active:scale-95"
          :class="state.extra.puzzles.fireCauldrons >= n
            ? 'bg-[#ef4444]/25 border-[#ef4444] text-red-200 shadow-md shadow-red-500/15'
            : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'"
          @click="toggleCauldron(n)"
        >
          🔥{{ n }}
        </button>
      </div>
    </div>

    <!-- Paso 2: Símbolos + Plano SVG de Iglesia -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-6 space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-slate-300">Toca los símbolos iluminados arriba (hasta 4):</span>
          <button
            type="button"
            class="text-xs font-semibold text-rose-400 hover:underline"
            @click="clearFireSelection"
          >
            Limpiar selección
          </button>
        </div>

        <div class="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          <button
            v-for="sym in FIRE_SYMBOLS"
            :key="sym.num"
            type="button"
            class="p-2.5 rounded-xl border flex flex-col items-center transition active:scale-95"
            :class="selectedNums.includes(sym.num)
              ? 'bg-[#ef4444]/25 border-[#ef4444] ring-2 ring-[#ef4444]/40'
              : 'bg-obsidian/80 border-slate-800 hover:border-[#ef4444]/50'"
            @click="toggleFireSymbol(sym.num)"
          >
            <DotSymbolSvg :tokens="sym.tokens" color="#ef4444" :size="40" />
            <span
              class="text-[10px] font-mono font-bold mt-1"
              :class="sym.blood ? 'text-amber-300' : 'text-slate-300'"
            >
              #{{ sym.num }}{{ sym.blood ? ' (Sangre)' : '' }}
            </span>
          </button>
        </div>

        <div
          v-if="selectedNums.includes(4)"
          class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs text-amber-200 leading-relaxed"
        >
          <strong>¡Ojo con la #4!</strong> Esa antorcha está cubierta con una <strong>MANCHA DE SANGRE</strong> y no muestra número en la pared (está a la derecha de la entrada inferior).
        </div>
      </div>

      <!-- Plano SVG de Planta Baja de la Iglesia -->
      <div class="lg:col-span-6 rounded-2xl bg-obsidian/95 border border-slate-800 p-4">
        <div class="text-xs font-mono font-bold text-center text-slate-400 mb-2">
          Planta Baja de la Iglesia (Orden rápido: 11 → 5 → 9 → 7 → 6 → 3 → 4)
        </div>
        <svg viewBox="0 0 330 205" class="w-full max-w-md mx-auto select-none">
          <!-- Paredes de la iglesia -->
          <rect x="25" y="15" width="280" height="170" rx="14" fill="#11151d" stroke="#334155" stroke-width="2.5" />
          <!-- Zona Tanque central -->
          <rect x="115" y="85" width="100" height="55" rx="8" fill="#182030" stroke="#475569" stroke-dasharray="4 3" />
          <text x="165" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#94a3b8">ESTACIÓN TANQUE</text>
          <text x="165" y="176" text-anchor="middle" font-size="9.5" fill="#64748b">▼ ENTRADA DESDE BARRO ▼</text>

          <!-- 7 Antorchas interactivas -->
          <g
            v-for="torch in CHURCH_TORCHES"
            :key="torch.num"
            class="cursor-pointer"
            @click="toggleFireSymbol(torch.num)"
          >
            <circle
              :cx="torch.x"
              :cy="torch.y"
              :r="selectedNums.includes(torch.num) ? 16 : 12"
              :fill="selectedNums.includes(torch.num) ? 'rgba(239,68,68,0.28)' : '#1e293b'"
              :stroke="selectedNums.includes(torch.num) ? '#ef4444' : '#475569'"
              stroke-width="2"
            />
            <path
              v-if="selectedNums.includes(torch.num)"
              class="flame-anim"
              :d="`M${torch.x} ${torch.y - 12} C${torch.x + 6} ${torch.y - 4}, ${torch.x + 6} ${torch.y + 4}, ${torch.x} ${torch.y + 6} C${torch.x - 6} ${torch.y + 4}, ${torch.x - 6} ${torch.y - 4}, ${torch.x} ${torch.y - 12} Z`"
              fill="#f97316"
            />
            <text
              :x="torch.x"
              :y="torch.y + 26"
              text-anchor="middle"
              font-size="10"
              font-weight="800"
              class="font-mono"
              :fill="selectedNums.includes(torch.num) ? '#fca5a5' : '#94a3b8'"
            >
              {{ torch.label }}
            </text>
          </g>
        </svg>
      </div>
    </div>
  </div>
</template>
