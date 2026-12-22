<script setup>
import { ref, computed } from 'vue'
import { ZoomIn, ZoomOut, RotateCcw } from '@lucide/vue'
import { useSvgPanZoom } from '@/composables/useSvgPanZoom'

const isDev = import.meta.env.DEV

const props = defineProps({
  mapId: {
    type: String,
    required: true
  },
  canvasW: {
    type: Number,
    required: true
  },
  canvasH: {
    type: Number,
    required: true
  },
  baseCamera: {
    type: Object,
    required: true
  },
  resolvedBgImage: {
    type: String,
    default: ''
  },
  currentGeometry: {
    type: Object,
    required: true
  },
  activeGeometryLayer: {
    type: String,
    default: 'default'
  },
  activeFilterZone: {
    type: String,
    default: ''
  },
  activeCategoryId: {
    type: String,
    required: true
  },
  activeVectors: {
    type: Array,
    default: () => []
  },
  visibleMarkers: {
    type: Array,
    default: () => []
  },
  selectedMarkerId: {
    type: String,
    default: null
  },
  checkedIds: {
    type: Object,
    default: () => ({})
  },
  devCoordsActive: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['select-marker'])

const svgEl = ref(null)
const hoveredMarker = ref(null)

const baseCameraComputed = computed(() => props.baseCamera)
const canvasWidthComputed = computed(() => props.canvasW)

const {
  zoom,
  isPanning,
  currentBox,
  computedViewBox,
  pinScale,
  zoomIn,
  zoomOut,
  resetView,
  shouldSuppressClick,
  onWheel,
  onPointerDown,
  onPointerMove,
  onPointerUp
} = useSvgPanZoom(svgEl, baseCameraComputed, canvasWidthComputed)

function clearHover() {
  hoveredMarker.value = null
}

defineExpose({ resetView, clearHover })

const devPointerCoords = isDev ? ref(null) : null
const devCopiedSnippet = isDev ? ref('') : null
let devCopyTimer = null

function computeDevPercentageCoords(e) {
  if (!import.meta.env.DEV) return null
  const el = svgEl.value
  if (!el) return null

  let svgX
  let svgY
  const ctm = typeof el.getScreenCTM === 'function' ? el.getScreenCTM() : null
  if (ctm && typeof el.createSVGPoint === 'function') {
    const pt = el.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const transformed = pt.matrixTransform(ctm.inverse())
    svgX = transformed.x
    svgY = transformed.y
  } else {
    const rect = el.getBoundingClientRect()
    const { vx, vy, vw, vh } = currentBox.value
    svgX = vx + ((e.clientX - rect.left) / Math.max(1, rect.width)) * vw
    svgY = vy + ((e.clientY - rect.top) / Math.max(1, rect.height)) * vh
  }

  const xPct = Math.max(0, Math.min(100, (svgX / props.canvasW) * 100)).toFixed(1)
  const yPct = Math.max(0, Math.min(100, (svgY / props.canvasH) * 100)).toFixed(1)
  return { x: xPct, y: yPct }
}

function handleSvgPointerMove(e) {
  onPointerMove(e)
  if (import.meta.env.DEV && props.devCoordsActive) {
    devPointerCoords.value = computeDevPercentageCoords(e)
  }
}

function handleSvgPointerLeave() {
  if (import.meta.env.DEV && devPointerCoords) {
    devPointerCoords.value = null
  }
}

function handleSvgClick(e) {
  if (!import.meta.env.DEV || !props.devCoordsActive) return
  if (shouldSuppressClick()) return
  const coords = computeDevPercentageCoords(e)
  if (!coords) return
  devPointerCoords.value = coords
  const snippet = `{ x: ${coords.x}, y: ${coords.y} }`
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(snippet).catch(() => {})
  }
  devCopiedSnippet.value = snippet
  if (devCopyTimer) clearTimeout(devCopyTimer)
  devCopyTimer = setTimeout(() => {
    devCopiedSnippet.value = ''
  }, 1800)
}

function pctX(x) {
  return (x / 100) * props.canvasW
}

function pctY(y) {
  return (y / 100) * props.canvasH
}

function isMarkerChecked(marker) {
  if (!marker.checkKey) return false
  return !!props.checkedIds[marker.checkKey]
}

// Evaluación declarativa genérica de resaltado geométrico (sin acoplamiento a mapas)
function isGeoHighlighted(item) {
  if (!item) return false
  if (item.highlightOnCategory && props.activeCategoryId === item.highlightOnCategory) {
    return true
  }
  if (Array.isArray(item.highlightOnCategories) && item.highlightOnCategories.includes(props.activeCategoryId)) {
    return true
  }
  return false
}

function handleMarkerClick(marker, event) {
  if (shouldSuppressClick()) return
  if (import.meta.env.DEV && props.devCoordsActive) {
    if (event) handleSvgClick(event)
    return
  }
  emit('select-marker', marker)
}
</script>

<template>
  <div class="relative rounded-2xl bg-[#06070a] border border-white/10 overflow-hidden shadow-inner">
    <!-- Controles flotantes de Zoom -->
    <div class="absolute top-3 right-3 z-20 flex items-center gap-1 p-1 rounded-xl bg-[#0d1016]/90 backdrop-blur border border-white/15 shadow-lg">
      <button
        type="button"
        title="Acercar plano (rueda arriba / pellizcar)"
        class="p-1.5 rounded-lg text-neutral-300 hover:text-bo3-light hover:bg-white/5 transition"
        @click="zoomIn"
      >
        <ZoomIn class="w-4 h-4" />
      </button>
      <button
        type="button"
        title="Alejar plano (rueda abajo)"
        class="p-1.5 rounded-lg text-neutral-300 hover:text-bo3-light hover:bg-white/5 transition"
        @click="zoomOut"
      >
        <ZoomOut class="w-4 h-4" />
      </button>
      <button
        type="button"
        title="Restablecer vista al 100%"
        class="px-2 py-1 rounded-lg text-[11px] font-mono font-bold text-neutral-300 hover:text-bo3-light hover:bg-white/5 transition flex items-center gap-1"
        @click="resetView"
      >
        <RotateCcw class="w-3 h-3" />
        <span>{{ Math.round(zoom * 100) }}%</span>
      </button>
    </div>

    <!-- HUD Flotante DEV: Coordenadas Porcentuales en Vivo (Solo Desarrollo) -->
    <div
      v-if="isDev && devCoordsActive"
      class="absolute top-3 left-3 z-20 pointer-events-none flex flex-col gap-1"
    >
      <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl bg-[#070b10]/95 border border-cyan-400/60 shadow-lg text-[11px] font-mono">
        <span class="text-cyan-300 font-bold">
          {{ devPointerCoords ? `X: ${devPointerCoords.x}% • Y: ${devPointerCoords.y}%` : 'Mueve el cursor sobre el plano' }}
        </span>
        <span class="text-neutral-500">|</span>
        <span class="text-neutral-300">
          layer: <strong class="text-bo3-light">{{ activeGeometryLayer }}</strong>
          <template v-if="activeFilterZone"> • zone: <strong class="text-bo3-light">{{ activeFilterZone }}</strong></template>
        </span>
      </div>
      <div
        v-if="devCopiedSnippet"
        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/60 text-[11px] font-mono font-bold text-emerald-200 w-fit"
      >
        <span>✓ Copiado:</span>
        <code>{{ devCopiedSnippet }}</code>
      </div>
    </div>

    <!-- Tooltip flotante al hacer hover sobre cualquier pin (Escritorio) -->
    <div
      v-if="hoveredMarker && !(isDev && devCoordsActive)"
      class="hidden sm:block absolute bottom-3 left-3 right-3 z-20 pointer-events-none"
    >
      <div class="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0b0d12]/95 border border-bo3/55 shadow-xl max-w-xl">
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

    <!-- LIENZO SVG TOPOGRÁFICO 2D (10 Capas + Pointer Events + Wheel + Pinch) -->
    <svg
      ref="svgEl"
      :viewBox="computedViewBox"
      class="w-full h-auto select-none block touch-none"
      :class="isDev && devCoordsActive
        ? (isPanning ? 'cursor-grabbing' : 'cursor-crosshair')
        : (zoom > 1 ? (isPanning ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-default')"
      @wheel.prevent="onWheel"
      @pointerdown="onPointerDown"
      @pointermove="handleSvgPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerleave="handleSvgPointerLeave"
      @click="handleSvgClick"
    >
      <defs>
        <!-- Retícula arquitectónica CAD sutil -->
        <pattern :id="`cad-grid-${mapId}`" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="0.8" />
        </pattern>
        <!-- Trama diagonal sutil para zonas techadas / muros -->
        <pattern :id="`roof-hatch-${mapId}`" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,255,255,0.035)" stroke-width="2" />
        </pattern>
        <!-- Trama de barro / trinchera exterior -->
        <pattern :id="`mud-dots-${mapId}`" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="0.9" fill="rgba(217, 119, 6, 0.16)" />
          <circle cx="10" cy="11" r="1.1" fill="rgba(180, 83, 9, 0.14)" />
        </pattern>
        <!-- Punta de flecha para disparos a fogatas o rutas -->
        <marker :id="`shot-arrow-${mapId}`" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent-hover-hex)" />
        </marker>
      </defs>

      <!-- Capa 0: Fondo base + Retícula + Imagen cenital opcional -->
      <rect :width="canvasW" :height="canvasH" fill="#06070a" />
      <rect :width="canvasW" :height="canvasH" :fill="`url(#cad-grid-${mapId})`" />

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

      <!-- Capa 1: Marcos de subsectores -->
      <g v-if="currentGeometry.sectorFrames?.length">
        <g v-for="(frame, idx) in currentGeometry.sectorFrames" :key="`frame-${idx}`">
          <rect
            :x="frame.x"
            :y="frame.y"
            :width="frame.w"
            :height="frame.h"
            :rx="frame.rx || 8"
            fill="rgba(14, 17, 24, 0.72)"
            stroke="rgb(var(--bo3-rgb) / 0.28)"
            stroke-width="1.4"
            stroke-dasharray="6 4"
          />
          <text
            :x="frame.x + 10"
            :y="frame.y + 16"
            font-size="9.5"
            font-weight="800"
            class="font-mono"
            fill="var(--accent-light-hex)"
            letter-spacing="1.1"
          >
            {{ frame.title }}
          </text>
        </g>
      </g>

      <!-- Capa 2: Terrenos exteriores / Barro / Patios bajos -->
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
          <path
            v-if="gItem.mud && gItem.d"
            :d="gItem.d"
            :fill="`url(#mud-dots-${mapId})`"
            pointer-events="none"
          />
          <polygon
            v-if="gItem.mud && gItem.points"
            :points="gItem.points"
            :fill="`url(#mud-dots-${mapId})`"
            pointer-events="none"
          />
        </template>
      </g>

      <!-- Capa 3: Plataformas de salto / Balcones especiales -->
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

      <!-- Capa 4: Estructuras arquitectónicas reales (Salas techadas, Pasillos, Murallas, Torres) -->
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
                :fill="`url(#roof-hatch-${mapId})`"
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

      <!-- Capa 5: Escaleras / Detalles arquitectónicos internos -->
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

      <!-- Capa 6: Huellas / Placas especiales con resaltado declarativo -->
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
            :fill="isGeoHighlighted(fp) ? (fp.highlightFill || 'rgb(var(--bo3-rgb) / 0.34)') : (fp.fill || 'rgba(124, 58, 28, 0.55)')"
            :stroke="isGeoHighlighted(fp) ? (fp.highlightStroke || 'var(--accent-light-hex)') : (fp.stroke || '#b45309')"
            :stroke-width="isGeoHighlighted(fp) ? 2.2 : 1.5"
          />
        </g>
      </g>

      <!-- Capa 7: Vectores tácticos de categoría -->
      <g v-if="activeVectors.length">
        <g v-for="(vec, idx) in activeVectors" :key="`vec-${idx}`">
          <path
            :d="vec.d"
            fill="none"
            :stroke="vec.color || 'var(--accent-hover-hex)'"
            :stroke-width="vec.width || 2.6"
            :stroke-dasharray="vec.dash || '7 5'"
            stroke-linecap="round"
            opacity="0.82"
            :marker-end="vec.arrow ? `url(#shot-arrow-${mapId})` : undefined"
          />
          <text
            v-if="vec.label"
            :x="vec.lx"
            :y="vec.ly"
            :text-anchor="vec.anchor || 'middle'"
            font-size="9.5"
            font-weight="800"
            class="font-mono"
            :fill="vec.color || 'var(--accent-light-hex)'"
          >
            {{ vec.label }}
          </text>
        </g>
      </g>

      <!-- Capa 8: Etiquetas topográficas limpias de salas y sectores -->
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

      <!-- Capa 9: Líneas punteadas de disparo / vectores desde pines (shotTarget) -->
      <g>
        <template v-for="m in visibleMarkers" :key="`shot-${m.id}`">
          <g v-if="m.shotTarget">
            <line
              :x1="pctX(m.x)"
              :y1="pctY(m.y)"
              :x2="pctX(m.shotTarget.x)"
              :y2="pctY(m.shotTarget.y)"
              :stroke="m.shotTarget.color || 'var(--accent-hover-hex)'"
              :stroke-width="2.2 * pinScale"
              stroke-dasharray="5 4"
              :marker-end="`url(#shot-arrow-${mapId})`"
            />
            <g
              :class="isDev && devCoordsActive ? 'cursor-crosshair' : 'cursor-pointer'"
              @click.stop="handleMarkerClick(m, $event)"
              @mouseenter="hoveredMarker = m"
              @mouseleave="hoveredMarker = null"
            >
              <polygon
                :points="`${pctX(m.shotTarget.x)},${pctY(m.shotTarget.y) - 11 * pinScale} ${pctX(m.shotTarget.x) + 10 * pinScale},${pctY(m.shotTarget.y) + 8 * pinScale} ${pctX(m.shotTarget.x) - 10 * pinScale},${pctY(m.shotTarget.y) + 8 * pinScale}`"
                fill="#1a0d06"
                :stroke="m.shotTarget.color || 'var(--accent-hex)'"
                :stroke-width="2.2 * pinScale"
              />
              <text
                :x="pctX(m.shotTarget.x)"
                :y="pctY(m.shotTarget.y) + 18 * pinScale"
                text-anchor="middle"
                :font-size="8.5 * pinScale"
                font-weight="800"
                class="font-mono"
                :fill="m.shotTarget.color || 'var(--accent-light-hex)'"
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

      <!-- Capa 10: Pines Interactivos en Coordenadas Porcentuales (0-100) -->
      <g>
        <g
          v-for="m in visibleMarkers"
          :key="m.id"
          :class="isDev && devCoordsActive ? 'cursor-crosshair' : 'cursor-pointer'"
          @click.stop="handleMarkerClick(m, $event)"
          @mouseenter="hoveredMarker = m"
          @mouseleave="hoveredMarker = null"
        >
          <circle
            v-if="selectedMarkerId === m.id"
            :cx="pctX(m.x)"
            :cy="pctY(m.y)"
            :r="18.5 * pinScale"
            fill="none"
            :stroke="m.color"
            :stroke-width="1.8 * pinScale"
            stroke-opacity="0.55"
          />

          <circle
            :cx="pctX(m.x)"
            :cy="pctY(m.y)"
            :r="(selectedMarkerId === m.id ? 14 : 11.5) * pinScale"
            :fill="isMarkerChecked(m) ? '#06281e' : '#090b10'"
            :stroke="isMarkerChecked(m) ? '#10b981' : m.color"
            :stroke-width="(selectedMarkerId === m.id ? 3 : 2.1) * pinScale"
          />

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
</template>
