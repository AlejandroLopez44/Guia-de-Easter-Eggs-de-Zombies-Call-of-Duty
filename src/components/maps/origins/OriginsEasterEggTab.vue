<script setup>
import { computed } from 'vue'
import { ArrowRight, Check } from 'lucide-vue-next'
import {
  ORIGINS_EE_STEP2_PEDESTALS,
  ORIGINS_EE_LATER_STEPS
} from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const emit = defineEmits(['jump'])

const { state, activePlayers, isChecked, toggleCheck } = useMapProgress('origins')

const stavesDoneCount = computed(() =>
  ['up_ice', 'up_lightning', 'up_fire', 'up_wind'].filter(k => isChecked(k)).length
)

const p1 = computed(() => activePlayers.value[0] || { name: 'Jugador 1', hex: '#22d3ee' })
const p2 = computed(() => activePlayers.value[1] || { name: 'Jugador 2', hex: '#fb923c' })
</script>

<template>
  <div class="space-y-5">
    <!-- Encabezado Little Lost Girl -->
    <div class="rounded-2xl tactical-panel-accent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-accent">EXPEDIENTE PRINCIPAL • 8 FASES</div>
        <h2 class="text-lg sm:text-xl font-display font-bold uppercase text-white mt-0.5">
          Los 8 Pasos de "Little Lost Girl"
        </h2>
        <p class="text-xs text-slate-300 mt-0.5">
          Marca cada paso completado y coordina los roles con tu escuadra.
        </p>
      </div>
      <span class="px-3 py-1.5 rounded-full text-xs font-mono font-bold bg-accent/15 text-accent border border-accent/40">
        Paso 1 (Bastones): {{ stavesDoneCount }} / 4 Mejorados
      </span>
    </div>

    <!-- PASO 1 -->
    <article
      class="rounded-2xl tactical-panel p-4 sm:p-5"
      :class="stavesDoneCount === 4 ? '!border-emerald-500/45' : ''"
    >
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="text-xs font-mono font-extrabold text-accent">PASO 1</span>
          <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">
            Asegurar las llaves (Secure the Keys)
          </h3>
          <p class="text-xs text-slate-400 mt-0.5">
            Se completa automáticamente al mejorar los 4 Bastones en la pestaña Bastones.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-obsidian hover:bg-accent/20 text-accent border border-slate-700 hover:border-accent/45 transition"
          @click="emit('jump', { tab: 'tab-bastones' })"
        >
          <span>Ir a Bastones</span>
          <ArrowRight class="w-3.5 h-3.5" />
        </button>
      </div>
    </article>

    <!-- PASO 2: DIAGRAMA 4 COLUMNAS -->
    <article id="ee-step-2" class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-3.5">
      <div>
        <span class="text-xs font-mono font-extrabold text-accent">PASO 2</span>
        <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">
          Ascender de la oscuridad (Ascend from Darkness)
        </h3>
        <p class="text-xs text-slate-400 mt-0.5">
          Coloca cada bastón mejorado en el pedestal correspondiente dentro de los 3 Robots Gigantes y al fondo de la Excavación.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div
          v-for="col in ORIGINS_EE_STEP2_PEDESTALS"
          :key="col.id"
          class="rounded-xl p-3.5 border space-y-2 transition"
          :class="isChecked(col.id)
            ? 'bg-emerald-500/10 border-emerald-500/45'
            : 'bg-obsidian/80 border-slate-800'"
        >
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-display font-extrabold uppercase text-white">{{ col.title }}</span>
            <PlayerAssignBadge map-id="origins" :assign-key="col.assign" />
          </div>
          <div class="text-[11px] text-slate-400">{{ col.zone }}</div>
          <div class="text-xs font-mono font-extrabold" :style="{ color: col.color }">{{ col.staff }}</div>
          <button
            type="button"
            class="w-full py-2 rounded-lg text-xs font-bold border transition active:scale-95"
            :class="isChecked(col.id)
              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
              : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'"
            @click="toggleCheck(col.id)"
          >
            {{ isChecked(col.id) ? 'Colocado ✓' : 'Marcar colocado' }}
          </button>
        </div>
      </div>
    </article>

    <!-- PASO 3: RAIN FIRE (COORDINACIÓN) -->
    <article
      id="ee-step-3"
      class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-3.5"
      :class="isChecked('ee_3') ? '!border-emerald-500/45' : ''"
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-mono font-extrabold text-accent">PASO 3</span>
          <h3 class="text-sm sm:text-base font-display font-bold uppercase text-white">
            Llover fuego (Rain Fire) — {{ state.playerCount >= 2 ? 'Coordinación Dúo / Escuadra' : 'Ejecución Rápida Solo' }}
          </h3>
        </div>
        <div class="flex items-center gap-2">
          <PlayerAssignBadge map-id="origins" assign-key="ee_p3" />
          <button
            type="button"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition"
            :class="isChecked('ee_3')
              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
              : 'bg-obsidian border-slate-700 text-slate-200 hover:border-slate-500'"
            @click="toggleCheck('ee_3')"
          >
            <span
              class="w-4 h-4 rounded border flex items-center justify-center"
              :class="isChecked('ee_3') ? 'bg-emerald-500 border-emerald-400 text-obsidian' : 'bg-slate-900 border-slate-600'"
            >
              <Check v-if="isChecked('ee_3')" class="w-3 h-3 stroke-[3]" />
            </span>
            <span>Completado</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div class="p-3.5 rounded-xl bg-cyan-400/10 border border-cyan-400/30">
          <div class="text-xs font-mono font-extrabold text-cyan-300 mb-1">
            {{ p1.name }} — DENTRO DEL ROBOT
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">
            Cuando pasen los 3 robots a la vez, entra por el pie brillante, acércate al <strong>botón rojo</strong> y
            <template v-if="state.playerCount >= 2">haz la cuenta regresiva: <strong>"3, 2, 1, ¡YA!"</strong>.</template>
            <template v-else>púlsalo justo antes de ser expulsado (preferiblemente en Odin cerca de Gen 5).</template>
          </p>
        </div>

        <div
          class="p-3.5 rounded-xl border"
          :class="state.playerCount >= 2
            ? 'bg-orange-400/10 border-orange-400/30'
            : 'bg-amber-400/10 border-amber-400/30'"
        >
          <div
            class="text-xs font-mono font-extrabold mb-1"
            :class="state.playerCount >= 2 ? 'text-orange-300' : 'text-amber-300'"
          >
            {{ state.playerCount >= 2 ? p2.name : `${p1.name} (Al aterrizar)` }} — AFUERA DETRÁS DE GEN 5
          </div>
          <p class="text-xs text-slate-200 leading-relaxed">
            Apunta al <strong>sello agrietado</strong> fuera del mapa (detrás de Stamin-Up) y lanza el <strong>G-Strike</strong>
            {{ state.playerCount >= 2 ? 'en cuanto escuches "¡YA!".' : 'inmediatamente tras caer del robot.' }}
          </p>
        </div>
      </div>
    </article>

    <!-- PASOS 4 AL 8 -->
    <article
      v-for="st in ORIGINS_EE_LATER_STEPS"
      :id="`ee-step-${st.num}`"
      :key="st.id"
      class="rounded-2xl tactical-panel p-4 sm:p-5 transition"
      :class="isChecked(st.id) ? '!border-emerald-500/45 bg-emerald-500/5' : ''"
    >
      <div class="flex flex-wrap items-start justify-between gap-3">
        <button
          type="button"
          class="flex items-start gap-3 text-left flex-1 min-w-[220px]"
          @click="toggleCheck(st.id)"
        >
          <span
            class="mt-1 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition"
            :class="isChecked(st.id)
              ? 'bg-emerald-500 border-emerald-400 text-obsidian'
              : 'bg-slate-900 border-slate-600'"
          >
            <Check v-if="isChecked(st.id)" class="w-3.5 h-3.5 stroke-[3]" />
          </span>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-mono font-extrabold text-accent">PASO {{ st.num }}</span>
              <h3
                class="text-sm sm:text-base font-display font-bold uppercase"
                :class="isChecked(st.id) ? 'step-done-text' : 'text-white'"
              >
                {{ st.title }}
              </h3>
            </div>
            <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">{{ st.desc }}</p>
          </div>
        </button>

        <PlayerAssignBadge map-id="origins" :assign-key="st.assign" />
      </div>
    </article>
  </div>
</template>
