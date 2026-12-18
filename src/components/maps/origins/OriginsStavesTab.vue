<script setup>
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'
import { STAFF_TABS_META } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import OriginsIceSolver from './OriginsIceSolver.vue'
import OriginsLightningSolver from './OriginsLightningSolver.vue'
import OriginsFireSolver from './OriginsFireSolver.vue'
import OriginsWindSolver from './OriginsWindSolver.vue'

const { state, isChecked, toggleCheck } = useMapProgress('origins')

const activeStaff = computed(() => state.extra.activeStaff || 'ice')

function selectStaff(staffId) {
  state.extra.activeStaff = staffId
  state.extra.puzzles.excavationColor = staffId
}

const excColors = {
  ice: '#38bdf8',
  lightning: '#a855f7',
  fire: '#ef4444',
  wind: '#eab308'
}

const excHex = computed(() => excColors[state.extra.puzzles.excavationColor] || '#38bdf8')
</script>

<template>
  <div class="space-y-6">
    <!-- Sub-selector de los 4 Bastones -->
    <div id="puzzle-zone" class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      <button
        v-for="st in STAFF_TABS_META"
        :key="st.id"
        type="button"
        class="p-3.5 rounded-xl border font-display font-bold uppercase tracking-wide text-sm flex items-center justify-between transition active:scale-98"
        :class="activeStaff === st.id
          ? 'bg-obsidian shadow-lg'
          : 'tactical-panel text-slate-400 hover:text-white'"
        :style="activeStaff === st.id
          ? {
              borderColor: st.color,
              color: st.color,
              boxShadow: `0 0 18px ${st.color}28`
            }
          : {}"
        @click="selectStaff(st.id)"
      >
        <span>{{ st.name }}</span>
        <span
          v-if="isChecked(st.check)"
          class="text-xs px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
        >
          ✓
        </span>
      </button>
    </div>

    <!-- Solucionador Gráfico Activo -->
    <OriginsIceSolver v-if="activeStaff === 'ice'" />
    <OriginsLightningSolver v-else-if="activeStaff === 'lightning'" />
    <OriginsFireSolver v-else-if="activeStaff === 'fire'" />
    <OriginsWindSolver v-else-if="activeStaff === 'wind'" />

    <!-- Control Visual de Anillos de Excavación y Almas Finales -->
    <section class="rounded-2xl tactical-panel p-4 sm:p-5">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div class="lg:col-span-4 flex flex-col items-center">
          <svg viewBox="0 0 180 180" class="w-40 h-40 select-none">
            <circle cx="90" cy="90" r="78" fill="none" :stroke="excHex" stroke-width="9" stroke-opacity="0.35" />
            <circle cx="90" cy="90" r="58" fill="none" :stroke="excHex" stroke-width="9" stroke-opacity="0.55" />
            <circle cx="90" cy="90" r="38" fill="none" :stroke="excHex" stroke-width="9" stroke-opacity="0.75" />
            <circle cx="90" cy="90" r="18" :fill="excHex" fill-opacity="0.3" :stroke="excHex" stroke-width="4" />
            <circle cx="90" cy="90" r="7" fill="#ffffff" />
          </svg>
          <div class="flex gap-2 mt-2.5">
            <button
              v-for="st in STAFF_TABS_META"
              :key="st.id"
              type="button"
              class="w-7 h-7 rounded-full border-2 transition"
              :class="state.extra.puzzles.excavationColor === st.id
                ? 'scale-110 border-white'
                : 'border-transparent opacity-65 hover:opacity-100'"
              :style="{ backgroundColor: st.color }"
              :title="`Alinear anillos a ${st.name}`"
              @click="state.extra.puzzles.excavationColor = st.id"
            />
          </div>
        </div>

        <div class="lg:col-span-8 space-y-3.5">
          <div>
            <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">
              Anillos de Excavación & Almas en Crazy Place
            </h3>
            <p class="text-xs text-slate-300 mt-1 leading-relaxed">
              Alinea los 4 anillos al color del bastón, dispara al <strong>orbe inferior</strong> con ese bastón, bájalo al Crazy Place, colócalo en su pedestal y mata ~20 zombies cerca.
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              v-for="st in STAFF_TABS_META"
              :key="st.id"
              type="button"
              class="p-3 rounded-xl border text-xs font-bold transition active:scale-95 flex flex-col items-center justify-center gap-1"
              :class="isChecked(st.check)
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                : 'bg-obsidian/80 border-slate-700 text-slate-300 hover:border-slate-500'"
              @click="toggleCheck(st.check)"
            >
              <span>{{ st.name }}</span>
              <span class="text-[10px] font-mono inline-flex items-center gap-1">
                <Check v-if="isChecked(st.check)" class="w-3 h-3" />
                {{ isChecked(st.check) ? 'MEJORADO' : 'Marcar mejorado' }}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
