<script setup>
import { ref, computed } from 'vue'
import {
  ArrowLeft,
  Users,
  Share2,
  RotateCcw,
  Compass,
  Wrench,
  Zap,
  Skull,
  Map as MapIcon,
  ListChecks,
  ShieldAlert
} from 'lucide-vue-next'
import { useMapProgress } from '@/composables/useMapProgress'
import SyncProgressModal from './SyncProgressModal.vue'
import ResetMapModal from './ResetMapModal.vue'

const props = defineProps({
  mapId: {
    type: String,
    required: true
  },
  activeTab: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['select-tab'])

const {
  mapMeta,
  state,
  activePlayers,
  globalProgress,
  getTabProgress,
  setPlayerCount,
  updatePlayerName,
  resetMapProgress
} = useMapProgress(props.mapId)

const showSyncModal = ref(false)
const showResetModal = ref(false)
const showPlayersDrawer = ref(false)

const iconComponents = {
  Compass,
  Wrench,
  Zap,
  Skull,
  Map: MapIcon,
  ListChecks,
  ShieldAlert
}

const tabsWithProgress = computed(() =>
  (mapMeta?.tabs || []).map(tab => ({
    ...tab,
    iconComp: iconComponents[tab.icon] || Compass,
    progress: getTabProgress(tab.id)
  }))
)

function handleConfirmReset(keepPlayers) {
  resetMapProgress(keepPlayers)
  showResetModal.value = false
}

function handleTabClick(tabId) {
  emit('select-tab', tabId)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-[#08090c]/95 backdrop-blur-md shadow-xl shadow-black/60">
    <!-- Línea superior naranja sutil HUD BO3 -->
    <div class="h-0.5 w-full bg-gradient-to-r from-[#ff6a00] via-[#ff8c1a]/70 to-transparent" />

    <div class="max-w-7xl mx-auto px-3 sm:px-5 pt-2.5 pb-2">
      <!-- Fila 1: Hub + Mapa & Progreso Global + Jugadores + Utilidades -->
      <div class="flex flex-wrap items-center justify-between gap-2.5 mb-2">
        <!-- Izquierda: Volver al Hub + Título + Barra Global -->
        <div class="flex items-center gap-2.5 min-w-[250px] flex-1">
          <RouterLink
            to="/"
            title="Volver al Aether Tactical Hub"
            class="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider bg-bunker hover:bg-bunkerHover text-neutral-300 hover:text-[#ffb347] border border-white/10 hover:border-[#ff6a00]/55 transition shrink-0"
          >
            <ArrowLeft class="w-4 h-4 text-[#ff8c1a]" />
            <span class="hidden sm:inline">Hub</span>
          </RouterLink>

          <div class="flex-1 max-w-md min-w-0">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <h1 class="text-sm sm:text-base font-display font-bold tracking-wider text-white uppercase truncate">
                  {{ mapMeta?.name }}
                </h1>
                <span class="hidden md:inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#ff6a00]/15 text-[#ffb347] border border-[#ff6a00]/40 truncate">
                  {{ mapMeta?.easterEggName }}
                </span>
              </div>
              <span class="text-xs font-mono font-bold text-[#ffb347] shrink-0">
                {{ globalProgress.pct }}%
                <span class="text-neutral-400 font-normal">({{ globalProgress.done }}/{{ globalProgress.total }})</span>
              </span>
            </div>

            <!-- Barra de progreso global Naranja BO3 -->
            <div class="w-full h-2 bg-[#14171f] rounded-full overflow-hidden border border-white/10 mt-1">
              <div
                class="h-full rounded-full transition-all duration-300"
                :class="globalProgress.pct === 100
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-r from-[#ff6a00] via-[#ff8c1a] to-[#ffb347]'"
                :style="{ width: `${globalProgress.pct}%` }"
              />
            </div>
          </div>
        </div>

        <!-- Derecha: Selector 1-4 Jugadores + Acciones -->
        <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <!-- Selector compacto 1-4J en Desktop -->
          <div class="hidden xl:flex items-center gap-1.5">
            <div class="inline-flex items-center rounded-xl bg-bunker border border-white/10 p-0.5" title="Número de jugadores en la partida">
              <button
                v-for="n in [1, 2, 3, 4]"
                :key="n"
                type="button"
                class="px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition"
                :class="state.playerCount === n
                  ? 'bg-[#ff6a00]/20 text-[#ffb347] border border-[#ff6a00]/55'
                  : 'text-neutral-400 hover:text-white'"
                @click="setPlayerCount(n)"
              >
                {{ n }}J
              </button>
            </div>

            <!-- Chips de nombres editables (Desktop XL) -->
            <div
              v-for="p in activePlayers"
              :key="p.id"
              class="flex items-center gap-1.5 px-2 py-1 rounded-xl border"
              :style="{
                backgroundColor: `${p.hex}14`,
                borderColor: `${p.hex}45`
              }"
            >
              <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: p.hex }" />
              <input
                type="text"
                maxlength="14"
                :value="p.name"
                :aria-label="`Nombre ${p.id}`"
                class="bg-transparent text-xs font-bold w-20 focus:outline-none focus:bg-black/70 rounded px-1"
                :style="{ color: p.hex }"
                @input="updatePlayerName(p.id, $event.target.value)"
              />
            </div>
          </div>

          <!-- Botón desplegable de Jugadores para pantallas < XL -->
          <button
            type="button"
            class="xl:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-bunker hover:bg-bunkerHover text-neutral-200 border border-white/10 hover:border-[#ff6a00]/50 transition"
            @click="showPlayersDrawer = !showPlayersDrawer"
          >
            <Users class="w-3.5 h-3.5 text-[#ff8c1a]" />
            <span class="font-mono font-bold text-[#ffb347]">{{ state.playerCount }}J</span>
            <span class="hidden sm:inline text-neutral-400">Escuadra</span>
          </button>

          <!-- Slot opcional -->
          <slot name="extra-actions" />

          <!-- Exportar / Importar progreso -->
          <button
            type="button"
            title="Exportar o importar progreso (Sincronización Dúo/PC)"
            class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-bunker hover:bg-bunkerHover text-neutral-300 hover:text-[#ffb347] border border-white/10 hover:border-[#ff6a00]/50 transition active:scale-95"
            @click="showSyncModal = true"
          >
            <Share2 class="w-3.5 h-3.5 text-[#ff8c1a]" />
            <span class="hidden sm:inline">Sync</span>
          </button>

          <!-- Reiniciar solo este mapa -->
          <button
            type="button"
            title="Reiniciar progreso de este mapa"
            class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition active:scale-95"
            @click="showResetModal = true"
          >
            <RotateCcw class="w-3.5 h-3.5" />
            <span class="hidden md:inline">Reiniciar</span>
          </button>
        </div>
      </div>

      <!-- Panel colapsable de Jugadores (1-4) en Tablet / Móvil -->
      <div
        v-if="showPlayersDrawer"
        class="xl:hidden mb-2 p-2.5 rounded-xl bg-bunker border border-white/10 flex flex-wrap items-center gap-2"
      >
        <div class="inline-flex items-center rounded-lg bg-obsidian border border-white/10 p-0.5">
          <button
            v-for="n in [1, 2, 3, 4]"
            :key="n"
            type="button"
            class="px-2.5 py-1 rounded-md text-xs font-mono font-bold transition"
            :class="state.playerCount === n
              ? 'bg-[#ff6a00]/20 text-[#ffb347] border border-[#ff6a00]/55'
              : 'text-neutral-400 hover:text-white'"
            @click="setPlayerCount(n)"
          >
            {{ n }}J
          </button>
        </div>

        <div
          v-for="p in activePlayers"
          :key="p.id"
          class="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border"
          :style="{
            backgroundColor: `${p.hex}14`,
            borderColor: `${p.hex}45`
          }"
        >
          <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: p.hex }" />
          <input
            type="text"
            maxlength="14"
            :value="p.name"
            class="bg-transparent text-xs font-bold w-24 focus:outline-none focus:bg-black/70 rounded px-1"
            :style="{ color: p.hex }"
            @input="updatePlayerName(p.id, $event.target.value)"
          />
        </div>
      </div>

      <!-- Fila 2: Navegación de Pestañas Fijas Estilo BO3 -->
      <nav aria-label="Navegación del mapa" class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
        <button
          v-for="tab in tabsWithProgress"
          :key="tab.id"
          type="button"
          class="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition active:scale-95"
          :class="activeTab === tab.id
            ? 'bg-[#ff6a00]/18 text-[#ffb347] border-[#ff6a00]/65 shadow-[0_0_16px_-4px_rgba(255,106,0,0.35)]'
            : 'bg-bunker/90 text-neutral-400 border-white/10 hover:text-white hover:border-white/25'"
          @click="handleTabClick(tab.id)"
        >
          <component :is="tab.iconComp" class="w-4 h-4 shrink-0" :class="activeTab === tab.id ? 'text-[#ff8c1a]' : ''" />
          <span>{{ tab.label }}</span>
          <span
            v-if="tab.progress"
            class="ml-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold"
            :class="tab.progress.done === tab.progress.total
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
              : activeTab === tab.id
                ? 'bg-black/60 text-[#ffb347] border border-[#ff6a00]/40'
                : 'bg-obsidian text-neutral-300 border border-white/10'"
          >
            {{ tab.progress.done }}/{{ tab.progress.total }}
          </span>
        </button>
      </nav>
    </div>

    <!-- Modales de Sincronización y Reinicio -->
    <SyncProgressModal
      :open="showSyncModal"
      :map-id="mapId"
      @close="showSyncModal = false"
    />
    <ResetMapModal
      :open="showResetModal"
      :map-name="mapMeta?.name"
      @close="showResetModal = false"
      @confirm="handleConfirmReset"
    />
  </header>
</template>
