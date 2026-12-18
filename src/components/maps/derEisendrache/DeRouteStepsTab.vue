<script setup>
import { computed } from 'vue'
import { Check, ChevronDown, ArrowRight, Wrench, Map as MapIcon } from 'lucide-vue-next'
import { DE_PHASES } from '@/data/maps/derEisendrache/deData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const emit = defineEmits(['jump'])

const { state, isChecked, toggleCheck } = useMapProgress('der-eisendrache')

const allPhasesOpen = computed(() =>
  DE_PHASES.every(p => !!state.extra.openPhases[p.id])
)

function toggleOnlyPending() {
  state.extra.onlyPending = !state.extra.onlyPending
}

function toggleAllPhases() {
  const next = !allPhasesOpen.value
  DE_PHASES.forEach(p => {
    state.extra.openPhases[p.id] = next
  })
}

function togglePhase(phaseId) {
  state.extra.openPhases[phaseId] = !state.extra.openPhases[phaseId]
}

function scrollToPhase(phaseId) {
  state.extra.openPhases[phaseId] = true
  const el = document.getElementById(phaseId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function getPhaseStats(phase) {
  const total = phase.steps.length
  const done = phase.steps.filter(s => isChecked(s.id)).length
  const pct = total ? Math.round((done / total) * 100) : 0
  return { done, total, pct, isComplete: done === total }
}

function getVisibleSteps(phase) {
  if (!state.extra.onlyPending) return phase.steps
  return phase.steps.filter(s => !isChecked(s.id))
}

function badgeClass(badge) {
  if (badge === 'CRÍTICO' || badge === 'OBLIGATORIO') {
    return 'bg-[#ff6a00]/18 text-[#ffb347] border-[#ff6a00]/45'
  }
  if (badge === 'FINAL') {
    return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
  }
  return 'bg-sky-500/15 text-sky-300 border-sky-500/35'
}
</script>

<template>
  <div class="space-y-5">
    <!-- Barra de Controles de Ruta & Saltos Rápidos por Fase -->
    <div class="rounded-2xl tactical-panel p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition"
            :class="state.extra.onlyPending
              ? 'border-[#ff6a00]/65 bg-[#ff6a00]/20 text-[#ffb347]'
              : 'border-white/10 bg-obsidian text-neutral-300 hover:bg-bunkerHover'"
            @click="toggleOnlyPending"
          >
            {{ state.extra.onlyPending ? 'Mostrando: Solo pendientes' : 'Solo pendientes' }}
          </button>

          <button
            type="button"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-white/10 bg-obsidian text-neutral-300 hover:bg-bunkerHover transition"
            @click="toggleAllPhases"
          >
            {{ allPhasesOpen ? 'Colapsar todo' : 'Expandir todo' }}
          </button>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-obsidian hover:bg-[#ff6a00]/18 text-neutral-200 hover:text-[#ffb347] border border-white/10 hover:border-[#ff6a00]/50 transition"
            @click="emit('jump', { tab: 'tab-mapa' })"
          >
            <MapIcon class="w-3.5 h-3.5 text-[#ff8c1a]" />
            <span>Plano 2D & Guías</span>
          </button>

          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#ff6a00]/18 hover:bg-[#ff6a00]/28 text-[#ffb347] border border-[#ff6a00]/50 transition"
            @click="emit('jump', { tab: 'tab-herramientas' })"
          >
            <Wrench class="w-3.5 h-3.5 text-[#ff8c1a]" />
            <span>Caja Fuerte / Simón / Wisps</span>
          </button>
        </div>
      </div>

      <!-- Pills de Salto Rápido a las 7 Fases -->
      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-2 border-t border-white/10">
        <button
          v-for="phase in DE_PHASES"
          :key="phase.id"
          type="button"
          class="shrink-0 px-2.5 py-1 rounded-full text-xs font-mono font-medium border transition"
          :class="getPhaseStats(phase).isComplete
            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
            : 'bg-obsidian/90 text-neutral-300 border-white/10 hover:border-[#ff6a00]/55 hover:text-[#ffb347]'"
          @click="scrollToPhase(phase.id)"
        >
          {{ phase.shortNav }}
        </button>
      </div>
    </div>

    <!-- Acordeón de las 7 Fases -->
    <div class="space-y-4">
      <article
        v-for="phase in DE_PHASES"
        :id="phase.id"
        :key="phase.id"
        class="scroll-mt-36 rounded-2xl tactical-panel overflow-hidden transition"
        :class="getPhaseStats(phase).isComplete ? '!border-emerald-500/45' : ''"
      >
        <!-- Cabecera del Acordeón -->
        <div class="px-4 sm:px-5 py-4 flex flex-wrap items-center justify-between gap-3 hover:bg-white/[0.02] transition">
          <button
            type="button"
            class="flex-1 min-w-[220px] text-left"
            @click="togglePhase(phase.id)"
          >
            <div class="flex flex-wrap items-center gap-2">
              <h2
                class="text-sm sm:text-base font-display font-bold uppercase tracking-wide"
                :class="getPhaseStats(phase).isComplete ? 'text-emerald-300' : 'text-white'"
              >
                {{ phase.title }}
              </h2>
              <span
                class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold border"
                :class="getPhaseStats(phase).isComplete
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-obsidian text-[#ffb347] border-white/10'"
              >
                {{ getPhaseStats(phase).done }} / {{ getPhaseStats(phase).total }}
              </span>
            </div>

            <div class="w-full max-w-xs h-1.5 bg-obsidian rounded-full overflow-hidden mt-2 border border-white/10">
              <div
                class="h-full rounded-full transition-all duration-300"
                :class="getPhaseStats(phase).isComplete ? 'bg-emerald-400' : 'bg-gradient-to-r from-[#ff6a00] to-[#ffb347]'"
                :style="{ width: `${getPhaseStats(phase).pct}%` }"
              />
            </div>
          </button>

          <div class="flex items-center gap-2">
            <button
              v-if="phase.jumpTab"
              type="button"
              class="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-obsidian hover:bg-[#ff6a00]/20 text-[#ffb347] border border-white/10 hover:border-[#ff6a00]/50 transition"
              @click="emit('jump', phase.jumpTab)"
            >
              <span>{{ phase.jumpTab.label.replace(' →', '') }}</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              class="p-1.5 rounded-lg text-neutral-400 hover:text-white"
              @click="togglePhase(phase.id)"
            >
              <ChevronDown
                class="w-5 h-5 transition-transform duration-200 text-[#ff8c1a]"
                :class="state.extra.openPhases[phase.id] ? 'rotate-180' : ''"
              />
            </button>
          </div>
        </div>

        <!-- Cuerpo del Acordeón -->
        <div
          v-if="state.extra.openPhases[phase.id]"
          class="px-4 sm:px-5 pb-4 pt-2 border-t border-white/10 space-y-2.5"
        >
          <!-- Banner Superior -->
          <div
            v-if="phase.banner"
            class="p-3 rounded-xl bg-[#ff6a00]/10 border border-[#ff6a00]/40 text-amber-100 text-xs sm:text-sm leading-relaxed"
          >
            <strong class="text-[#ffb347]">Importante:</strong> {{ phase.banner.text }}
          </div>

          <!-- Lista de Pasos -->
          <div
            v-if="getVisibleSteps(phase).length === 0"
            class="py-4 text-center text-xs font-mono text-emerald-400 font-semibold"
          >
            ¡Todos los pasos de esta fase están completados!
          </div>

          <template v-else>
            <div
              v-for="step in getVisibleSteps(phase)"
              :key="step.id"
              class="flex flex-wrap items-start justify-between gap-2.5 p-3 rounded-xl border transition"
              :class="isChecked(step.id)
                ? 'border-emerald-500/30 bg-emerald-500/6'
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

                <div class="flex-1 min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <span
                      class="text-sm font-semibold leading-snug"
                      :class="isChecked(step.id) ? 'step-done-text' : 'text-neutral-100'"
                    >
                      {{ step.title }}
                    </span>
                    <span
                      v-if="step.badge"
                      class="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wide border"
                      :class="badgeClass(step.badge)"
                    >
                      {{ step.badge }}
                    </span>
                  </div>
                  <p
                    class="text-xs mt-1 leading-relaxed"
                    :class="isChecked(step.id) ? 'text-neutral-500' : 'text-neutral-400'"
                  >
                    {{ step.desc }}
                  </p>
                </div>
              </button>

              <div class="flex items-center gap-2 shrink-0">
                <PlayerAssignBadge
                  map-id="der-eisendrache"
                  :assign-key="`de_${step.id}`"
                  :hide-when-solo="true"
                />
                <button
                  v-if="step.jump"
                  type="button"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-bunker hover:bg-[#ff6a00]/20 text-[#ffb347] border border-white/10 hover:border-[#ff6a00]/50 transition"
                  @click="emit('jump', step.jump)"
                >
                  <span>{{ step.jump.label.replace(' →', '') }}</span>
                  <ArrowRight class="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </template>

          <!-- Banner Inferior (Tip Pro) -->
          <div
            v-if="phase.bannerBottom"
            class="p-3 rounded-xl bg-sky-500/10 border border-sky-500/35 text-sky-200 text-xs sm:text-sm leading-relaxed"
          >
            {{ phase.bannerBottom.text }}
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
