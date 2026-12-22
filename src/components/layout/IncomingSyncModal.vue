<script setup>
import { X, Link2, AlertTriangle, ArrowRight, Users, CheckCircle2 } from '@lucide/vue'

/** @typedef {import('@/types/hub').SyncPreviewResult} SyncPreviewResult */

defineProps({
  open: {
    type: Boolean,
    default: false
  },
  mapName: {
    type: String,
    default: ''
  },
  /** @type {import('vue').PropType<SyncPreviewResult|null>} */
  preview: {
    type: Object,
    default: null
  },
  localSnapshot: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['confirm', 'dismiss'])
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open && preview"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      @click.self="emit('dismiss')"
    >
      <div class="w-full max-w-xl rounded-2xl tactical-panel-accent p-5 sm:p-6 space-y-5">
        <!-- Cabecera -->
        <div class="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
          <div class="flex items-center gap-2.5">
            <div
              class="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
              :class="preview.valid
                ? 'bg-bo3/15 border-bo3/50 text-bo3-hover'
                : 'bg-rose-500/15 border-rose-500/45 text-rose-300'"
            >
              <Link2 v-if="preview.valid" class="w-5 h-5" />
              <AlertTriangle v-else class="w-5 h-5" />
            </div>
            <div>
              <div class="text-[10px] font-mono uppercase tracking-widest text-bo3-light">
                TRANSMISIÓN TÁCTICA ENTRANTE // {{ mapName }}
              </div>
              <h3 class="text-base sm:text-lg font-display font-bold uppercase text-white">
                {{ preview.valid ? 'Enlace de Partida Detectado' : 'Enlace de Sincronización Inválido' }}
              </h3>
            </div>
          </div>

          <button
            type="button"
            title="Cerrar (Esc)"
            class="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition"
            @click="emit('dismiss')"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- CASO 1: Enlace Válido — Comparativa Local vs Entrante -->
        <template v-if="preview.valid">
          <p class="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Revisa la comparativa antes de aplicar el enlace recibido. Si confirmas, se actualizarán los pasos, puzzles y escuadra de <strong class="text-white">{{ mapName }}</strong> en este navegador:
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
            <!-- Tarjeta 1: Tu progreso local actual -->
            <div class="rounded-2xl bg-obsidian/90 border border-white/10 p-4 space-y-3">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                Tu progreso local actual
              </div>

              <div class="space-y-1.5">
                <div class="flex items-baseline justify-between">
                  <span class="text-2xl font-mono font-extrabold text-neutral-200">{{ localSnapshot.pct }}%</span>
                  <span class="text-xs font-mono text-neutral-400">
                    {{ localSnapshot.checkedCount }} / {{ localSnapshot.totalSteps }} pasos
                  </span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-bunker overflow-hidden border border-white/10">
                  <div
                    class="h-full rounded-full bg-neutral-400 transition-all"
                    :style="{ width: `${localSnapshot.pct}%` }"
                  />
                </div>
              </div>

              <div class="pt-2 border-t border-white/10 space-y-1.5">
                <div class="text-[11px] font-mono text-neutral-400 flex items-center gap-1.5">
                  <Users class="w-3.5 h-3.5 text-neutral-400" />
                  <span>Escuadra ({{ localSnapshot.playerCount }}J):</span>
                </div>
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="(pName, idx) in localSnapshot.players"
                    :key="`loc-${idx}`"
                    class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-bunker text-neutral-300 border border-white/10"
                  >
                    {{ pName }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Tarjeta 2: Partida recibida en el enlace -->
            <div class="rounded-2xl bg-obsidian/95 border border-bo3/55 p-4 space-y-3 shadow-[0_0_18px_-6px_rgb(var(--bo3-rgb)/0.35)]">
              <div class="text-[10px] font-mono font-bold uppercase tracking-wider text-bo3-light flex items-center justify-between">
                <span>Partida recibida en enlace</span>
                <ArrowRight class="w-3.5 h-3.5 text-bo3-hover" />
              </div>

              <div class="space-y-1.5">
                <div class="flex items-baseline justify-between">
                  <span class="text-2xl font-mono font-extrabold text-bo3-light">{{ preview.pct }}%</span>
                  <span class="text-xs font-mono text-neutral-300">
                    {{ preview.checkedCount }} / {{ preview.totalSteps }} pasos
                  </span>
                </div>
                <div class="w-full h-1.5 rounded-full bg-bunker overflow-hidden border border-white/10">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-bo3 via-bo3-hover to-bo3-light transition-all"
                    :style="{ width: `${preview.pct}%` }"
                  />
                </div>
              </div>

              <div class="pt-2 border-t border-white/10 space-y-1.5">
                <div class="text-[11px] font-mono text-neutral-300 flex items-center gap-1.5">
                  <Users class="w-3.5 h-3.5 text-bo3-hover" />
                  <span>Escuadra ({{ preview.playerCount }}J):</span>
                </div>
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="(pName, idx) in preview.players"
                    :key="`inc-${idx}`"
                    class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-bo3/15 text-bo3-light border border-bo3/40"
                  >
                    {{ pName }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-white/10">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-xs font-semibold bg-bunker hover:bg-bunkerHover text-neutral-300 hover:text-white border border-white/10 transition"
              @click="emit('dismiss')"
            >
              Descartar
            </button>
            <button
              type="button"
              class="bo3-btn-primary px-4 py-2 rounded-xl text-xs font-display uppercase tracking-wider inline-flex items-center gap-1.5 transition active:scale-95"
              @click="emit('confirm')"
            >
              <CheckCircle2 class="w-4 h-4" />
              <span>Sobrescribir y cargar partida</span>
            </button>
          </div>
        </template>

        <!-- CASO 2: Enlace Inválido o de otro mapa -->
        <template v-else>
          <div class="rounded-xl bg-rose-500/10 border border-rose-500/35 p-4 space-y-2">
            <div class="text-xs font-bold text-rose-300 uppercase font-display tracking-wide">
              No se aplicó ningún cambio a tus datos locales
            </div>
            <p class="text-xs sm:text-sm text-neutral-200 leading-relaxed">
              {{ preview.error || 'El código de sincronización del enlace está incompleto o es inválido.' }}
            </p>
          </div>

          <div class="flex items-center justify-end pt-2 border-t border-white/10">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider bg-bunker hover:bg-bunkerHover text-neutral-200 border border-white/10 hover:border-bo3/45 transition"
              @click="emit('dismiss')"
            >
              Cerrar
            </button>
          </div>
        </template>
      </div>
    </div>
  </Teleport>
</template>
