<script setup>
import { Check } from 'lucide-vue-next'
import {
  ORIGINS_GENERATORS,
  ORIGINS_SHIELD_PARTS,
  ORIGINS_DRONE_PARTS,
  ORIGINS_GRAMOPHONE_PARTS,
  ORIGINS_SOUL_BOXES,
  ORIGINS_SOUL_FIST,
  ORIGINS_GSTRIKES_STEPS,
  ORIGINS_STAVES_PARTS
} from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const { isChecked, toggleCheck } = useMapProgress('origins')
</script>

<template>
  <div class="space-y-6">
    <!-- 1. GENERADORES 1-6 -->
    <section id="sec-gens" class="rounded-2xl tactical-panel p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <h2 class="text-sm sm:text-base font-display font-bold uppercase tracking-wide text-white flex items-center gap-2">
          <span class="text-accent">⚡</span>
          <span>Generadores de Conversión 115 (1 al 6)</span>
        </h2>
        <span class="text-xs font-mono text-slate-400">Activar los 6 desbloquea Pack-a-Punch</span>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <button
          v-for="g in ORIGINS_GENERATORS"
          :key="g.id"
          type="button"
          class="p-3.5 rounded-xl border text-left transition active:scale-95"
          :class="isChecked(g.id)
            ? 'bg-emerald-500/15 border-emerald-400/55 text-emerald-200 shadow-md shadow-emerald-500/10'
            : 'bg-obsidian/80 border-slate-800 hover:border-slate-600 text-slate-300'"
          @click="toggleCheck(g.id)"
        >
          <div class="flex items-center justify-between mb-1.5">
            <span class="text-xs font-mono font-bold uppercase">GEN {{ g.num }}</span>
            <span
              class="w-2.5 h-2.5 rounded-full transition"
              :class="isChecked(g.id) ? 'bg-emerald-400 shadow-[0_0_9px_#34d399]' : 'bg-slate-700'"
            />
          </div>
          <div class="text-xs font-bold text-white truncate">{{ g.name }}</div>
          <div class="text-[11px] text-slate-400 truncate mt-0.5">{{ g.perk }}</div>
        </button>
      </div>
    </section>

    <!-- 2. ARMABLES ESENCIALES -->
    <section id="sec-craft" class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <!-- Escudo Zombie -->
      <div class="rounded-2xl tactical-panel p-4 space-y-2.5">
        <h3 class="text-sm font-display font-bold uppercase text-white flex items-center justify-between">
          <span>🛡️ Escudo Zombie</span>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-obsidian text-slate-300 border border-slate-800">3 piezas</span>
        </h3>
        <button
          v-for="item in ORIGINS_SHIELD_PARTS"
          :key="item.id"
          type="button"
          class="w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
          :class="isChecked(item.id)
            ? 'border-emerald-500/35 bg-emerald-500/8'
            : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
          @click="toggleCheck(item.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isChecked(item.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(item.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <div class="leading-snug">
            <div class="text-xs font-semibold" :class="isChecked(item.id) ? 'step-done-text' : 'text-slate-100'">
              {{ item.label }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ item.sub }}</div>
          </div>
        </button>
      </div>

      <!-- Dron de Maxis -->
      <div class="rounded-2xl tactical-panel p-4 space-y-2.5">
        <h3 class="text-sm font-display font-bold uppercase text-white flex items-center justify-between">
          <span>🚁 Dron de Maxis</span>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">Obligatorio EE</span>
        </h3>
        <button
          v-for="item in ORIGINS_DRONE_PARTS"
          :key="item.id"
          type="button"
          class="w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
          :class="isChecked(item.id)
            ? 'border-emerald-500/35 bg-emerald-500/8'
            : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
          @click="toggleCheck(item.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isChecked(item.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(item.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <div class="leading-snug">
            <div class="text-xs font-semibold" :class="isChecked(item.id) ? 'step-done-text' : 'text-slate-100'">
              {{ item.label }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ item.sub }}</div>
          </div>
        </button>
      </div>

      <!-- Gramófono y Disco Negro -->
      <div class="rounded-2xl tactical-panel p-4 space-y-2.5">
        <h3 class="text-sm font-display font-bold uppercase text-white flex items-center justify-between">
          <span>📀 Gramófono y Disco Negro</span>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30">Abre Túneles</span>
        </h3>
        <button
          v-for="item in ORIGINS_GRAMOPHONE_PARTS"
          :key="item.id"
          type="button"
          class="w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
          :class="isChecked(item.id)
            ? 'border-emerald-500/35 bg-emerald-500/8'
            : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
          @click="toggleCheck(item.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isChecked(item.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(item.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <div class="leading-snug">
            <div class="text-xs font-semibold" :class="isChecked(item.id) ? 'step-done-text' : 'text-slate-100'">
              {{ item.label }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ item.sub }}</div>
          </div>
        </button>

        <div class="p-2.5 rounded-xl bg-obsidian/80 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
          <strong class="text-accent">Tip:</strong> Recoge el Gramófono tras abrir los portales del Crazy Place; nunca lo dejes olvidado abajo.
        </div>
      </div>
    </section>

    <!-- 3. CAJAS DE ALMAS Y G-STRIKES -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- 4 Cajas de Almas -->
      <section id="sec-boxes" class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="text-sm font-display font-bold uppercase text-white">👊 4 Cajas de Almas (Puño de Una Pulgada)</h3>
          <span class="text-[11px] font-mono text-amber-300 font-bold">¡Evita pisada del Robot!</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            v-for="box in ORIGINS_SOUL_BOXES"
            :key="box.id"
            type="button"
            class="flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
            :class="isChecked(box.id)
              ? 'border-emerald-500/35 bg-emerald-500/8'
              : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
            @click="toggleCheck(box.id)"
          >
            <span
              class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
              :class="isChecked(box.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
            >
              <Check v-if="isChecked(box.id)" class="w-3 h-3 stroke-[3]" />
            </span>
            <div class="leading-snug">
              <div class="text-xs font-semibold" :class="isChecked(box.id) ? 'step-done-text' : 'text-slate-100'">
                {{ box.label }}
              </div>
              <div class="text-[11px] text-slate-400 mt-0.5">{{ box.sub }}</div>
            </div>
          </button>
        </div>

        <button
          type="button"
          class="w-full flex items-start gap-2.5 p-3 rounded-xl border text-left transition"
          :class="isChecked(ORIGINS_SOUL_FIST.id)
            ? 'border-emerald-500/35 bg-emerald-500/8'
            : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
          @click="toggleCheck(ORIGINS_SOUL_FIST.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isChecked(ORIGINS_SOUL_FIST.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(ORIGINS_SOUL_FIST.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <div class="leading-snug">
            <div class="text-xs font-semibold" :class="isChecked(ORIGINS_SOUL_FIST.id) ? 'step-done-text' : 'text-slate-100'">
              {{ ORIGINS_SOUL_FIST.label }}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5">{{ ORIGINS_SOUL_FIST.sub }}</div>
          </div>
        </button>
      </section>

      <!-- G-Strikes -->
      <section id="sec-gstrikes" class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 class="text-sm font-display font-bold uppercase text-white">💣 G-Strikes (Tablilla — Paso a Paso)</h3>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
            Obligatorio Paso 3
          </span>
        </div>

        <button
          v-for="gs in ORIGINS_GSTRIKES_STEPS"
          :key="gs.id"
          type="button"
          class="w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
          :class="isChecked(gs.id)
            ? 'border-emerald-500/35 bg-emerald-500/8'
            : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
          @click="toggleCheck(gs.id)"
        >
          <span
            class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
            :class="isChecked(gs.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(gs.id)" class="w-3 h-3 stroke-[3]" />
          </span>
          <div class="leading-snug">
            <div class="text-xs font-semibold" :class="isChecked(gs.id) ? 'step-done-text' : 'text-slate-100'">
              {{ gs.label }}
            </div>
            <div v-if="gs.sub" class="text-[11px] text-slate-400 mt-0.5">{{ gs.sub }}</div>
          </div>
        </button>
      </section>
    </div>

    <!-- 4. DISCOS Y PIEZAS DE LOS 4 BASTONES -->
    <section id="sec-staves-parts" class="space-y-3">
      <h2 class="text-sm sm:text-base font-display font-bold uppercase tracking-wide text-white flex items-center gap-2">
        <span class="text-accent">💎</span>
        <span>Discos, Piezas y Gemas de los 4 Bastones</span>
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <div
          v-for="staff in ORIGINS_STAVES_PARTS"
          :key="staff.id"
          class="rounded-2xl tactical-panel p-4 space-y-2.5"
          :style="{ borderColor: `${staff.color}55` }"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <h3 class="text-sm font-display font-bold uppercase" :style="{ color: staff.color }">
              {{ staff.title }}
            </h3>
            <PlayerAssignBadge map-id="origins" :assign-key="staff.assignKey" />
          </div>

          <button
            v-for="part in staff.parts"
            :key="part.id"
            type="button"
            class="w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition"
            :class="isChecked(part.id)
              ? 'border-emerald-500/35 bg-emerald-500/8'
              : 'border-slate-800/90 bg-obsidian/65 hover:bg-slate-900'"
            @click="toggleCheck(part.id)"
          >
            <span
              class="mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0"
              :class="isChecked(part.id) ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
            >
              <Check v-if="isChecked(part.id)" class="w-3 h-3 stroke-[3]" />
            </span>
            <div class="leading-snug">
              <div class="text-xs font-semibold" :class="isChecked(part.id) ? 'step-done-text' : 'text-slate-100'">
                {{ part.label }}
              </div>
              <div class="text-[11px] text-slate-400 mt-0.5">{{ part.sub }}</div>
            </div>
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
