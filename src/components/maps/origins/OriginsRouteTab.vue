<script setup>
import { computed } from 'vue'
import { ArrowRight, Check } from 'lucide-vue-next'
import { ROUTE_PHASES } from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'

const emit = defineEmits(['jump'])

const { state, activePlayers, isChecked, toggleCheck } = useMapProgress('origins')

const p1 = computed(() => activePlayers.value[0] || { name: 'Jugador 1', hex: '#22d3ee' })
const p2 = computed(() => activePlayers.value[1] || { name: 'Jugador 2', hex: '#fb923c' })
const extraSquadNames = computed(() =>
  activePlayers.value.slice(2).map(p => p.name).join(' & ')
)

function phaseDoneCount(phase) {
  return phase.checks.filter(c => isChecked(c.id)).length
}
</script>

<template>
  <div class="space-y-5">
    <!-- Banner Superior de Estrategia -->
    <div class="rounded-2xl tactical-panel-accent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-accent">
          CRONOGRAMA TÁCTICO • SITIO DE EXCAVACIÓN 64
        </div>
        <h2 class="text-lg sm:text-xl font-display font-bold text-white uppercase mt-0.5">
          {{ state.playerCount === 1 ? 'Ruta Cronológica Optimizada (Solo)' : 'Ruta Cronológica Optimizada (En Paralelo)' }}
        </h2>
        <p v-if="state.playerCount >= 2" class="text-xs sm:text-sm text-slate-300 mt-1">
          División de trabajo en paralelo entre
          <span class="font-bold" :style="{ color: p1.hex }">{{ p1.name }}</span>
          y
          <span class="font-bold" :style="{ color: p2.hex }">{{ p2.name }}</span>
          <span v-if="extraSquadNames" class="text-emerald-300 font-semibold"> (+ apoyo de {{ extraSquadNames }})</span>
          para terminar el Easter Egg en rondas bajas.
        </p>
        <p v-else class="text-xs sm:text-sm text-slate-300 mt-1">
          Ejecución individual optimizada para <span class="font-bold" :style="{ color: p1.hex }">{{ p1.name }}</span>. Puedes cambiar a 2–4 jugadores en la cabecera en cualquier momento.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span class="px-2.5 py-1 rounded-lg bg-cyan-400/10 border border-cyan-400/35 text-cyan-300 font-bold">
          {{ p1.name }}: Hielo + Rayo
        </span>
        <span
          v-if="state.playerCount >= 2"
          class="px-2.5 py-1 rounded-lg bg-orange-400/10 border border-orange-400/35 text-orange-300 font-bold"
        >
          {{ p2.name }}: Fuego + Viento
        </span>
        <span
          v-else
          class="px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-400/35 text-amber-300 font-bold"
        >
          + Fuego + Viento
        </span>
      </div>
    </div>

    <!-- Fases 1 a 5 -->
    <div class="space-y-4">
      <article
        v-for="phase in ROUTE_PHASES"
        :key="phase.id"
        class="rounded-2xl tactical-panel p-4 sm:p-5 transition"
        :class="phaseDoneCount(phase) === phase.checks.length ? '!border-emerald-500/45' : ''"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-accent/15 text-accent border border-accent/40">
              {{ phase.badge }}
            </span>
            <h3 class="text-sm sm:text-base font-display font-bold text-white uppercase tracking-wide">
              {{ phase.title }}
            </h3>
          </div>
          <span
            class="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border"
            :class="phaseDoneCount(phase) === phase.checks.length
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : 'bg-obsidian text-slate-300 border-slate-800'"
          >
            {{ phaseDoneCount(phase) }}/{{ phase.checks.length }}
          </span>
        </div>

        <!-- División de Tareas en Paralelo -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div class="rounded-xl bg-cyan-400/5 border border-cyan-400/25 p-3">
            <div class="text-xs font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-cyan-400" />
              <span>{{ state.playerCount >= 2 ? `${p1.name} (En paralelo)` : `${p1.name} — Bloque A` }}</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">{{ phase.p1Task }}</p>
          </div>

          <div
            class="rounded-xl p-3 border"
            :class="state.playerCount >= 2
              ? 'bg-orange-400/5 border-orange-400/25'
              : 'bg-cyan-400/5 border-cyan-400/20'"
          >
            <div
              class="text-xs font-bold mb-1 flex items-center gap-1.5"
              :class="state.playerCount >= 2 ? 'text-orange-300' : 'text-cyan-300'"
            >
              <span class="w-2 h-2 rounded-full" :class="state.playerCount >= 2 ? 'bg-orange-400' : 'bg-cyan-400'" />
              <span>{{ state.playerCount >= 2 ? `${p2.name} (En paralelo)` : `${p1.name} — Bloque B` }}</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">{{ phase.p2Task }}</p>
          </div>
        </div>

        <!-- Checklist con Deep Links -->
        <div class="space-y-2">
          <div
            v-for="item in phase.checks"
            :key="item.id"
            class="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-xl border transition"
            :class="isChecked(item.id)
              ? 'border-emerald-500/35 bg-emerald-500/8'
              : 'border-slate-800/90 bg-obsidian/65 hover:border-slate-700'"
          >
            <button
              type="button"
              class="flex items-center gap-3 text-left flex-1 min-w-[210px]"
              @click="toggleCheck(item.id)"
            >
              <span
                class="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition"
                :class="isChecked(item.id)
                  ? 'bg-emerald-500 border-emerald-400 text-obsidian'
                  : 'bg-slate-900 border-slate-600'"
              >
                <Check v-if="isChecked(item.id)" class="w-3.5 h-3.5 stroke-[3]" />
              </span>
              <span
                class="text-xs sm:text-sm font-medium"
                :class="isChecked(item.id) ? 'step-done-text' : 'text-slate-100'"
              >
                {{ item.text }}
              </span>
            </button>

            <button
              v-if="item.jump"
              type="button"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-bunker hover:bg-accent/20 text-accent border border-slate-700/90 hover:border-accent/45 transition active:scale-95 shrink-0"
              @click="emit('jump', item.jump)"
            >
              <span>{{ item.jump.label.replace(' →', '') }}</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
