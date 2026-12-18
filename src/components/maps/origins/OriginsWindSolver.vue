<script setup>
import { Check } from 'lucide-vue-next'
import { WIND_RINGS, WIND_ORBS } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const { isChecked, toggleCheck } = useMapProgress('origins')
</script>

<template>
  <div class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-5" style="border-color: rgba(234, 179, 8, 0.42)">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-base sm:text-lg font-display font-bold uppercase text-[#eab308]">
          🌪️ Anillos del Techo & 3 Bolas Humeantes
        </h3>
        <p class="text-xs text-slate-300 mt-0.5">
          Alinea los 4 anillos en el Crazy Place hacia la línea dorada (entrada del túnel) y luego dirige el humo de las 3 bolas al Pozo de Excavación.
        </p>
      </div>
      <PlayerAssignBadge map-id="origins" assign-key="staff_wind" />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <!-- Diagrama 4 Anillos -->
      <div class="rounded-2xl bg-obsidian/95 border border-slate-800 p-4 space-y-3">
        <div class="text-xs font-bold text-[#eab308] text-center">
          Paso 1: Techo del Crazy Place (Alinear hacia abajo/entrada)
        </div>
        <svg viewBox="0 0 220 220" class="w-48 h-48 mx-auto select-none">
          <circle cx="110" cy="110" r="95" fill="none" :stroke="isChecked('wr4') ? '#10b981' : '#eab308'" stroke-width="10" stroke-opacity="0.38" />
          <circle cx="110" cy="110" r="72" fill="none" :stroke="isChecked('wr3') ? '#10b981' : '#eab308'" stroke-width="10" stroke-opacity="0.55" />
          <circle cx="110" cy="110" r="49" fill="none" :stroke="isChecked('wr2') ? '#10b981' : '#eab308'" stroke-width="10" stroke-opacity="0.72" />
          <circle cx="110" cy="110" r="26" fill="none" :stroke="isChecked('wr1') ? '#10b981' : '#eab308'" stroke-width="10" />
          <!-- Línea guía dorada -->
          <line x1="110" y1="110" x2="110" y2="212" stroke="#fde047" stroke-width="3" stroke-dasharray="5 3" />
          <circle cx="110" cy="136" r="5" fill="#fde047" />
          <circle cx="110" cy="159" r="5" fill="#fde047" />
          <circle cx="110" cy="182" r="5" fill="#fde047" />
          <circle cx="110" cy="205" r="5" fill="#fde047" />
        </svg>

        <div class="grid grid-cols-2 gap-2">
          <button
            v-for="ring in WIND_RINGS"
            :key="ring.id"
            type="button"
            class="flex items-center gap-2 p-2.5 rounded-xl border text-left transition"
            :class="isChecked(ring.id)
              ? 'border-emerald-500/35 bg-emerald-500/10'
              : 'border-slate-800 bg-slate-900/70 hover:bg-slate-800'"
            @click="toggleCheck(ring.id)"
          >
            <span
              class="w-4 h-4 rounded border flex items-center justify-center shrink-0"
              :class="isChecked(ring.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
            >
              <Check v-if="isChecked(ring.id)" class="w-3 h-3 stroke-[3]" />
            </span>
            <span class="text-xs font-semibold" :class="isChecked(ring.id) ? 'step-done-text' : 'text-slate-100'">
              {{ ring.label }}
            </span>
          </button>
        </div>
      </div>

      <!-- Diagrama 3 Bolas Humeantes -->
      <div class="rounded-2xl bg-obsidian/95 border border-slate-800 p-4 space-y-3">
        <div class="text-xs font-bold text-[#eab308] text-center">
          Paso 2: 3 Bolas Humeantes (Humo apuntando a Excavación)
        </div>
        <svg viewBox="0 0 260 170" class="w-full max-w-xs mx-auto select-none">
          <!-- Excavación Centro -->
          <circle cx="130" cy="95" r="25" fill="#182030" stroke="#d4a359" stroke-width="2.5" />
          <text x="130" y="98" text-anchor="middle" font-size="8.5" font-weight="800" fill="#d4a359">EXCAVACIÓN</text>
          <!-- Bola 1: Gen 4 -->
          <circle cx="35" cy="125" r="11" :fill="isChecked('wb1') ? '#10b981' : '#eab308'" fill-opacity="0.25" :stroke="isChecked('wb1') ? '#10b981' : '#eab308'" stroke-width="2" />
          <line x1="48" y1="120" x2="100" y2="104" :stroke="isChecked('wb1') ? '#10b981' : '#eab308'" stroke-width="2.5" stroke-dasharray="4 2" />
          <text x="35" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#fef08a">Gen 4</text>
          <!-- Bola 2: Iglesia -->
          <circle cx="165" cy="25" r="11" :fill="isChecked('wb2') ? '#10b981' : '#eab308'" fill-opacity="0.25" :stroke="isChecked('wb2') ? '#10b981' : '#eab308'" stroke-width="2" />
          <line x1="158" y1="38" x2="140" y2="68" :stroke="isChecked('wb2') ? '#10b981' : '#eab308'" stroke-width="2.5" stroke-dasharray="4 2" />
          <text x="165" y="10" text-anchor="middle" font-size="9" font-weight="700" fill="#fef08a">Iglesia</text>
          <!-- Bola 3: Gen 5 -->
          <circle cx="225" cy="125" r="11" :fill="isChecked('wb3') ? '#10b981' : '#eab308'" fill-opacity="0.25" :stroke="isChecked('wb3') ? '#10b981' : '#eab308'" stroke-width="2" />
          <line x1="212" y1="120" x2="160" y2="104" :stroke="isChecked('wb3') ? '#10b981' : '#eab308'" stroke-width="2.5" stroke-dasharray="4 2" />
          <text x="225" y="150" text-anchor="middle" font-size="9" font-weight="700" fill="#fef08a">Gen 5</text>
        </svg>

        <div class="space-y-2">
          <button
            v-for="orb in WIND_ORBS"
            :key="orb.id"
            type="button"
            class="w-full flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition"
            :class="isChecked(orb.id)
              ? 'border-emerald-500/35 bg-emerald-500/10'
              : 'border-slate-800 bg-slate-900/70 hover:bg-slate-800'"
            @click="toggleCheck(orb.id)"
          >
            <span
              class="w-4 h-4 rounded border flex items-center justify-center shrink-0"
              :class="isChecked(orb.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
            >
              <Check v-if="isChecked(orb.id)" class="w-3 h-3 stroke-[3]" />
            </span>
            <span class="text-xs font-semibold" :class="isChecked(orb.id) ? 'step-done-text' : 'text-slate-100'">
              {{ orb.label }}
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
