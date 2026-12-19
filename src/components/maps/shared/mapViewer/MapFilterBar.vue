<script setup>
import { Layers, Crosshair, Eye } from '@lucide/vue'

const isDev = import.meta.env.DEV

defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  levels: {
    type: Array,
    required: true
  },
  activeLevelId: {
    type: String,
    required: true
  },
  levelPinCounts: {
    type: Object,
    required: true
  },
  categories: {
    type: Array,
    required: true
  },
  activeCategoryId: {
    type: String,
    required: true
  },
  availableGroups: {
    type: Array,
    default: () => []
  },
  activeSubGroup: {
    type: String,
    default: 'all'
  },
  currentCategoryLabel: {
    type: String,
    default: ''
  },
  devCoordsActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select-level', 'select-category', 'select-subgroup', 'toggle-dev-coords'])
</script>

<template>
  <div class="space-y-4">
    <!-- CABECERA: Título + Selector de Nivel/Subzona -->
    <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
      <div>
        <div class="text-[10px] font-mono uppercase tracking-widest text-bo3-hover flex items-center gap-1.5">
          <Crosshair class="w-3.5 h-3.5 text-bo3" />
          <span>PLANO ARQUITECTÓNICO 2D • VISTA CENITAL TÁCTICA</span>
        </div>
        <h2 class="text-base sm:text-lg font-display font-bold uppercase tracking-wide text-white mt-0.5">
          {{ title }}
        </h2>
        <p class="text-xs text-neutral-400">{{ subtitle }}</p>
      </div>

      <!-- Selector de Nivel / Vista -->
      <div v-if="levels.length > 1" class="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-obsidian border border-white/10">
        <button
          v-for="lvl in levels"
          :key="lvl.id"
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-display font-bold uppercase tracking-wide transition flex items-center gap-1.5"
          :class="activeLevelId === lvl.id
            ? 'bg-bo3/20 text-bo3-light border border-bo3/60 shadow-sm'
            : 'text-neutral-400 hover:text-white'"
          @click="emit('select-level', lvl.id)"
        >
          <span>{{ lvl.label }}</span>
          <span
            class="px-1.5 py-0.5 rounded text-[10px] font-mono"
            :class="activeLevelId === lvl.id ? 'bg-black/60 text-bo3-light' : 'bg-bunker text-neutral-400'"
          >
            {{ levelPinCounts[lvl.id] ?? 0 }}
          </span>
        </button>
      </div>
    </div>

    <!-- BARRA DE FILTROS POR ELEMENTO (Selección individual limpia + Mostrar Todo) -->
    <div class="space-y-2.5">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mr-1 flex items-center gap-1">
          <Layers class="w-3.5 h-3.5 text-bo3-hover" />
          <span>Capa:</span>
        </span>

        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          class="px-3 py-1.5 rounded-xl text-xs font-bold border transition active:scale-95 flex items-center gap-1.5"
          :class="activeCategoryId === cat.id
            ? 'bg-bo3/20 text-bo3-light border-bo3/65 shadow-[0_0_14px_-4px_rgb(var(--bo3-rgb)/0.45)]'
            : 'bg-obsidian/85 border-white/10 text-neutral-300 hover:text-white hover:border-white/25'"
          @click="emit('select-category', cat.id)"
        >
          <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: cat.color }" />
          <span>{{ cat.label }}</span>
        </button>

        <!-- Botón Mostrar Todo + Herramienta DEV opcional -->
        <div class="ml-auto flex items-center gap-1.5">
          <button
            v-if="isDev"
            type="button"
            title="Modo Cartografía (solo desarrollo): muestra coordenadas % en vivo y copia { x, y } al hacer clic"
            class="px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-bold border transition active:scale-95 flex items-center gap-1"
            :class="devCoordsActive
              ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/70 shadow-[0_0_12px_-3px_rgba(34,211,238,0.5)]'
              : 'bg-obsidian/90 border-dashed border-white/20 text-neutral-400 hover:text-cyan-200 hover:border-cyan-400/50'"
            @click="emit('toggle-dev-coords')"
          >
            <Crosshair class="w-3.5 h-3.5" />
            <span>DEV: Coords</span>
          </button>

          <button
            type="button"
            class="px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition active:scale-95 flex items-center gap-1.5"
            :class="activeCategoryId === 'all'
              ? 'bg-bo3/20 text-bo3-light border-bo3/65'
              : 'bg-bunker border-white/10 text-neutral-400 hover:text-white'"
            @click="emit('select-category', 'all')"
          >
            <Eye class="w-3.5 h-3.5" />
            <span>Mostrar Todo</span>
          </button>
        </div>
      </div>

      <!-- SUB-FILTRO / LEYENDA DE PIEZAS AGRUPADAS -->
      <div
        v-if="availableGroups.length"
        class="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-obsidian/90 border border-white/10"
      >
        <span class="text-[11px] font-mono text-neutral-400 uppercase">Agrupación:</span>
        <button
          type="button"
          class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition"
          :class="activeSubGroup === 'all'
            ? 'bg-bo3/20 text-bo3-light border-bo3/55'
            : 'bg-bunker text-neutral-400 border-white/10 hover:text-white'"
          @click="emit('select-subgroup', 'all')"
        >
          Todas ({{ currentCategoryLabel }})
        </button>

        <button
          v-for="grp in availableGroups"
          :key="grp.id"
          type="button"
          class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition flex items-center gap-1.5"
          :class="activeSubGroup === grp.id ? 'ring-1 ring-white/40 brightness-110' : 'opacity-85 hover:opacity-100'"
          :style="{
            backgroundColor: `${grp.color}1c`,
            borderColor: `${grp.color}66`,
            color: grp.color
          }"
          @click="emit('select-subgroup', activeSubGroup === grp.id ? 'all' : grp.id)"
        >
          <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: grp.color }" />
          <span>{{ grp.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
