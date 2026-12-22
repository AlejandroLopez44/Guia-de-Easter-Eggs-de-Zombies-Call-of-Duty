import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useMapProgress } from '@/composables/useMapProgress'

/** @typedef {import('@/types/hub').SyncPreviewResult} SyncPreviewResult */

/**
 * Capa de transporte desacoplada para detectar enlaces `#/map/:id?sync=ATH1:...`,
 * generar una vista previa segura sin mutar `localStorage` y limpiar siempre la URL.
 * @param {string} mapId
 */
export function useUrlSyncImport(mapId) {
  const route = useRoute()
  const router = useRouter()
  const {
    mapMeta,
    state,
    activePlayers,
    globalProgress,
    previewProgressCode,
    importProgressCode
  } = useMapProgress(mapId)

  const showIncomingSyncModal = ref(false)
  /** @type {import('vue').Ref<SyncPreviewResult|null>} */
  const incomingPreview = ref(null)

  const localSnapshot = computed(() => ({
    pct: globalProgress.value.pct,
    checkedCount: globalProgress.value.done,
    totalSteps: globalProgress.value.total,
    playerCount: state.playerCount,
    players: activePlayers.value.map(p => p.name)
  }))

  function clearSyncQueryParam() {
    if (!route.query || !('sync' in route.query)) return
    const cleanQuery = { ...route.query }
    delete cleanQuery.sync
    router.replace({ path: route.path, query: cleanQuery })
  }

  watch(
    () => [route.params.id, route.query.sync],
    ([routeMapId, rawSyncQuery]) => {
      if (routeMapId && String(routeMapId) !== mapId) return
      const rawValue = Array.isArray(rawSyncQuery) ? rawSyncQuery[0] : rawSyncQuery
      if (typeof rawValue !== 'string' || !rawValue.trim()) return

      incomingPreview.value = previewProgressCode(rawValue)
      showIncomingSyncModal.value = true
    },
    { immediate: true }
  )

  function confirmIncomingSync() {
    if (!incomingPreview.value?.valid) {
      dismissIncomingSync()
      return
    }
    const res = importProgressCode(incomingPreview.value.rawCode)
    if (!res.ok) {
      incomingPreview.value = {
        ...incomingPreview.value,
        valid: false,
        error: res.error || 'No se pudo aplicar el código recibido.'
      }
      return
    }
    showIncomingSyncModal.value = false
    incomingPreview.value = null
    clearSyncQueryParam()
  }

  function dismissIncomingSync() {
    showIncomingSyncModal.value = false
    incomingPreview.value = null
    clearSyncQueryParam()
  }

  return {
    mapMeta,
    showIncomingSyncModal,
    incomingPreview,
    localSnapshot,
    confirmIncomingSync,
    dismissIncomingSync
  }
}
