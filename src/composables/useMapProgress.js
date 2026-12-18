import { reactive, computed, watch } from 'vue'
import { MAPS_REGISTRY, getMapById } from '@/data/mapsRegistry'

const STORAGE_PREFIX = 'aether_hub_progress_'
const LAST_MAP_KEY = 'aether_hub_last_map'

export const PLAYER_PALETTE = [
  { id: 'p1', defaultName: 'Jugador 1', hex: '#22d3ee', bgClass: 'bg-cyan-400/12', borderClass: 'border-cyan-400/40', textClass: 'text-cyan-300', dotClass: 'bg-cyan-400' },
  { id: 'p2', defaultName: 'Jugador 2', hex: '#fb923c', bgClass: 'bg-orange-400/12', borderClass: 'border-orange-400/40', textClass: 'text-orange-300', dotClass: 'bg-orange-400' },
  { id: 'p3', defaultName: 'Jugador 3', hex: '#34d399', bgClass: 'bg-emerald-400/12', borderClass: 'border-emerald-400/40', textClass: 'text-emerald-300', dotClass: 'bg-emerald-400' },
  { id: 'p4', defaultName: 'Jugador 4', hex: '#c084fc', bgClass: 'bg-purple-400/12', borderClass: 'border-purple-400/40', textClass: 'text-purple-300', dotClass: 'bg-purple-400' }
]

const mapStores = reactive({})
const hubMeta = reactive({
  lastMapId: loadLastMapId()
})

function cloneDeep(val) {
  return JSON.parse(JSON.stringify(val ?? {}))
}

function loadLastMapId() {
  try {
    return localStorage.getItem(LAST_MAP_KEY) || null
  } catch {
    return null
  }
}

export function setLastActiveMap(mapId) {
  const meta = getMapById(mapId)
  if (!meta || meta.status !== 'available') return
  hubMeta.lastMapId = mapId
  try {
    localStorage.setItem(LAST_MAP_KEY, mapId)
  } catch {
    // ignore storage quota errors
  }
}

function buildDefaultState(mapMeta) {
  return {
    playerCount: mapMeta?.defaultPlayers || 1,
    players: PLAYER_PALETTE.map(p => ({
      id: p.id,
      name: p.defaultName
    })),
    checks: {},
    assignments: cloneDeep(mapMeta?.defaultAssignments || {}),
    extra: cloneDeep(mapMeta?.defaultExtra || {}),
    updatedAt: null,
    savePulse: 0
  }
}

function mergeExtra(defaultExtra, savedExtra) {
  const base = cloneDeep(defaultExtra)
  if (!savedExtra || typeof savedExtra !== 'object') return base
  const out = { ...base, ...savedExtra }
  for (const key of Object.keys(base)) {
    if (
      base[key] &&
      typeof base[key] === 'object' &&
      !Array.isArray(base[key]) &&
      savedExtra[key] &&
      typeof savedExtra[key] === 'object' &&
      !Array.isArray(savedExtra[key])
    ) {
      out[key] = { ...base[key], ...savedExtra[key] }
    }
  }
  return out
}

function loadMapState(mapId) {
  const mapMeta = getMapById(mapId)
  const def = buildDefaultState(mapMeta)
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + mapId)
    if (!raw) return def
    const parsed = JSON.parse(raw)
    const count = Math.min(4, Math.max(1, Number(parsed.playerCount) || def.playerCount))

    const players = PLAYER_PALETTE.map((pal, idx) => {
      const savedName = parsed.players?.[idx]?.name || parsed.players?.[pal.id]
      return {
        id: pal.id,
        name: typeof savedName === 'string' && savedName.trim() ? savedName.trim().slice(0, 16) : pal.defaultName
      }
    })

    return {
      playerCount: count,
      players,
      checks: parsed.checks && typeof parsed.checks === 'object' ? { ...parsed.checks } : {},
      assignments: { ...def.assignments, ...(parsed.assignments || {}) },
      extra: mergeExtra(def.extra, parsed.extra),
      updatedAt: parsed.updatedAt || null,
      savePulse: 0
    }
  } catch {
    return def
  }
}

function persistMapState(mapId, state) {
  try {
    const payload = {
      playerCount: state.playerCount,
      players: state.players,
      checks: state.checks,
      assignments: state.assignments,
      extra: state.extra,
      updatedAt: state.updatedAt
    }
    localStorage.setItem(STORAGE_PREFIX + mapId, JSON.stringify(payload))
  } catch {
    // ignore storage errors
  }
}

function ensureStore(mapId) {
  if (!mapStores[mapId]) {
    mapStores[mapId] = loadMapState(mapId)

    watch(
      () => [
        mapStores[mapId].playerCount,
        mapStores[mapId].players,
        mapStores[mapId].checks,
        mapStores[mapId].assignments,
        mapStores[mapId].extra
      ],
      () => {
        mapStores[mapId].updatedAt = Date.now()
        mapStores[mapId].savePulse = Date.now()
        persistMapState(mapId, mapStores[mapId])
      },
      { deep: true }
    )
  }
  return mapStores[mapId]
}

// codificación UTF-8 segura en Base64 para códigos de sincronización
function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  bytes.forEach(b => { bin += String.fromCharCode(b) })
  return btoa(bin)
}

function base64ToUtf8(b64) {
  const bin = atob(b64)
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function useMapProgress(mapId) {
  const mapMeta = getMapById(mapId)
  const state = ensureStore(mapId)

  const activePlayers = computed(() =>
    state.players.slice(0, state.playerCount).map((p, index) => ({
      ...PLAYER_PALETTE[index],
      id: p.id,
      name: p.name || PLAYER_PALETTE[index].defaultName
    }))
  )

  const globalProgress = computed(() => {
    const keys = mapMeta?.globalKeys || []
    if (!keys.length) return { done: 0, total: 0, pct: 0 }
    const done = keys.filter(k => !!state.checks[k]).length
    const total = keys.length
    const pct = Math.round((done / total) * 100)
    return { done, total, pct }
  })

  function getTabProgress(tabId) {
    const keys = mapMeta?.trackedKeys?.[tabId]
    if (!keys || !keys.length) return null
    const done = keys.filter(k => !!state.checks[k]).length
    return { done, total: keys.length }
  }

  function isChecked(key) {
    return !!state.checks[key]
  }

  function toggleCheck(key) {
    state.checks[key] = !state.checks[key]
  }

  function setCheck(key, val) {
    state.checks[key] = !!val
  }

  function setPlayerCount(count) {
    const clamped = Math.min(4, Math.max(1, Number(count) || 1))
    state.playerCount = clamped
  }

  function updatePlayerName(playerId, newName) {
    const idx = state.players.findIndex(p => p.id === playerId)
    if (idx === -1) return
    const clean = String(newName || '').trim().slice(0, 16)
    state.players[idx].name = clean || PLAYER_PALETTE[idx].defaultName
  }

  function getAssignment(assignKey, fallback = 'all') {
    const raw = state.assignments[assignKey] || fallback
    const normalized = raw === 'both' ? 'all' : raw
    if (state.playerCount === 1) {
      return {
        value: 'p1',
        label: state.players[0].name,
        hex: PLAYER_PALETTE[0].hex,
        isShared: false
      }
    }
    if (normalized === 'all') {
      return {
        value: 'all',
        label: state.playerCount === 2 ? 'Ambos' : 'Escuadra',
        hex: '#d4a359',
        isShared: true
      }
    }
    const pIndex = PLAYER_PALETTE.findIndex(p => p.id === normalized)
    if (pIndex !== -1 && pIndex < state.playerCount) {
      return {
        value: normalized,
        label: state.players[pIndex].name,
        hex: PLAYER_PALETTE[pIndex].hex,
        isShared: false
      }
    }
    // Si el jugador asignado excede el conteo actual, mostramos Equipo/Ambos
    return {
      value: 'all',
      label: state.playerCount === 2 ? 'Ambos' : 'Escuadra',
      hex: '#d4a359',
      isShared: true
    }
  }

  function cycleAssignment(assignKey, fallback = 'all') {
    if (state.playerCount <= 1) return
    const activeIds = state.players.slice(0, state.playerCount).map(p => p.id)
    const sequence = [...activeIds, 'all']
    const current = getAssignment(assignKey, fallback).value
    const idx = sequence.indexOf(current)
    const next = sequence[(idx + 1) % sequence.length]
    state.assignments[assignKey] = next
  }

  function resetMapProgress(keepPlayers = true) {
    const def = buildDefaultState(mapMeta)
    const savedCount = state.playerCount
    const savedPlayers = cloneDeep(state.players)
    const currentTab = state.extra?.activeTab || def.extra?.activeTab

    state.checks = {}
    state.assignments = cloneDeep(def.assignments)
    state.extra = cloneDeep(def.extra)
    if (currentTab && state.extra) {
      state.extra.activeTab = currentTab
    }

    if (keepPlayers) {
      state.playerCount = savedCount
      state.players = savedPlayers
    } else {
      state.playerCount = def.playerCount
      state.players = def.players
    }
  }

  function exportProgressCode() {
    const activeChecks = Object.keys(state.checks).filter(k => !!state.checks[k])
    const compactPayload = {
      v: 1,
      m: mapId,
      pc: state.playerCount,
      pl: state.players.map(p => p.name),
      c: activeChecks,
      a: state.assignments,
      x: state.extra
    }
    const json = JSON.stringify(compactPayload)
    return `ATH1:${mapId}:${utf8ToBase64(json)}`
  }

  function importProgressCode(rawInput) {
    const trimmed = String(rawInput || '').trim()
    if (!trimmed) {
      return { ok: false, error: 'Pega un código de sincronización válido.' }
    }

    try {
      let parsed
      if (trimmed.startsWith('ATH1:')) {
        const parts = trimmed.split(':')
        if (parts.length < 3) {
          return { ok: false, error: 'Formato de código táctico incompleto.' }
        }
        const codeMapId = parts[1]
        if (codeMapId !== mapId) {
          const otherMap = getMapById(codeMapId)
          return {
            ok: false,
            error: `Este código pertenece a "${otherMap?.name || codeMapId}", no a "${mapMeta?.name || mapId}".`
          }
        }
        const b64 = parts.slice(2).join(':')
        parsed = JSON.parse(base64ToUtf8(b64))
      } else {
        parsed = JSON.parse(trimmed)
        if (parsed.m && parsed.m !== mapId) {
          return {
            ok: false,
            error: `El JSON pertenece al mapa "${parsed.m}", no a "${mapId}".`
          }
        }
      }

      const def = buildDefaultState(mapMeta)
      if (parsed.pc) {
        state.playerCount = Math.min(4, Math.max(1, Number(parsed.pc) || def.playerCount))
      }
      if (Array.isArray(parsed.pl)) {
        PLAYER_PALETTE.forEach((pal, i) => {
          const nm = parsed.pl[i]
          state.players[i].name = typeof nm === 'string' && nm.trim() ? nm.trim().slice(0, 16) : pal.defaultName
        })
      }
      if (Array.isArray(parsed.c)) {
        const nextChecks = {}
        parsed.c.forEach(k => { nextChecks[k] = true })
        state.checks = nextChecks
      } else if (parsed.checks && typeof parsed.checks === 'object') {
        state.checks = { ...parsed.checks }
      }
      if (parsed.a && typeof parsed.a === 'object') {
        state.assignments = { ...def.assignments, ...parsed.a }
      }
      if (parsed.x && typeof parsed.x === 'object') {
        state.extra = mergeExtra(def.extra, parsed.x)
      }

      return { ok: true }
    } catch {
      return { ok: false, error: 'No se pudo decodificar el código. Verifica que esté copiado completo.' }
    }
  }

  return {
    mapMeta,
    state,
    activePlayers,
    globalProgress,
    getTabProgress,
    isChecked,
    toggleCheck,
    setCheck,
    setPlayerCount,
    updatePlayerName,
    getAssignment,
    cycleAssignment,
    resetMapProgress,
    exportProgressCode,
    importProgressCode
  }
}

export function useHubOverview() {
  // Asegura inicializar stores de todos los mapas disponibles para reactividad en el Hub
  const availableMaps = MAPS_REGISTRY.filter(m => m.status === 'available')
  availableMaps.forEach(m => ensureStore(m.id))

  const mapCardsSummary = computed(() =>
    MAPS_REGISTRY.map(meta => {
      if (meta.status !== 'available') {
        return {
          ...meta,
          done: 0,
          total: 0,
          pct: 0,
          isCompleted: false,
          inProgress: false,
          updatedAt: null
        }
      }
      const st = ensureStore(meta.id)
      const total = meta.globalKeys.length
      const done = meta.globalKeys.filter(k => !!st.checks[k]).length
      const pct = total ? Math.round((done / total) * 100) : 0
      return {
        ...meta,
        done,
        total,
        pct,
        isCompleted: total > 0 && done === total,
        inProgress: done > 0 && done < total,
        updatedAt: st.updatedAt,
        playerCount: st.playerCount
      }
    })
  )

  const stats = computed(() => {
    const avail = mapCardsSummary.value.filter(m => m.status === 'available')
    const completedCount = avail.filter(m => m.isCompleted).length
    const totalDoneSteps = avail.reduce((acc, m) => acc + m.done, 0)
    const totalSteps = avail.reduce((acc, m) => acc + m.total, 0)
    return {
      availableCount: avail.length,
      totalMapsCount: MAPS_REGISTRY.length,
      completedCount,
      totalDoneSteps,
      totalSteps
    }
  })

  const lastSessionMap = computed(() => {
    const avail = mapCardsSummary.value.filter(m => m.status === 'available')
    if (hubMeta.lastMapId) {
      const found = avail.find(m => m.id === hubMeta.lastMapId)
      if (found) return found
    }
    const withProgress = [...avail]
      .filter(m => m.done > 0 || m.updatedAt)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
    return withProgress[0] || avail[0] || null
  })

  return {
    mapCardsSummary,
    stats,
    lastSessionMap
  }
}
