<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { registerActiveMapViewer } from '@/composables/useMapShortcuts'
import MapFilterBar from './mapViewer/MapFilterBar.vue'
import MapSvgStage from './mapViewer/MapSvgStage.vue'
import MapMarkerPanel from './mapViewer/MapMarkerPanel.vue'

/**
 * @typedef {import('@/types/hub').TacticalMapConfig} TacticalMapConfig
 * @typedef {import('@/types/hub').MapLevel} MapLevel
 * @typedef {import('@/types/hub').MapMarker} MapMarker
 */

const isDev = import.meta.env.DEV

const props = defineProps({
  /** @type {import('vue').PropType<TacticalMapConfig>} */
  config: { type: Object, required: true },
  backgroundImage: { type: String, default: '' },
  activeCategoryProp: { type: String, default: '' },
  activeLevelProp: { type: String, default: '' },
  checkedIds: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['update:category', 'update:level', 'toggle-check'])

const stageRef = ref(null)
const canvasW = computed(() => props.config.canvasWidth || 1000)
const canvasH = computed(() => props.config.canvasHeight || 580)

const activeLevelId = ref(props.activeLevelProp || props.config.levels[0]?.id || 'default')
const activeCategoryId = ref(props.activeCategoryProp || props.config.categories[0]?.id || 'all')
const activeSubGroup = ref('all')
const selectedMarkerId = ref(null)
const devCoordsActive = ref(false)

watch(() => props.activeCategoryProp, val => {
  if (val && val !== activeCategoryId.value) {
    activeCategoryId.value = val
    activeSubGroup.value = 'all'
  }
})

watch(() => props.activeLevelProp, val => {
  if (val && val !== activeLevelId.value) {
    activeLevelId.value = val
    stageRef.value?.resetView()
  }
})

const currentLevel = computed(() =>
  props.config.levels.find(l => l.id === activeLevelId.value) || props.config.levels[0]
)

const baseCamera = computed(() =>
  currentLevel.value?.camera || { x: 0, y: 0, w: canvasW.value, h: canvasH.value }
)

const currentCategory = computed(() =>
  props.config.categories.find(c => c.id === activeCategoryId.value) || null
)

const currentGeometry = computed(() => {
  const layerKey = currentLevel.value?.geometryLayer || 'default'
  return props.config.geometry[layerKey] || {
    sectorFrames: [], grounds: [], structures: [], footprints: [],
    ledges: [], stairs: [], labels: [], categoryVectors: {}
  }
})

function markerMatchesLevel(m, lvl, defaultLayer) {
  if ((m.geometryLayer || defaultLayer) !== lvl.geometryLayer) return false
  if (lvl.filterZone && m.zoneId && m.zoneId !== lvl.filterZone) return false
  return true
}

const visibleMarkers = computed(() => {
  const lvl = currentLevel.value
  const defaultLayer = props.config.levels[0]?.geometryLayer || 'default'
  return props.config.markers.filter(m => {
    if (!markerMatchesLevel(m, lvl, defaultLayer)) return false
    if (activeCategoryId.value !== 'all' && m.category !== activeCategoryId.value) return false
    if (activeSubGroup.value !== 'all' && m.group !== activeSubGroup.value) return false
    return true
  })
})

const levelPinCounts = computed(() => {
  const counts = {}
  const defaultLayer = props.config.levels[0]?.geometryLayer || 'default'
  props.config.levels.forEach(lvl => {
    counts[lvl.id] = props.config.markers.filter(m =>
      markerMatchesLevel(m, lvl, defaultLayer) &&
      (activeCategoryId.value === 'all' || m.category === activeCategoryId.value)
    ).length
  })
  return counts
})

const activeVectors = computed(() => {
  const vecMap = currentGeometry.value?.categoryVectors || {}
  return activeCategoryId.value === 'all'
    ? Object.values(vecMap).flat()
    : (vecMap[activeCategoryId.value] || [])
})

function resolvePublicAssetUrl(rawPath) {
  const trimmed = String(rawPath || '').trim()
  if (!trimmed) return ''
  if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) return trimmed
  const baseUrl = import.meta.env.BASE_URL || '/'
  if (trimmed.startsWith(baseUrl)) return trimmed
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  return `${normalizedBase}${trimmed.replace(/^\/+/, '')}`
}

const availableGroups = computed(() => currentCategory.value?.groups || [])
const resolvedBgImage = computed(() =>
  resolvePublicAssetUrl(props.backgroundImage || props.config.backgroundImage || '')
)

const selectedMarker = computed(() => {
  if (!selectedMarkerId.value) return null
  return visibleMarkers.value.find(m => m.id === selectedMarkerId.value) || null
})

watch(visibleMarkers, list => {
  if (!list.length) {
    selectedMarkerId.value = null
    return
  }
  if (!selectedMarkerId.value || !list.some(m => m.id === selectedMarkerId.value)) {
    selectedMarkerId.value = list[0].id
  }
}, { immediate: true })

function resetView() {
  stageRef.value?.resetView()
}

function clearSelection() {
  const hadSelection = Boolean(selectedMarkerId.value)
  selectedMarkerId.value = null
  stageRef.value?.clearHover?.()
  return hadSelection
}

defineExpose({ resetView, clearSelection })

let unregisterViewer = null
onMounted(() => {
  unregisterViewer = registerActiveMapViewer({ resetView, clearSelection })
})
onBeforeUnmount(() => {
  unregisterViewer?.()
})

function selectLevel(lvlId) {
  activeLevelId.value = lvlId
  stageRef.value?.resetView()
  emit('update:level', lvlId)
}

function selectCategory(catId) {
  activeCategoryId.value = catId
  activeSubGroup.value = 'all'
  emit('update:category', catId)

  // Auto-salto de nivel si la categoría seleccionada solo tiene pines en otro nivel
  if (visibleMarkers.value.length === 0 && catId !== 'all') {
    const defaultLayer = props.config.levels[0]?.geometryLayer || 'default'
    const targetLevel = props.config.levels.find(l =>
      props.config.markers.some(m => markerMatchesLevel(m, l, defaultLayer) && m.category === catId)
    )
    if (targetLevel) selectLevel(targetLevel.id)
  }
}
</script>

<template>
  <section class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-4">
    <MapFilterBar
      :title="config.title"
      :subtitle="config.subtitle"
      :levels="config.levels"
      :active-level-id="activeLevelId"
      :level-pin-counts="levelPinCounts"
      :categories="config.categories"
      :active-category-id="activeCategoryId"
      :available-groups="availableGroups"
      :active-sub-group="activeSubGroup"
      :current-category-label="currentCategory?.label || ''"
      :dev-coords-active="isDev && devCoordsActive"
      @select-level="selectLevel"
      @select-category="selectCategory"
      @select-subgroup="grpId => (activeSubGroup = grpId)"
      @toggle-dev-coords="devCoordsActive = !devCoordsActive"
    />

    <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
      <div class="xl:col-span-8">
        <MapSvgStage
          ref="stageRef"
          :map-id="config.mapId"
          :canvas-w="canvasW"
          :canvas-h="canvasH"
          :base-camera="baseCamera"
          :resolved-bg-image="resolvedBgImage"
          :current-geometry="currentGeometry"
          :active-geometry-layer="currentLevel?.geometryLayer || 'default'"
          :active-filter-zone="currentLevel?.filterZone || ''"
          :active-category-id="activeCategoryId"
          :active-vectors="activeVectors"
          :visible-markers="visibleMarkers"
          :selected-marker-id="selectedMarker?.id || null"
          :checked-ids="checkedIds"
          :dev-coords-active="isDev && devCoordsActive"
          @select-marker="m => (selectedMarkerId = m.id)"
        />
      </div>

      <div class="xl:col-span-4">
        <MapMarkerPanel
          :selected-marker="selectedMarker"
          :visible-markers="visibleMarkers"
          :current-level-label="currentLevel?.label || ''"
          :checked-ids="checkedIds"
          @select-marker="m => (selectedMarkerId = m.id)"
          @toggle-check="key => emit('toggle-check', key)"
        />
      </div>
    </div>
  </section>
</template>
