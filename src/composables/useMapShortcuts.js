import { onMounted, onUnmounted } from 'vue'

/**
 * Pila de controladores de instancias activas de `TacticalMapViewer.vue` en pantalla.
 * Solo contiene un elemento cuando la pestaña activa renderiza el visor topográfico 2D.
 * @type {Array<{ resetView: () => void, clearSelection: () => boolean }>}
 */
const activeViewerStack = []

/**
 * Registra una instancia montada del visor 2D para responder a los atajos `R` y `Escape`
 * sin acoplar `StickyMapHeader` ni las vistas de mapa a la estructura interna del visor.
 * @param {{ resetView: () => void, clearSelection: () => boolean }} controller
 * @returns {() => void} Función de limpieza al desmontar el visor.
 */
export function registerActiveMapViewer(controller) {
  activeViewerStack.push(controller)
  return () => {
    const idx = activeViewerStack.lastIndexOf(controller)
    if (idx !== -1) {
      activeViewerStack.splice(idx, 1)
    }
  }
}

function getActiveViewer() {
  return activeViewerStack[activeViewerStack.length - 1] || null
}

function isEditableTarget(target) {
  if (!target || typeof target !== 'object') return false
  const tag = String(target.tagName || '').toUpperCase()
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true
  if (target.isContentEditable) return true
  return false
}

/**
 * Composable de atajos de teclado para segundo monitor en vistas `/map/:id`.
 * Ignora automáticamente combinaciones con `Ctrl`/`Meta`/`Alt` y campos de texto editables.
 *
 * @param {Object} options
 * @param {() => Array<{ id: string }>} options.getTabs
 * @param {(tabId: string) => void} options.onSelectTab
 * @param {() => boolean} options.hasBlockingModal
 * @param {() => boolean} options.isShortcutsOpen
 * @param {() => void} options.toggleShortcuts
 * @param {() => boolean} options.closeTopOverlay
 */
export function useMapShortcuts({
  getTabs,
  onSelectTab,
  hasBlockingModal,
  isShortcutsOpen,
  toggleShortcuts,
  closeTopOverlay
}) {
  function handleKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (isEditableTarget(event.target)) return

    const key = event.key

    // 1. Escape: cierra el modal/panel activo o deselecciona el pin/tooltip del visor 2D
    if (key === 'Escape') {
      if (closeTopOverlay?.()) {
        event.preventDefault()
        return
      }
      const viewer = getActiveViewer()
      if (viewer?.clearSelection?.()) {
        event.preventDefault()
      }
      return
    }

    // 2. ?: alterna la guía rápida de atajos (si no hay otro modal bloqueante abierto)
    if (key === '?') {
      if (isShortcutsOpen?.()) {
        event.preventDefault()
        toggleShortcuts?.()
        return
      }
      if (!hasBlockingModal?.()) {
        event.preventDefault()
        toggleShortcuts?.()
      }
      return
    }

    // Bloquear atajos de navegación/mapa mientras haya un modal abierto
    if (hasBlockingModal?.()) return

    // 3. 1–5: salto directo a la pestaña correspondiente del mapa activo
    if (key >= '1' && key <= '5') {
      const idx = Number(key) - 1
      const tabs = getTabs?.() || []
      if (tabs[idx]) {
        event.preventDefault()
        onSelectTab?.(tabs[idx].id)
      }
      return
    }

    // 4. R: restablece zoom y encuadre del plano 2D si el visor está montado en la pestaña activa
    if (key === 'r' || key === 'R') {
      const viewer = getActiveViewer()
      if (viewer?.resetView) {
        event.preventDefault()
        viewer.resetView()
      }
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeyDown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeyDown)
  })
}
