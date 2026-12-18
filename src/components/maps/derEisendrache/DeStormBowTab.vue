<script setup>
import { computed } from 'vue'
import { Check, Zap, Flame, Wind, ArrowRight, Map as MapIcon } from 'lucide-vue-next'
import { DE_PHASES, STORM_BOW_BONFIRES } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const emit = defineEmits(['jump'])

const { isChecked, toggleCheck } = useMapProgress('der-eisendrache')

const stormPhase = computed(() => DE_PHASES.find(p => p.id === 'fase-2'))
const doneCount = computed(() =>
  stormPhase.value.steps.filter(s => isChecked(s.id)).length
)
</script>

<template>
  <div class="space-y-5">
    <!-- Cabecera Arco del Relámpago -->
    <div class="rounded-2xl tactical-panel-accent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-[#ffb347]">KREEMA'AHM LA SALAHM • ARCO RECOMENDADO</div>
        <h2 class="text-lg sm:text-xl font-display font-bold uppercase text-white mt-0.5 flex items-center gap-2">
          <Zap class="w-5 h-5 text-sky-400" />
          <span>Arco del Relámpago (Storm Bow)</span>
        </h2>
        <p class="text-xs sm:text-sm text-neutral-300 mt-1">
          El arco más fuerte y seguro para Solo/Ranked: protege durante Simón Dice, estaciones del Guardián y oleadas de Panzers.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#ff6a00]/18 hover:bg-[#ff6a00]/28 text-[#ffb347] border border-[#ff6a00]/55 transition"
          @click="emit('jump', { tab: 'tab-mapa', mapCategory: 'stormBow', mapLevel: 'all-zones' })"
        >
          <MapIcon class="w-3.5 h-3.5 text-[#ff8c1a]" />
          <span>Ver Líneas de Tiro en Plano 2D</span>
        </button>

        <span
          class="px-3 py-1.5 rounded-full text-xs font-mono font-bold border"
          :class="doneCount === stormPhase.steps.length
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
            : 'bg-obsidian text-[#ffb347] border-[#ff6a00]/45'"
        >
          {{ doneCount }} / {{ stormPhase.steps.length }} pasos
        </span>
      </div>
    </div>

    <!-- Tarjetas de Referencia Visual: 3 Hogueras + 3 Urnas -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div
        v-for="bf in STORM_BOW_BONFIRES"
        :key="bf.num"
        class="rounded-2xl tactical-panel p-4 space-y-2.5"
      >
        <div class="flex items-center justify-between">
          <span class="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#ff6a00]/15 text-[#ffb347] border border-[#ff6a00]/40">
            HOGUERA & URNA #{{ bf.num }}
          </span>
          <Flame class="w-4 h-4 text-[#ff8c1a]" />
        </div>
        <h3 class="text-sm font-display font-bold uppercase text-white">{{ bf.spot }}</h3>
        <p class="text-xs text-neutral-300 leading-relaxed">
          <strong class="text-[#ffb347]">Tiro:</strong> {{ bf.aim }}
        </p>
        <div class="p-2.5 rounded-xl bg-obsidian/90 border border-white/10 text-[11px] text-sky-200">
          <strong class="text-sky-400">⚡ Urna (~5 almas):</strong> {{ bf.urn }}
        </div>
      </div>
    </section>

    <!-- Recordatorio Wall-Run Pirámide -->
    <div class="rounded-2xl tactical-panel p-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-start gap-3">
        <div class="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-300 shrink-0">
          <Wind class="w-5 h-5" />
        </div>
        <div>
          <h3 class="text-sm font-display font-bold uppercase text-white">
            Carrera por Pared en Baja Gravedad (5 Símbolos de Viento)
          </h3>
          <p class="text-xs text-neutral-300 mt-0.5">
            En la Sala de la Pirámide, espera el ciclo de Baja Gravedad y pisa las 5 baldosas brillantes en las paredes en una sola vuelta sin caer al suelo.
          </p>
        </div>
      </div>
    </div>

    <!-- Checklist Sincronizado de los 7 Pasos del Arco -->
    <section class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-2.5">
      <h3 class="text-sm font-display font-bold uppercase tracking-wide text-white mb-2">
        Secuencia de Forja del Arco (Sincronizada con Ruta & Pasos)
      </h3>

      <div
        v-for="step in stormPhase.steps"
        :key="step.id"
        class="flex flex-wrap items-start justify-between gap-2.5 p-3 rounded-xl border transition"
        :class="isChecked(step.id)
          ? 'border-emerald-500/35 bg-emerald-500/8'
          : 'border-white/10 bg-obsidian/70 hover:bg-bunkerHover'"
      >
        <button
          type="button"
          class="flex items-start gap-3 text-left flex-1 min-w-[220px]"
          @click="toggleCheck(step.id)"
        >
          <span
            class="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition"
            :class="isChecked(step.id)
              ? 'bg-emerald-500 border-emerald-400 text-obsidian'
              : 'bg-bunker border-neutral-600'"
          >
            <Check v-if="isChecked(step.id)" class="w-3.5 h-3.5 stroke-[3]" />
          </span>
          <div>
            <div class="text-sm font-semibold" :class="isChecked(step.id) ? 'step-done-text' : 'text-neutral-100'">
              {{ step.title }}
            </div>
            <p class="text-xs text-neutral-400 mt-1 leading-relaxed">{{ step.desc }}</p>
          </div>
        </button>

        <PlayerAssignBadge
          map-id="der-eisendrache"
          :assign-key="`de_${step.id}`"
          :hide-when-solo="true"
        />
      </div>

      <!-- TIP PRO CRÍTICO -->
      <div class="p-3.5 rounded-xl bg-[#ff6a00]/12 border border-[#ff6a00]/45 text-xs sm:text-sm text-amber-100 leading-relaxed flex flex-wrap items-center justify-between gap-3 mt-3">
        <div class="flex-1 min-w-[240px]">
          {{ stormPhase.bannerBottom.text }}
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#ff6a00]/20 hover:bg-[#ff6a00]/30 text-[#ffb347] border border-[#ff6a00]/55 transition shrink-0"
          @click="emit('jump', { tab: 'tab-herramientas', el: 'tool-wisps' })"
        >
          <span>Ir a Wisps (Fase 3)</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  </div>
</template>
