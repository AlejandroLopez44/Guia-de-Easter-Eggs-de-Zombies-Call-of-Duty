<script setup>
import { ref, computed, watch } from 'vue'
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Layers,
  Crosshair,
  Check,
  MapPin,
  Eye
} from 'lucide-vue-next'

const props = defineProps({
  config: {
    type: Object,
    required: true
  },
  backgroundImage: {
    type: String,
    default: ''
  },
  activeCategoryProp: {
    type: String,
    default: ''
  },
  activeLevelProp: {
    type: String,
    default: ''
  },
  checkedIds: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['update:category', 'update:level', 'toggle-check'])

const canvasW = computed(() => props.config.canvasWidth || 1000)
const canvasH = computed(() => props.config.canvasHeight || 580)

const activeLevelId = ref(props.activeLevelProp || props.config.levels[0]?.id || 'default')
const activeCategoryId = ref(props.activeCategoryProp || props.config.categories[0]?.id || 'all')
const activeSubGroup = ref('all')

const selectedMarkerId = ref(null)
const hoveredMarker = ref(null)

// Zoom & Pan state
const zoom = ref(1)
const pan = ref({ x: 0, y: 0 })
const isPanning = ref(false)
const panStart = ref({ x: 0, y: 0 })

watch(
  () => props.activeCategoryProp,
  val => {
    if (val && val !== activeCategoryId.value) {
      activeCategoryId.value = val
      activeSubGroup.value = 'all'
    }
  }
)

watch(
  () => props.activeLevelProp,
  val => {
    if (val && val !== activeLevelId.value) {
      activeLevelId.value = val
      resetZoom()
    }
  }
)

const currentLevel = computed(() =>
  props.config.levels.find(l => l.id === activeLevelId.value) || props.config.levels[0]
)

const currentCategory = computed(() =>
  props.config.categories.find(c => c.id === activeCategoryId.value) || null
)

const currentGeometry = computed(() => {
  const layerKey = currentLevel.value?.geometryLayer || 'default'
  return props.config.geometry[layerKey] || {
    sectorFrames: [],
    grounds: [],
    structures: [],
    footprints: [],
    ledges: [],
    stairs: [],
    labels: [],
    categoryVectors: {}
  }
})

// Conversión porcentaje (0-100) -> unidades SVG
function pctX(x) {
  return (x / 100) * canvasW.value
}
function pctY(y) {
  return (y / 100) * canvasH.value
}

// ViewBox dinámico combinando cámara del nivel + zoom + pan
const computedViewBox = computed(() => {
  const baseCam = currentLevel.value?.camera || {
    x: 0,
    y: 0,
    w: canvasW.value,
    h: canvasH.value
  }
  const z = zoom.value
  const vw = baseCam.w / z
  const vh = baseCam.h / z
  const maxOffsetX = (baseCam.w - vw) / 2
  const maxOffsetY = (baseCam.h - vh) / 2
  const clampedPanX = Math.max(-maxOffsetX, Math.min(maxOffsetX, pan.value.x))
  const clampedPanY = Math.max(-maxOffsetY, Math.min(maxOffsetY, pan.value.y))

  const vx = baseCam.x + (baseCam.w - vw) / 2 - clampedPanX
  const vy = baseCam.y + (baseCam.h - vh) / 2 - clampedPanY
  return `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`
})

// Escala visual de los pines para que al enfocar un subnivel no se vean gigantes
const pinScale = computed(() => {
  const baseCam = currentLevel.value?.camera || { w: canvasW.value }
  const camRatio = baseCam.w / canvasW.value
  const raw = camRatio / Math.pow(zoom.value, 0.35)
  return Math.max(0.46, Math.min(1.05, raw))
})

// Marcadores filtrados por nivel, categoría y subgrupo
const visibleMarkers = computed(() => {
  const lvl = currentLevel.value
  return props.config.markers.filter(m => {
    // 1. Coincidencia de capa geométrica (ej. surface vs underground)
    const mLayer = m.geometryLayer || props.config.levels[0]?.geometryLayer || 'default'
    if (mLayer !== lvl.geometryLayer) return false

    // 2. Si el nivel filtra una subzona específica (ej. castle / undercroft / rocket)
    if (lvl.filterZone && m.zoneId && m.zoneId !== lvl.filterZone) return false

    // 3. Filtro de categoría ('all' muestra todas)
    if (activeCategoryId.value !== 'all' && m.category !== activeCategoryId.value) return false

    // 4. Filtro de subgrupo (ej. Pieza 1 / Pieza 2 / Pieza 3 o Hielo / Fuego)
    if (activeSubGroup.value !== 'all' && m.group !== activeSubGroup.value) return false

    return true
  })
})

// Contador de pines por nivel para la categoría activa
function getLevelPinCount(level) {
  return props.config.markers.filter(m => {
    const mLayer = m.geometryLayer || props.config.levels[0]?.geometryLayer || 'default'
    if (mLayer !== level.geometryLayer) return false
    if (level.filterZone && m.zoneId && m.zoneId !== level.filterZone) return false
    if (activeCategoryId.value !== 'all' && m.category !== activeCategoryId.value) return false
    return true
  }).length
}

// Vectores dinámicos activos según la categoría seleccionada
const activeVectors = computed(() => {
  const vecMap = currentGeometry.value?.categoryVectors || {}
  if (activeCategoryId.value === 'all') {
    return Object.values(vecMap).flat()
  }
  return vecMap[activeCategoryId.value] || []
})

// Subgrupos disponibles en la categoría activa (ej. Pieza 1, Pieza 2, Pieza 3)
const availableGroups = computed(() => currentCategory.value?.groups || [])

const selectedMarker = computed(() => {
  if (selectedMarkerId.value) {
    const found = visibleMarkers.value.find(m => m.id === selectedMarkerId.value)
    if (found) return found
  }
  return visibleMarkers.value[0] || null
})

watch(visibleMarkers, list => {
  if (list.length && (!selectedMarkerId.value || !list.some(m => m.id === selectedMarkerId.value))) {
    selectedMarkerId.value = list[0].id
  }
}, { immediate: true })

function selectLevel(lvlId) {
  activeLevelId.value = lvlId
  resetZoom()
  emit('update:level', lvlId)
}

function selectCategory(catId) {
  activeCategoryId.value = catId
  activeSubGroup.value = 'all'
  emit('update:category', catId)

  // Si en el nivel actual no hay pines de esta categoría pero en otro nivel sí, cambiar automáticamente
  const countHere = visibleMarkers.value.length
  if (countHere === 0 && catId !== 'all') {
    const targetLevel = props.config.levels.find(l => {
      const mLayer = l.geometryLayer
      return props.config.markers.some(m =>
        (m.geometryLayer || props.config.levels[0]?.geometryLayer) === mLayer &&
        (!l.filterZone || !m.zoneId || m.zoneId === l.filterZone) &&
        m.category === catId
      )
    })
    if (targetLevel) {
      selectLevel(targetLevel.id)
    }
  }
}

function selectMarker(marker) {
  selectedMarkerId.value = marker.id
}

function zoomIn() {
  zoom.value = Math.min(2.6, +(zoom.value + 0.35).toFixed(2))
}

function zoomOut() {
  zoom.value = Math.max(1, +(zoom.value - 0.35).toFixed(2))
  if (zoom.value === 1) pan.value = { x: 0, y: 0 }
}

function resetZoom() {
  zoom.value = 1
  pan.value = { x: 0, y: 0 }
}

function onPointerDown(e) {
  if (zoom.value <= 1) return
  isPanning.value = true
  panStart.value = { x: e.clientX - pan.value.x, y: e.clientY - pan.value.y }
}

function onPointerMove(e) {
  if (!isPanning.value) return
  pan.value = {
    x: e.clientX - panStart.value.x,
    y: e.clientY - panStart.value.y
  }
}

function onPointerUp() {
  isPanning.value = false
}

function isMarkerChecked(marker) {
  if (!marker.checkKey) return false
  return !!props.checkedIds[marker.checkKey]
}

const resolvedBgImage = computed(() => props.backgroundImage || props.config.backgroundImage || '')
</script>

<template>
  <section class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-4">
    <!-- CABECERA: Título + Selector de Nivel/Subzona -->
    <div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
      <div>
        <div class="text-[10px] font-mono uppercase tracking-widest text-[#ff8c1a] flex items-center gap-1.5">
          <Crosshair class="w-3.5 h-3.5 text-[#ff6a00]" />
          <span>PLANO ARQUITECTÓNICO 2D • VISTA CENITAL TÁCTICA</span>
        </div>
        <h2 class="text-base sm:text-lg font-display font-bold uppercase tracking-wide text-white mt-0.5">
          {{ config.title }}
        </h2>
        <p class="text-xs text-neutral-400">{{ config.subtitle }}</p>
      </div>

      <!-- Selector de Nivel / Vista -->
      <div v-if="config.levels.length > 1" class="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-obsidian border border-white/10">
        <button
          v-for="lvl in config.levels"
          :key="lvl.id"
          type="button"
          class="px-3 py-1.5 rounded-lg text-xs font-display font-bold uppercase tracking-wide transition flex items-center gap-1.5"
          :class="activeLevelId === lvl.id
            ? 'bg-[#ff6a00]/20 text-[#ffb347] border border-[#ff6a00]/60 shadow-sm'
            : 'text-neutral-400 hover:text-white'"
          @click="selectLevel(lvl.id)"
        >
          <span>{{ lvl.label }}</span>
          <span
            class="px-1.5 py-0.2 rounded text-[10px] font-mono"
            :class="activeLevelId === lvl.id ? 'bg-black/60 text-[#ffb347]' : 'bg-bunker text-neutral-400'"
          >
            {{ getLevelPinCount(lvl) }}
          </span>
        </button>
      </div>
    </div>

    <!-- BARRA DE FILTROS POR ELEMENTO (Selección individual limpia + Mostrar Todo) -->
    <div class="space-y-2.5">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mr-1 flex items-center gap-1">
          <Layers class="w-3.5 h-3.5 text-[#ff8c1a]" />
          <span>Capa:</span>
        </span>

        <button
          v-for="cat in config.categories"
          :key="cat.id"
          type="button"
          class="px-3 py-1.5 rounded-xl text-xs font-bold border transition active:scale-95 flex items-center gap-1.5"
          :class="activeCategoryId === cat.id
            ? 'bg-[#ff6a00]/18 text-[#ffb347] border-[#ff6a00]/65 shadow-[0_0_14px_-4px_rgba(255,106,0,0.4)]'
            : 'bg-obsidian/85 border-white/10 text-neutral-300 hover:text-white hover:border-white/25'"
          @click="selectCategory(cat.id)"
        >
          <span class="w-2 h-2 rounded-full shrink-0" :style="{ backgroundColor: cat.color }" />
          <span>{{ cat.label }}</span>
        </button>

        <!-- Botón Mostrar Todo -->
        <button
          type="button"
          class="px-3 py-1.5 rounded-xl text-xs font-mono font-bold border transition active:scale-95 flex items-center gap-1.5 ml-auto"
          :class="activeCategoryId === 'all'
            ? 'bg-[#ff6a00]/20 text-[#ffb347] border-[#ff6a00]/65'
            : 'bg-bunker border-white/10 text-neutral-400 hover:text-white'"
          @click="selectCategory('all')"
        >
          <Eye class="w-3.5 h-3.5" />
          <span>Mostrar Todo</span>
        </button>
      </div>

      <!-- SUB-FILTRO / LEYENDA DE PIEZAS AGRUPADAS (ej. Pieza 1 Naranja, Pieza 2 Cian, Pieza 3 Verde) -->
      <div
        v-if="availableGroups.length"
        class="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-obsidian/90 border border-white/10"
      >
        <span class="text-[11px] font-mono text-neutral-400 uppercase">Agrupación:</span>
        <button
          type="button"
          class="px-2.5 py-1 rounded-lg text-[11px] font-bold border transition"
          :class="activeSubGroup === 'all'
            ? 'bg-[#ff6a00]/20 text-[#ffb347] border-[#ff6a00]/55'
            : 'bg-bunker text-neutral-400 border-white/10 hover:text-white'"
          @click="activeSubGroup = 'all'"
        >
          Todas ({{ currentCategory?.label }})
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
          @click="activeSubGroup = activeSubGroup === grp.id ? 'all' : grp.id"
        >
          <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: grp.color }" />
          <span>{{ grp.label }}</span>
        </button>
      </div>
    </div>

    <!-- LIENZO PRINCIPAL 2D + PANEL DE DETALLE -->
    <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
      <!-- Contenedor del Plano SVG -->
      <div class="xl:col-span-8 relative rounded-2xl bg-[#06070a] border border-white/10 overflow-hidden shadow-inner">
        <!-- Controles flotantes de Zoom -->
        <div class="absolute top-3 right-3 z-20 flex items-center gap-1 p-1 rounded-xl bg-[#0d1016]/90 backdrop-blur border border-white/15 shadow-lg">
          <button
            type="button"
            title="Acercar plano"
            class="p-1.5 rounded-lg text-neutral-300 hover:text-[#ffb347] hover:bg-white/5 transition"
            @click="zoomIn"
          >
            <ZoomIn class="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Alejar plano"
            class="p-1.5 rounded-lg text-neutral-300 hover:text-[#ffb347] hover:bg-white/5 transition"
            @click="zoomOut"
          >
            <ZoomOut class="w-4 h-4" />
          </button>
          <button
            type="button"
            title="Restablecer vista"
            class="px-2 py-1 rounded-lg text-[11px] font-mono font-bold text-neutral-300 hover:text-[#ffb347] hover:bg-white/5 transition flex items-center gap-1"
            @click="resetZoom"
          >
            <RotateCcw class="w-3 h-3" />
            <span>{{ Math.round(zoom * 100) }}%</span>
          </button>
        </div>

        <!-- Tooltip flotante al hacer hover sobre cualquier pin -->
        <div
          v-if="hoveredMarker"
          class="hidden sm:block absolute bottom-3 left-3 right-3 z-20 pointer-events-none"
        >
          <div class="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0b0d12]/95 border border-[#ff6a00]/55 shadow-xl max-w-xl">
            <span
              class="px-2 py-0.5 rounded text-[11px] font-mono font-extrabold shrink-0"
              :style="{
                backgroundColor: `${hoveredMarker.color}25`,
                color: hoveredMarker.color,
                border: `1px solid ${hoveredMarker.color}66`
              }"
            >
              {{ hoveredMarker.short }}
            </span>
            <div class="min-w-0">
              <div class="text-xs font-bold text-white truncate">{{ hoveredMarker.title }}</div>
              <div class="text-[11px] text-neutral-300 truncate">{{ hoveredMarker.desc }}</div>
            </div>
          </div>
        </div>

        <!-- SVG TOPOGRÁFICO 2D -->
        <svg
          :viewBox="computedViewBox"
          class="w-full h-auto select-none block"
          :class="zoom > 1 ? (isPanning ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default'"
          @mousedown="onPointerDown"
          @mousemove="onPointerMove"
          @mouseup="onPointerUp"
          @mouseleave="onPointerUp"
        >
          <defs>
            <!-- Retícula arquitectónica CAD sutil -->
            <pattern :id="`cad-grid-${config.mapId}`" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="0.8" />
            </pattern>
            <!-- Trama diagonal sutil para zonas techadas / muros -->
            <pattern :id="`roof-hatch-${config.mapId}`" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,255,255,0.035)" stroke-width="2" />
            </pattern>
            <!-- Trama de barro / trinchera exterior -->
            <pattern :id="`mud-dots-${config.mapId}`" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="4" r="0.9" fill="rgba(217, 119, 6, 0.16)" />
              <circle cx="10" cy="11" r="1.1" fill="rgba(180, 83, 9, 0.14)" />
            </pattern>
            <!-- Punta de flecha naranja/azul para disparos a fogatas o rutas -->
            <marker :id="`shot-arrow-${config.mapId}`" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#ff8c1a" />
            </marker>
          </defs>

          <!-- Fondo base + Retícula -->
          <rect :width="canvasW" :height="canvasH" fill="#06070a" />
          <rect :width="canvasW" :height="canvasH" :fill="`url(#cad-grid-${config.mapId})`" />

          <!-- Soporte opcional para imagen cenital real debajo del plano -->
          <image
            v-if="resolvedBgImage"
            :href="resolvedBgImage"
            x="0"
            y="0"
            :width="canvasW"
            :height="canvasH"
            preserveAspectRatio="xMidYMid slice"
            opacity="0.72"
          />

          <!-- 1. Marcos de subsectores (ej. Undercroft y Zona del Cohete en vista completa) -->
          <g v-if="currentGeometry.sectorFrames?.length">
            <g v-for="(frame, idx) in currentGeometry.sectorFrames" :key="`frame-${idx}`">
              <rect
                :x="frame.x"
                :y="frame.y"
                :width="frame.w"
                :height="frame.h"
                :rx="frame.rx || 8"
                fill="rgba(14, 17, 24, 0.72)"
                stroke="rgba(255, 106, 0, 0.28)"
                stroke-width="1.4"
                stroke-dasharray="6 4"
              />
              <text
                :x="frame.x + 10"
                :y="frame.y + 16"
                font-size="9.5"
                font-weight="800"
                class="font-mono"
                fill="#ffb347"
                letter-spacing="1.1"
              >
                {{ frame.title }}
              </text>
            </g>
          </g>

          <!-- 2. Terrenos exteriores / Barro / Patios bajos -->
          <g v-if="currentGeometry.grounds?.length">
            <template v-for="(gItem, idx) in currentGeometry.grounds" :key="`ground-${idx}`">
              <path
                v-if="gItem.d"
                :d="gItem.d"
                :fill="gItem.mud ? '#1a1512' : (gItem.fill || '#12161f')"
                :stroke="gItem.stroke || '#333b4d'"
                :stroke-width="gItem.strokeWidth || 1.8"
                stroke-linejoin="round"
              />
              <polygon
                v-else-if="gItem.points"
                :points="gItem.points"
                :fill="gItem.mud ? '#1a1512' : (gItem.fill || '#12161f')"
                :stroke="gItem.stroke || '#333b4d'"
                :stroke-width="gItem.strokeWidth || 1.8"
                stroke-linejoin="round"
              />
              <!-- Textura de barro adicional si aplica -->
              <path
                v-if="gItem.mud && gItem.d"
                :d="gItem.d"
                :fill="`url(#mud-dots-${config.mapId})`"
                pointer-events="none"
              />
              <polygon
                v-if="gItem.mud && gItem.points"
                :points="gItem.points"
                :fill="`url(#mud-dots-${config.mapId})`"
                pointer-events="none"
              />
            </template>
          </g>

          <!-- 3. Plataformas de salto / Balcones especiales (ej. Saltos del Tanque) -->
          <g v-if="currentGeometry.ledges?.length">
            <polygon
              v-for="(ldg, idx) in currentGeometry.ledges"
              :key="`ledge-${idx}`"
              :points="ldg.points"
              :fill="ldg.fill || 'rgba(147, 51, 234, 0.28)'"
              :stroke="ldg.stroke || '#a855f7'"
              stroke-width="1.6"
            />
          </g>

          <!-- 4. Estructuras arquitectónicas reales (Salas techadas, Pasillos, Murallas, Torres, Puentes) -->
          <g v-if="currentGeometry.structures?.length">
            <template v-for="(st, idx) in currentGeometry.structures" :key="`struct-${idx}`">
              <g :transform="st.transform || undefined">
                <template v-if="st.points">
                  <polygon
                    :points="st.points"
                    :fill="st.roofed ? '#202634' : (st.fill || '#171c26')"
                    :stroke="st.stroke || '#64748b'"
                    :stroke-width="st.strokeWidth || 2"
                    stroke-linejoin="round"
                  />
                  <polygon
                    v-if="st.roofed"
                    :points="st.points"
                    :fill="`url(#roof-hatch-${config.mapId})`"
                    pointer-events="none"
                  />
                </template>
                <path
                  v-else-if="st.d"
                  :d="st.d"
                  :fill="st.roofed ? '#202634' : (st.fill || '#171c26')"
                  :stroke="st.stroke || '#64748b'"
                  :stroke-width="st.strokeWidth || 2"
                  stroke-linejoin="round"
                />
                <rect
                  v-else-if="st.w"
                  :x="st.x"
                  :y="st.y"
                  :width="st.w"
                  :height="st.h"
                  :rx="st.rx || 2"
                  :fill="st.roofed ? '#202634' : (st.fill || '#171c26')"
                  :stroke="st.stroke || '#64748b'"
                  :stroke-width="st.strokeWidth || 2"
                />
              </g>
            </template>
          </g>

          <!-- 5. Escaleras / Detalles arquitectónicos internos -->
          <g v-if="currentGeometry.stairs?.length" opacity="0.75">
            <line
              v-for="(ln, idx) in currentGeometry.stairs"
              :key="`stair-${idx}`"
              :x1="ln.x1"
              :y1="ln.y1"
              :x2="ln.x2"
              :y2="ln.y2"
              :stroke="ln.stroke || '#94a3b8'"
              :stroke-width="ln.w || 1.4"
              :stroke-dasharray="ln.dash || undefined"
            />
          </g>

          <!-- 6. Huellas de Robots / Placas especiales -->
          <g v-if="currentGeometry.footprints?.length">
            <g
              v-for="(fp, idx) in currentGeometry.footprints"
              :key="`fp-${idx}`"
              :transform="fp.transform || undefined"
            >
              <rect
                :x="fp.x"
                :y="fp.y"
                :width="fp.w"
                :height="fp.h"
                rx="3"
                :fill="activeCategoryId === 'robotsTank' ? 'rgba(255, 106, 0, 0.34)' : (fp.fill || 'rgba(124, 58, 28, 0.55)')"
                :stroke="activeCategoryId === 'robotsTank' ? '#ffb347' : (fp.stroke || '#b45309')"
                :stroke-width="activeCategoryId === 'robotsTank' ? 2.2 : 1.5"
              />
            </g>
          </g>

          <!-- 7. Vectores tácticos de categoría (Corredores de Robots, Ruta Tanque, Wunderspheres, Teleporters) -->
          <g v-if="activeVectors.length">
            <g v-for="(vec, idx) in activeVectors" :key="`vec-${idx}`">
              <path
                :d="vec.d"
                fill="none"
                :stroke="vec.color || '#ff8c1a'"
                :stroke-width="vec.width || 2.6"
                :stroke-dasharray="vec.dash || '7 5'"
                stroke-linecap="round"
                opacity="0.82"
                :marker-end="vec.arrow ? `url(#shot-arrow-${config.mapId})` : undefined"
              />
              <text
                v-if="vec.label"
                :x="vec.lx"
                :y="vec.ly"
                :text-anchor="vec.anchor || 'middle'"
                font-size="9.5"
                font-weight="800"
                class="font-mono"
                :fill="vec.color || '#ffb347'"
              >
                {{ vec.label }}
              </text>
            </g>
          </g>

          <!-- 8. Etiquetas topográficas limpias de salas y sectores -->
          <g v-if="currentGeometry.labels?.length" pointer-events="none">
            <g
              v-for="(lbl, idx) in currentGeometry.labels"
              :key="`lbl-${idx}`"
              :transform="lbl.rotate ? `rotate(${lbl.rotate} ${lbl.x} ${lbl.y})` : undefined"
            >
              <text
                :x="lbl.x"
                :y="lbl.y"
                :text-anchor="lbl.anchor || 'middle'"
                :font-size="lbl.size || 9.5"
                font-weight="800"
                class="font-display"
                :fill="lbl.color || '#94a3b8'"
                letter-spacing="0.8"
                stroke="#06070a"
                stroke-width="2.5"
                paint-order="stroke"
              >
                {{ lbl.text }}
              </text>
              <text
                v-if="lbl.sub"
                :x="lbl.x"
                :y="lbl.y + (lbl.size || 9.5) + 1"
                :text-anchor="lbl.anchor || 'middle'"
                font-size="7.5"
                font-weight="700"
                class="font-mono"
                fill="#64748b"
                stroke="#06070a"
                stroke-width="2"
                paint-order="stroke"
              >
                {{ lbl.sub }}
              </text>
            </g>
          </g>

          <!-- 9. Líneas punteadas de disparo / vectores desde pines (ej. 3 Fogatas fuera del mapa, Bolas de Viento, Rain Fire) -->
          <g>
            <template v-for="m in visibleMarkers" :key="`shot-${m.id}`">
              <g v-if="m.shotTarget">
                <line
                  :x1="pctX(m.x)"
                  :y1="pctY(m.y)"
                  :x2="pctX(m.shotTarget.x)"
                  :y2="pctY(m.shotTarget.y)"
                  :stroke="m.shotTarget.color || '#ff8c1a'"
                  :stroke-width="2.2 * pinScale"
                  stroke-dasharray="5 4"
                  :marker-end="`url(#shot-arrow-${config.mapId})`"
                />
                <!-- Marcador del objetivo exterior (Fogata / Sello) -->
                <g
                  class="cursor-pointer"
                  @click="selectMarker(m)"
                  @mouseenter="hoveredMarker = m"
                  @mouseleave="hoveredMarker = null"
                >
                  <polygon
                    :points="`${pctX(m.shotTarget.x)},${pctY(m.shotTarget.y) - 11 * pinScale} ${pctX(m.shotTarget.x) + 10 * pinScale},${pctY(m.shotTarget.y) + 8 * pinScale} ${pctX(m.shotTarget.x) - 10 * pinScale},${pctY(m.shotTarget.y) + 8 * pinScale}`"
                    fill="#1a0d06"
                    :stroke="m.shotTarget.color || '#ff6a00'"
                    :stroke-width="2.2 * pinScale"
                  />
                  <text
                    :x="pctX(m.shotTarget.x)"
                    :y="pctY(m.shotTarget.y) + 18 * pinScale"
                    text-anchor="middle"
                    :font-size="8.5 * pinScale"
                    font-weight="800"
                    class="font-mono"
                    :fill="m.shotTarget.color || '#ffb347'"
                    stroke="#06070a"
                    :stroke-width="2.4 * pinScale"
                    paint-order="stroke"
                  >
                    {{ m.shotTarget.label }}
                  </text>
                </g>
              </g>
            </template>
          </g>

          <!-- 10. Pines Interactivos en Coordenadas Porcentuales (0-100) -->
          <g>
            <g
              v-for="m in visibleMarkers"
              :key="m.id"
              class="cursor-pointer"
              @click.stop="selectMarker(m)"
              @mouseenter="hoveredMarker = m"
              @mouseleave="hoveredMarker = null"
            >
              <!-- Halo exterior pulsante cuando el pin está seleccionado -->
              <circle
                v-if="selectedMarker?.id === m.id"
                :cx="pctX(m.x)"
                :cy="pctY(m.y)"
                :r="18.5 * pinScale"
                fill="none"
                :stroke="m.color"
                :stroke-width="1.8 * pinScale"
                stroke-opacity="0.55"
              />

              <!-- Cuerpo del Pin -->
              <circle
                :cx="pctX(m.x)"
                :cy="pctY(m.y)"
                :r="(selectedMarker?.id === m.id ? 14 : 11.5) * pinScale"
                :fill="isMarkerChecked(m) ? '#06281e' : '#090b10'"
                :stroke="isMarkerChecked(m) ? '#10b981' : m.color"
                :stroke-width="(selectedMarker?.id === m.id ? 3 : 2.1) * pinScale"
              />

              <!-- Código corto del Pin -->
              <text
                :x="pctX(m.x)"
                :y="pctY(m.y) + 3.4 * pinScale"
                text-anchor="middle"
                :font-size="9.2 * pinScale"
                font-weight="800"
                class="font-mono"
                :fill="isMarkerChecked(m) ? '#34d399' : m.color"
              >
                {{ isMarkerChecked(m) ? '✓' : m.short }}
              </text>
            </g>
          </g>
        </svg>
      </div>

      <!-- PANEL LATERAL DE LECTURA TÁCTICA Y LISTA RÁPIDA DE PINES -->
      <div class="xl:col-span-4 space-y-3">
        <!-- Detalle del Pin Seleccionado -->
        <div
          v-if="selectedMarker"
          class="rounded-2xl bg-obsidian/95 border border-[#ff6a00]/55 p-4 space-y-2.5 shadow-lg"
        >
          <div class="flex items-center justify-between gap-2">
            <span
              class="px-2.5 py-0.5 rounded text-[11px] font-mono font-extrabold border"
              :style="{
                backgroundColor: `${selectedMarker.color}20`,
                borderColor: `${selectedMarker.color}66`,
                color: selectedMarker.color
              }"
            >
              {{ selectedMarker.groupLabel || selectedMarker.short }}
            </span>
            <span class="text-[11px] font-mono text-neutral-400">
              {{ selectedMarker.zone }}
            </span>
          </div>

          <h3 class="text-sm sm:text-base font-display font-bold text-white leading-snug">
            {{ selectedMarker.title }}
          </h3>

          <p class="text-xs text-neutral-300 leading-relaxed">
            {{ selectedMarker.desc }}
          </p>

          <!-- Botón opcional si el marcador está sincronizado con un tracker (ej. Wisps, Paneles, Generadores) -->
          <button
            v-if="selectedMarker.checkKey"
            type="button"
            class="w-full mt-1 py-2 px-3 rounded-xl text-xs font-bold border flex items-center justify-center gap-1.5 transition active:scale-95"
            :class="isMarkerChecked(selectedMarker)
              ? 'bg-emerald-500/20 border-emerald-400/55 text-emerald-300'
              : 'bg-[#ff6a00]/15 hover:bg-[#ff6a00]/25 border-[#ff6a00]/50 text-[#ffb347]'"
            @click="emit('toggle-check', selectedMarker.checkKey)"
          >
            <Check class="w-3.5 h-3.5" />
            <span>{{ isMarkerChecked(selectedMarker) ? 'Completado / Marcado en Tracker' : 'Marcar como Completado' }}</span>
          </button>
        </div>

        <!-- Índice rápido de puntos visibles en esta capa -->
        <div class="rounded-2xl bg-obsidian/80 border border-white/10 p-3.5 space-y-2">
          <div class="flex items-center justify-between text-xs">
            <span class="font-display font-bold uppercase text-neutral-200 flex items-center gap-1.5">
              <MapPin class="w-3.5 h-3.5 text-[#ff8c1a]" />
              <span>Puntos en Vista ({{ visibleMarkers.length }})</span>
            </span>
            <span class="text-[11px] font-mono text-neutral-400">{{ currentLevel?.label }}</span>
          </div>

          <div class="max-h-60 overflow-y-auto space-y-1.5 pr-1">
            <button
              v-for="m in visibleMarkers"
              :key="`list-${m.id}`"
              type="button"
              class="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl border text-left transition"
              :class="selectedMarker?.id === m.id
                ? 'bg-[#ff6a00]/15 border-[#ff6a00]/55 text-white'
                : 'bg-bunker/70 border-white/5 text-neutral-300 hover:bg-bunkerHover'"
              @click="selectMarker(m)"
            >
              <div class="flex items-center gap-2 min-w-0">
                <span
                  class="w-6 h-5 rounded text-[10px] font-mono font-extrabold flex items-center justify-center shrink-0 border"
                  :style="{
                    backgroundColor: `${m.color}1f`,
                    borderColor: `${m.color}55`,
                    color: m.color
                  }"
                >
                  {{ isMarkerChecked(m) ? '✓' : m.short }}
                </span>
                <span class="text-xs font-medium truncate" :class="isMarkerChecked(m) ? 'line-through text-neutral-500' : ''">
                  {{ m.title }}
                </span>
              </div>
              <span class="text-[10px] font-mono text-neutral-400 shrink-0">{{ m.zone }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
