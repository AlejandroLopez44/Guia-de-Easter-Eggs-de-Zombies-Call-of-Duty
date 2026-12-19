import { ref, computed, watch } from 'vue'

const MIN_ZOOM = 1
const MAX_ZOOM = 2.6
const ZOOM_STEP = 0.35
const DRAG_THRESHOLD_PX = 5

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val))
}

/**
 * Composable unificado de Pan & Zoom para lienzos SVG 2D (Pointer Events + Wheel + Pinch-to-Zoom).
 * Normaliza deltas de pantalla al viewBox real renderizado (1:1) y protege clicks contra arrastres.
 */
export function useSvgPanZoom(svgElRef, baseCameraRef, canvasWidthRef) {
  const zoom = ref(MIN_ZOOM)
  const pan = ref({ x: 0, y: 0 }) // Desplazamiento en unidades SVG respecto al centro de baseCamera
  const isPanning = ref(false)

  const activePointers = new Map()
  let dragOriginClient = { x: 0, y: 0 }
  let hasExceededThreshold = false
  let lastPinchDist = null
  let lastPinchMid = null
  let suppressClickUntil = 0

  function getMaxPan(cam, z) {
    const vw = cam.w / z
    const vh = cam.h / z
    return {
      vw,
      vh,
      maxX: (cam.w - vw) / 2,
      maxY: (cam.h - vh) / 2
    }
  }

  function clampPan(nextX, nextY, cam = baseCameraRef.value, z = zoom.value) {
    const { maxX, maxY } = getMaxPan(cam, z)
    return {
      x: clamp(nextX, -maxX, maxX),
      y: clamp(nextY, -maxY, maxY)
    }
  }

  const currentBox = computed(() => {
    const cam = baseCameraRef.value
    const z = zoom.value
    const { vw, vh } = getMaxPan(cam, z)
    const clamped = clampPan(pan.value.x, pan.value.y, cam, z)
    const vx = cam.x + (cam.w - vw) / 2 - clamped.x
    const vy = cam.y + (cam.h - vh) / 2 - clamped.y
    return { vx, vy, vw, vh }
  })

  const computedViewBox = computed(() => {
    const { vx, vy, vw, vh } = currentBox.value
    return `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`
  })

  const pinScale = computed(() => {
    const cam = baseCameraRef.value
    const totalW = canvasWidthRef.value || 1000
    const camRatio = cam.w / totalW
    const raw = camRatio / Math.pow(zoom.value, 0.35)
    return clamp(raw, 0.46, 1.05)
  })

  // Al cambiar la cámara base (cambio de nivel/subzona), restablecer vista
  watch(
    () => [baseCameraRef.value.x, baseCameraRef.value.y, baseCameraRef.value.w, baseCameraRef.value.h],
    () => {
      resetView()
    }
  )

  function applyZoomAtClientPoint(targetZoom, clientX, clientY) {
    const el = svgElRef.value
    const cam = baseCameraRef.value
    const nextZ = +clamp(targetZoom, MIN_ZOOM, MAX_ZOOM).toFixed(3)

    if (nextZ <= MIN_ZOOM) {
      zoom.value = MIN_ZOOM
      pan.value = { x: 0, y: 0 }
      return
    }

    if (!el) {
      zoom.value = nextZ
      pan.value = clampPan(pan.value.x, pan.value.y, cam, nextZ)
      return
    }

    const rect = el.getBoundingClientRect()
    const fx = clamp((clientX - rect.left) / Math.max(1, rect.width), 0, 1)
    const fy = clamp((clientY - rect.top) / Math.max(1, rect.height), 0, 1)

    const { vx: oldVx, vy: oldVy, vw: oldVw, vh: oldVh } = currentBox.value
    const svgAnchorX = oldVx + fx * oldVw
    const svgAnchorY = oldVy + fy * oldVh

    const newVw = cam.w / nextZ
    const newVh = cam.h / nextZ
    const desiredVx = svgAnchorX - fx * newVw
    const desiredVy = svgAnchorY - fy * newVh

    const desiredPanX = cam.x + (cam.w - newVw) / 2 - desiredVx
    const desiredPanY = cam.y + (cam.h - newVh) / 2 - desiredVy

    zoom.value = nextZ
    pan.value = clampPan(desiredPanX, desiredPanY, cam, nextZ)
  }

  function zoomIn() {
    zoom.value = +clamp(zoom.value + ZOOM_STEP, MIN_ZOOM, MAX_ZOOM).toFixed(2)
    pan.value = clampPan(pan.value.x, pan.value.y)
  }

  function zoomOut() {
    const next = +clamp(zoom.value - ZOOM_STEP, MIN_ZOOM, MAX_ZOOM).toFixed(2)
    zoom.value = next
    pan.value = next <= MIN_ZOOM ? { x: 0, y: 0 } : clampPan(pan.value.x, pan.value.y)
  }

  function resetView() {
    zoom.value = MIN_ZOOM
    pan.value = { x: 0, y: 0 }
    isPanning.value = false
    activePointers.clear()
    lastPinchDist = null
    lastPinchMid = null
  }

  function onWheel(e) {
    const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16
    applyZoomAtClientPoint(zoom.value * factor, e.clientX, e.clientY)
  }

  function capturePointerSafely(pointerId) {
    const el = svgElRef.value
    if (!el || typeof el.setPointerCapture !== 'function') return
    try {
      if (!el.hasPointerCapture(pointerId)) {
        el.setPointerCapture(pointerId)
      }
    } catch {
      // ignore synthetic pointer errors
    }
  }

  function releasePointerSafely(pointerId) {
    const el = svgElRef.value
    if (!el || typeof el.releasePointerCapture !== 'function') return
    try {
      if (el.hasPointerCapture(pointerId)) {
        el.releasePointerCapture(pointerId)
      }
    } catch {
      // ignore release errors
    }
  }

  function getTwoPointersMetrics() {
    const pts = Array.from(activePointers.values())
    const p1 = pts[0]
    const p2 = pts[1]
    return {
      dist: Math.hypot(p2.x - p1.x, p2.y - p1.y),
      mid: { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
    }
  }

  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY })

    if (activePointers.size === 1) {
      dragOriginClient = { x: e.clientX, y: e.clientY }
      hasExceededThreshold = false
      lastPinchDist = null
      lastPinchMid = null
    } else if (activePointers.size === 2) {
      // Pinch-to-zoom con dos dedos: capturamos ambos punteros inmediatamente
      hasExceededThreshold = true
      isPanning.value = true
      for (const pid of activePointers.keys()) {
        capturePointerSafely(pid)
      }
      const metrics = getTwoPointersMetrics()
      lastPinchDist = Math.max(10, metrics.dist)
      lastPinchMid = metrics.mid
    }
  }

  function onPointerMove(e) {
    if (!activePointers.has(e.pointerId)) return
    const prev = activePointers.get(e.pointerId)
    const curr = { x: e.clientX, y: e.clientY }
    activePointers.set(e.pointerId, curr)

    const el = svgElRef.value
    if (!el) return
    const rect = el.getBoundingClientRect()

    // Caso 1: Pinch-to-zoom + paneo simultáneo a dos dedos
    if (activePointers.size === 2) {
      const { dist, mid } = getTwoPointersMetrics()
      if (lastPinchDist && lastPinchMid) {
        const ratio = dist / Math.max(10, lastPinchDist)
        applyZoomAtClientPoint(zoom.value * ratio, mid.x, mid.y)

        if (zoom.value > MIN_ZOOM) {
          const { vw, vh } = currentBox.value
          const dxSvg = (mid.x - lastPinchMid.x) * (vw / Math.max(1, rect.width))
          const dySvg = (mid.y - lastPinchMid.y) * (vh / Math.max(1, rect.height))
          pan.value = clampPan(pan.value.x + dxSvg, pan.value.y + dySvg)
        }
      }
      lastPinchDist = Math.max(10, dist)
      lastPinchMid = mid
      return
    }

    // Caso 2: Arrastre con un puntero (solo cuando hay zoom > 1)
    if (activePointers.size === 1 && zoom.value > MIN_ZOOM) {
      const totalMoved = Math.hypot(
        curr.x - dragOriginClient.x,
        curr.y - dragOriginClient.y
      )
      if (!hasExceededThreshold && totalMoved < DRAG_THRESHOLD_PX) {
        return
      }

      if (!hasExceededThreshold) {
        hasExceededThreshold = true
        isPanning.value = true
        capturePointerSafely(e.pointerId)
      }

      const { vw, vh } = currentBox.value
      const scaleX = vw / Math.max(1, rect.width)
      const scaleY = vh / Math.max(1, rect.height)
      const dxSvg = (curr.x - prev.x) * scaleX
      const dySvg = (curr.y - prev.y) * scaleY

      pan.value = clampPan(pan.value.x + dxSvg, pan.value.y + dySvg)
    }
  }

  function onPointerUp(e) {
    if (!activePointers.has(e.pointerId)) return
    releasePointerSafely(e.pointerId)
    activePointers.delete(e.pointerId)

    if (hasExceededThreshold) {
      suppressClickUntil = performance.now() + 90
    }

    if (activePointers.size < 2) {
      lastPinchDist = null
      lastPinchMid = null
    }

    if (activePointers.size === 1) {
      const remaining = Array.from(activePointers.values())[0]
      dragOriginClient = { x: remaining.x, y: remaining.y }
    } else if (activePointers.size === 0) {
      isPanning.value = false
      hasExceededThreshold = false
    }
  }

  function shouldSuppressClick() {
    return hasExceededThreshold || performance.now() < suppressClickUntil
  }

  return {
    zoom,
    pan,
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
  }
}
