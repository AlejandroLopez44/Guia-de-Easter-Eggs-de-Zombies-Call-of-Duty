<script setup>
import { computed } from 'vue'
import { Check, ShieldAlert, Sparkles } from 'lucide-vue-next'
import { DE_PHASES, DE_TIPS_GUIDE } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const { isChecked, toggleCheck } = useMapProgress('der-eisendrache')

const bossPhase = computed(() => DE_PHASES.find(p => p.id === 'fase-7'))
const doneCount = computed(() =>
  bossPhase.value.steps.filter(s => isChecked(s.id)).length
)
</script>

<template>
  <div class="space-y-6">
    <!-- Cabecera Arena del Guardián Corrupto -->
    <div class="rounded-2xl tactical-panel-accent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-purple-300">FASE 7 • ARENA DEL GUARDIÁN CORRUPTO</div>
        <h2 class="text-lg sm:text-xl font-display font-bold uppercase text-white mt-0.5 flex items-center gap-2">
          <ShieldAlert class="w-5 h-5 text-sky-400" />
          <span>Jefe Final, Chicles & Supervivencia</span>
        </h2>
        <p class="text-xs sm:text-sm text-slate-300 mt-1">
          Checklist pre-combate, secuencia de los 3 ciclos con Ragnarok DG-4 y configuración óptima de GobbleGums.
        </p>
      </div>
      <span
        class="px-3 py-1.5 rounded-full text-xs font-mono font-bold border"
        :class="doneCount === bossPhase.steps.length
          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          : 'bg-purple-500/15 text-purple-300 border-purple-500/35'"
      >
        {{ doneCount }} / {{ bossPhase.steps.length }} objetivos
      </span>
    </div>

    <!-- Resumen Visual de Reglas de Vida o Muerte en Boss Fight -->
    <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="rounded-2xl tactical-panel p-4 border-sky-500/35 space-y-1.5">
        <div class="text-[11px] font-mono font-bold text-sky-400 uppercase">1. VENTANA DE DAÑO (DG-4)</div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Cuando el Guardián vaya al centro y brille con electricidad blanca/naranja, planta los <strong>Ragnarok DG-4</strong> justo debajo de él y descarga todo al núcleo del pecho.
        </p>
      </div>
      <div class="rounded-2xl tactical-panel p-4 border-rose-500/35 space-y-1.5">
        <div class="text-[11px] font-mono font-bold text-rose-400 uppercase">2. ATAQUE WIPE (4 PILARES)</div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Si no logras plantar los DG-4 a tiempo o ves rayos cargando en la arena, <strong>escóndete tras uno de los 4 pilares de piedra</strong> inmediatamente para evitar muerte instantánea.
        </p>
      </div>
      <div class="rounded-2xl tactical-panel p-4 border-amber-500/35 space-y-1.5">
        <div class="text-[11px] font-mono font-bold text-amber-400 uppercase">3. OLEADAS DE PANZERS</div>
        <p class="text-xs text-slate-300 leading-relaxed">
          Atrápalos con un tiro cargado del Arco del Relámpago y derrítelos con <strong>KRM-262 / Brecci / Haymaker</strong> mejorada para recargar tus DG-4 y ganar Max Ammo.
        </p>
      </div>
    </section>

    <!-- Checklist Fase 7: Pre-Jefe y 3 Ciclos -->
    <section class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-2.5">
      <h3 class="text-sm font-display font-bold uppercase tracking-wide text-white mb-2">
        Checklist de Combate — Fase 7 (Sincronizada)
      </h3>

      <div
        v-for="step in bossPhase.steps"
        :key="step.id"
        class="flex flex-wrap items-start justify-between gap-2.5 p-3 rounded-xl border transition"
        :class="isChecked(step.id)
          ? 'border-emerald-500/35 bg-emerald-500/8'
          : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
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
              : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(step.id)" class="w-3.5 h-3.5 stroke-[3]" />
          </span>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-semibold" :class="isChecked(step.id) ? 'step-done-text' : 'text-slate-100'">
                {{ step.title }}
              </span>
              <span
                v-if="step.badge === 'FINAL'"
                class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
              >
                FINAL
              </span>
            </div>
            <p class="text-xs text-slate-400 mt-1 leading-relaxed">{{ step.desc }}</p>
          </div>
        </button>

        <PlayerAssignBadge
          map-id="der-eisendrache"
          :assign-key="`de_${step.id}`"
          :hide-when-solo="true"
        />
      </div>
    </section>

    <!-- Guía Rápida: Chicles y Supervivencia -->
    <section class="space-y-3">
      <h3 class="text-sm sm:text-base font-display font-bold uppercase tracking-wide text-white flex items-center gap-2">
        <Sparkles class="w-4 h-4 text-amber-400" />
        <span>Guía Rápida: Chicles y Supervivencia</span>
      </h3>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <!-- Chicles Clásicos -->
        <div class="rounded-2xl tactical-panel p-4 space-y-2.5">
          <h4 class="text-sm font-display font-bold uppercase text-sky-400">
            Mejores Chicles Clásicos (Gratis)
          </h4>
          <ul class="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li v-for="item in DE_TIPS_GUIDE.classicGums" :key="item.name">
              <strong class="text-white">{{ item.name }}:</strong> {{ item.desc }}
            </li>
          </ul>
        </div>

        <!-- Chicles Mega -->
        <div class="rounded-2xl tactical-panel p-4 space-y-2.5">
          <h4 class="text-sm font-display font-bold uppercase text-amber-400">
            Mejores Chicles Mega (Opcionales)
          </h4>
          <ul class="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li v-for="item in DE_TIPS_GUIDE.megaGums" :key="item.name">
              <strong class="text-white">{{ item.name }}:</strong> {{ item.desc }}
            </li>
          </ul>
        </div>

        <!-- Consejos Clave -->
        <div class="rounded-2xl tactical-panel p-4 space-y-2.5">
          <h4 class="text-sm font-display font-bold uppercase text-emerald-400">
            Consejos Clave para Solo / Ranked
          </h4>
          <ul class="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li v-for="item in DE_TIPS_GUIDE.soloTips" :key="item.name">
              <strong class="text-white">{{ item.name }}:</strong> {{ item.desc }}
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
