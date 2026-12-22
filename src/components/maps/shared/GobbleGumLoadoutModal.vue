<script setup>
import { X, Sparkles, Zap, Shield, Crosshair } from '@lucide/vue'

/** @typedef {import('@/types/hub').MapLoadoutConfig} MapLoadoutConfig */

defineProps({
  open: {
    type: Boolean,
    default: false
  },
  mapName: {
    type: String,
    default: ''
  },
  /** @type {import('vue').PropType<MapLoadoutConfig|null>} */
  loadout: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])

function modeBadgeClasses(mode) {
  if (mode === 'Solo') {
    return 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40'
  }
  if (mode === 'Dúo') {
    return 'bg-bo3/15 text-bo3-light border-bo3/45'
  }
  return 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && loadout"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl tactical-panel-accent p-5 sm:p-6 space-y-5">
        <!-- Cabecera HUD BO3 -->
        <div class="flex items-start justify-between gap-3 pb-3.5 border-b border-white/10">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-xl bg-bo3/15 border border-bo3/50 flex items-center justify-center text-bo3-hover shrink-0">
              <Sparkles class="w-5 h-5" />
            </div>
            <div class="min-w-0">
              <div class="text-[10px] font-mono uppercase tracking-widest text-bo3-light">
                EXPEDIENTE DE EQUIPAMIENTO 935 // {{ mapName || 'OPERACIÓN ACTIVA' }}
              </div>
              <h2 class="text-base sm:text-lg font-display font-bold uppercase text-white truncate">
                {{ loadout.title || `Loadout, GobbleGums y Perks — ${mapName}` }}
              </h2>
              <p v-if="loadout.subtitle" class="text-xs text-neutral-400 mt-0.5">
                {{ loadout.subtitle }}
              </p>
            </div>
          </div>

          <button
            type="button"
            title="Cerrar (Esc)"
            class="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition shrink-0"
            @click="emit('close')"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Grid 2x2 escaneable para segundo monitor -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <!-- 1. Chicles Clásicos -->
          <section
            v-if="loadout.classicGums?.length"
            class="rounded-2xl bg-obsidian/90 border border-white/10 p-4 space-y-3"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-bo3-light flex items-center gap-2">
                <Sparkles class="w-4 h-4 text-bo3-hover shrink-0" />
                <span>Chicles Clásicos (Gratis)</span>
              </h3>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-bunker text-neutral-300 border border-white/10">
                Base BO3
              </span>
            </div>

            <ul class="space-y-2.5">
              <li
                v-for="item in loadout.classicGums"
                :key="item.name"
                class="rounded-xl bg-bunker/75 border border-white/5 p-2.5 space-y-1"
              >
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="text-xs sm:text-sm font-bold text-white">{{ item.name }}</span>
                  <span
                    v-if="item.mode || item.badge"
                    class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border"
                    :class="item.mode ? modeBadgeClasses(item.mode) : 'bg-bo3/15 text-bo3-light border-bo3/40'"
                  >
                    {{ item.mode || item.badge }}
                  </span>
                </div>
                <p class="text-xs text-neutral-300 leading-relaxed">{{ item.desc }}</p>
              </li>
            </ul>
          </section>

          <!-- 2. Chicles Mega Recomendados -->
          <section
            v-if="loadout.megaGums?.length"
            class="rounded-2xl bg-obsidian/90 border border-white/10 p-4 space-y-3"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-bo3-hover flex items-center gap-2">
                <Zap class="w-4 h-4 text-bo3 shrink-0" />
                <span>Chicles Mega Recomendados</span>
              </h3>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-bo3/15 text-bo3-light border border-bo3/40">
                Opcionales
              </span>
            </div>

            <ul class="space-y-2.5">
              <li
                v-for="item in loadout.megaGums"
                :key="item.name"
                class="rounded-xl bg-bunker/75 border border-white/5 p-2.5 space-y-1"
              >
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="text-xs sm:text-sm font-bold text-white">{{ item.name }}</span>
                  <span
                    v-if="item.mode || item.badge"
                    class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border"
                    :class="item.mode ? modeBadgeClasses(item.mode) : 'bg-bo3/15 text-bo3-light border-bo3/40'"
                  >
                    {{ item.mode || item.badge }}
                  </span>
                </div>
                <p class="text-xs text-neutral-300 leading-relaxed">{{ item.desc }}</p>
              </li>
            </ul>
          </section>

          <!-- 3. Perks Prioritarios -->
          <section
            v-if="loadout.priorityPerks?.length"
            class="rounded-2xl bg-obsidian/90 border border-white/10 p-4 space-y-3"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                <Shield class="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Perks Prioritarios (Orden de Compra)</span>
              </h3>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-400/35">
                4 Ranuras Base
              </span>
            </div>

            <ol class="space-y-2.5">
              <li
                v-for="(perk, idx) in loadout.priorityPerks"
                :key="perk.name"
                class="rounded-xl bg-bunker/75 border border-white/5 p-2.5 flex items-start gap-2.5"
              >
                <span class="w-5 h-5 rounded-md bg-bo3/20 border border-bo3/50 text-bo3-light text-[11px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {{ idx + 1 }}
                </span>
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="flex flex-wrap items-center justify-between gap-1.5">
                    <span class="text-xs sm:text-sm font-bold text-white">{{ perk.name }}</span>
                    <span
                      v-if="perk.mode || perk.badge"
                      class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border"
                      :class="perk.mode ? modeBadgeClasses(perk.mode) : 'bg-bunker text-neutral-300 border-white/10'"
                    >
                      {{ perk.mode || perk.badge }}
                    </span>
                  </div>
                  <p class="text-xs text-neutral-300 leading-relaxed">{{ perk.desc }}</p>
                </div>
              </li>
            </ol>
          </section>

          <!-- 4. Consejos Tácticos (Solo / Dúo) -->
          <section
            v-if="loadout.tacticalTips?.length"
            class="rounded-2xl bg-obsidian/90 border border-white/10 p-4 space-y-3"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-xs sm:text-sm font-display font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                <Crosshair class="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Consejos Tácticos (Solo / Dúo)</span>
              </h3>
              <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/35">
                Supervivencia
              </span>
            </div>

            <ul class="space-y-2.5">
              <li
                v-for="tip in loadout.tacticalTips"
                :key="tip.name"
                class="rounded-xl bg-bunker/75 border border-white/5 p-2.5 space-y-1"
              >
                <div class="flex flex-wrap items-center justify-between gap-1.5">
                  <span class="text-xs sm:text-sm font-bold text-white">{{ tip.name }}</span>
                  <span
                    v-if="tip.mode || tip.badge"
                    class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border"
                    :class="tip.mode ? modeBadgeClasses(tip.mode) : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40'"
                  >
                    {{ tip.mode || tip.badge }}
                  </span>
                </div>
                <p class="text-xs text-neutral-300 leading-relaxed">{{ tip.desc }}</p>
              </li>
            </ul>
          </section>
        </div>

        <!-- Pie del Modal -->
        <div class="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
          <span class="text-[11px] font-mono text-neutral-500">
            Pulsa <kbd class="px-1.5 py-0.5 rounded bg-bunker border border-white/15 text-neutral-300">Esc</kbd> para volver al seguimiento de ronda
          </span>
          <button
            type="button"
            class="px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider bg-bunker hover:bg-bunkerHover text-neutral-200 hover:text-bo3-light border border-white/10 hover:border-bo3/50 transition"
            @click="emit('close')"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
