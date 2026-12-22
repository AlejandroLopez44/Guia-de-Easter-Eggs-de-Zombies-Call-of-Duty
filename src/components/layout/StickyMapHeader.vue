<script setup>
import { ref, computed } from 'vue'
import {
  ArrowLeft,
  Users,
  Share2,
  RotateCcw,
  Compass,
  Sparkles,
  Keyboard
} from '@lucide/vue'
import { useMapProgress } from '@/composables/useMapProgress'
import { useUrlSyncImport } from '@/composables/useUrlSyncImport'
import { useMapShortcuts } from '@/composables/useMapShortcuts'
import GobbleGumLoadoutModal from '@/components/maps/shared/GobbleGumLoadoutModal.vue'
import SyncProgressModal from './SyncProgressModal.vue'
import IncomingSyncModal from './IncomingSyncModal.vue'
import ResetMapModal from './ResetMapModal.vue'
import KeyboardShortcutsModal from './KeyboardShortcutsModal.vue'

/** @typedef {import('@/types/hub').MapLoadoutConfig} MapLoadoutConfig */

const props = defineProps({
  mapId: {
    type: String,
    required: true
  },
  activeTab: {
    type: String,
    required: true
  },
  /** @type {import('vue').PropType<MapLoadoutConfig|null>} */
  loadout: {
    type: Object,
    default: null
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

const {
  showIncomingSyncModal,
  incomingPreview,
  localSnapshot,
  confirmIncomingSync,
  dismissIncomingSync
} = useUrlSyncImport(props.mapId)

const showLoadoutModal = ref(false)
const showSyncModal = ref(false)
const showResetModal = ref(false)
const showShortcutsModal = ref(false)
const showPlayersDrawer = ref(false)

function resolveTabIcon(icon) {
  if (icon && (typeof icon === 'object' || typeof icon === 'function')) {
    return icon
  }
  return Compass
}

const tabsWithProgress = computed(() =>
  (mapMeta?.tabs || []).map((tab, index) => ({
    ...tab,
    shortcutNumber: index < 5 ? index + 1 : null,
    iconComp: resolveTabIcon(tab.icon),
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

function hasBlockingModal() {
  return Boolean(
    showIncomingSyncModal.value ||
    showLoadoutModal.value ||
    showSyncModal.value ||
    showResetModal.value ||
    showShortcutsModal.value
  )
}

function closeTopOverlay() {
  if (showIncomingSyncModal.value) {
    dismissIncomingSync()
    return true
  }
  if (showShortcutsModal.value) {
    showShortcutsModal.value = false
    return true
  }
  if (showLoadoutModal.value) {
    showLoadoutModal.value = false
    return true
  }
  if (showSyncModal.value) {
    showSyncModal.value = false
    return true
  }
  if (showResetModal.value) {
    showResetModal.value = false
    return true
  }
  if (showPlayersDrawer.value) {
    showPlayersDrawer.value = false
    return true
  }
  return false
}

useMapShortcuts({
  getTabs: () => mapMeta?.tabs || [],
  onSelectTab: handleTabClick,
  hasBlockingModal,
  isShortcutsOpen: () => showShortcutsModal.value,
  toggleShortcuts: () => {
    showShortcutsModal.value = !showShortcutsModal.value
  },
  closeTopOverlay
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-obsidian/95 backdrop-blur-md shadow-xl shadow-black/60">
    <!-- Línea superior naranja sutil HUD BO3 -->
    <div class="h-0.5 w-full bg-gradient-to-r from-bo3 via-bo3-hover/70 to-transparent" />

    <div class="max-w-7xl mx-auto px-3 sm:px-5 pt-2.5 pb-2">
      <!-- Fila 1: Hub + Mapa & Progreso Global + Jugadores + Utilidades -->
      <div class="flex flex-wrap items-center justify-between gap-2.5 mb-2">
        <!-- Izquierda: Volver al Hub + Título + Barra Global -->
        <div class="flex items-center gap-2.5 min-w-[250px] flex-1">
          <RouterLink
            to="/"
            title="Volver al Aether Tactical Hub"
            class="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-display font-bold uppercase tracking-wider bg-bunker hover:bg-bunkerHover text-neutral-300 hover:text-bo3-light border border-white/10 hover:border-bo3/55 transition shrink-0"
          >
            <ArrowLeft class="w-4 h-4 text-bo3-hover" />
            <span class="hidden sm:inline">Hub</span>
          </RouterLink>

          <div class="flex-1 max-w-md min-w-0">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <h1 class="text-sm sm:text-base font-display font-bold tracking-wider text-white uppercase truncate">
                  {{ mapMeta?.name }}
                </h1>
                <span class="hidden md:inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-bo3/15 text-bo3-light border border-bo3/40 truncate">
                  {{ mapMeta?.easterEggName }}
                </span>
              </div>
              <span class="text-xs font-mono font-bold text-bo3-light shrink-0">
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
                  : 'bg-gradient-to-r from-bo3 via-bo3-hover to-bo3-light'"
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
                  ? 'bg-bo3/20 text-bo3-light border border-bo3/55'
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
            class="xl:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-bunker hover:bg-bunkerHover text-neutral-200 border border-white/10 hover:border-bo3/50 transition"
            @click="showPlayersDrawer = !showPlayersDrawer"
          >
            <Users class="w-3.5 h-3.5 text-bo3-hover" />
            <span class="font-mono font-bold text-bo3-light">{{ state.playerCount }}J</span>
            <span class="hidden sm:inline text-neutral-400">Escuadra</span>
          </button>

          <!-- Botón unificado de Loadout / Chicles -->
          <button
            v-if="loadout"
            type="button"
            title="Ver Loadout recomendado, GobbleGums, Perks y consejos Solo/Dúo"
            class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-bo3/15 hover:bg-bo3/25 text-bo3-light border border-bo3/45 transition active:scale-95"
            @click="showLoadoutModal = true"
          >
            <Sparkles class="w-3.5 h-3.5 text-bo3-hover" />
            <span class="hidden sm:inline">Loadout / Chicles</span>
          </button>

          <!-- Slot opcional para acciones adicionales específicas -->
          <slot name="extra-actions" />

          <!-- Exportar / Importar progreso -->
          <button
            type="button"
            title="Compartir enlace de partida o código ATH1 (Sincronización Dúo/PC)"
            class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-bunker hover:bg-bunkerHover text-neutral-300 hover:text-bo3-light border border-white/10 hover:border-bo3/50 transition active:scale-95"
            @click="showSyncModal = true"
          >
            <Share2 class="w-3.5 h-3.5 text-bo3-hover" />
            <span class="hidden sm:inline">Sync</span>
          </button>

          <!-- Atajos de teclado para segundo monitor (Escritorio lg+) -->
          <button
            type="button"
            title="Atajos de teclado para segundo monitor (?)"
            aria-label="Atajos de teclado"
            class="hidden lg:inline-flex items-center gap-1 px-2 py-1.5 rounded-xl text-xs font-mono font-semibold bg-bunker hover:bg-bunkerHover text-neutral-300 hover:text-bo3-light border border-white/10 hover:border-bo3/50 transition active:scale-95"
            @click="showShortcutsModal = true"
          >
            <Keyboard class="w-3.5 h-3.5 text-bo3-hover" />
            <span class="text-[11px] text-neutral-400">?</span>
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
              ? 'bg-bo3/20 text-bo3-light border border-bo3/55'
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
            ? 'bg-bo3/20 text-bo3-light border-bo3/65 shadow-[0_0_16px_-4px_rgb(var(--bo3-rgb)/0.35)]'
            : 'bg-bunker/90 text-neutral-400 border-white/10 hover:text-white hover:border-white/25'"
          @click="handleTabClick(tab.id)"
        >
          <kbd
            v-if="tab.shortcutNumber"
            class="hidden lg:inline-flex items-center justify-center min-w-[17px] h-[17px] px-1 rounded text-[10px] font-mono font-bold border"
            :class="activeTab === tab.id
              ? 'bg-black/60 text-bo3-light border-bo3/45'
              : 'bg-obsidian/90 text-neutral-500 border-white/10'"
          >
            {{ tab.shortcutNumber }}
          </kbd>
          <component :is="tab.iconComp" class="w-4 h-4 shrink-0" :class="activeTab === tab.id ? 'text-bo3-hover' : ''" />
          <span>{{ tab.label }}</span>
          <span
            v-if="tab.progress"
            class="ml-0.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold"
            :class="tab.progress.done === tab.progress.total
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/35'
              : activeTab === tab.id
                ? 'bg-black/60 text-bo3-light border border-bo3/40'
                : 'bg-obsidian text-neutral-300 border border-white/10'"
          >
            {{ tab.progress.done }}/{{ tab.progress.total }}
          </span>
        </button>
      </nav>
    </div>

    <!-- Modales de Equipamiento, Sincronización, URL Entrante, Atajos y Reinicio -->
    <GobbleGumLoadoutModal
      :open="showLoadoutModal"
      :map-name="mapMeta?.name"
      :loadout="loadout"
      @close="showLoadoutModal = false"
    />
    <SyncProgressModal
      :open="showSyncModal"
      :map-id="mapId"
      @close="showSyncModal = false"
    />
    <IncomingSyncModal
      :open="showIncomingSyncModal"
      :map-name="mapMeta?.name"
      :preview="incomingPreview"
      :local-snapshot="localSnapshot"
      @confirm="confirmIncomingSync"
      @dismiss="dismissIncomingSync"
    />
    <KeyboardShortcutsModal
      :open="showShortcutsModal"
      :map-name="mapMeta?.name"
      @close="showShortcutsModal = false"
    />
    <ResetMapModal
      :open="showResetModal"
      :map-name="mapMeta?.name"
      @close="showResetModal = false"
      @confirm="handleConfirmReset"
    />
  </header>
</template>
