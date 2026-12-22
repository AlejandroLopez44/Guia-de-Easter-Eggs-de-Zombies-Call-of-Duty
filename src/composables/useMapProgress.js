import { reactive, computed, watch } from 'vue'
import { MAPS_REGISTRY, getMapById } from '@/data/mapsRegistry'

/**
 * @typedef {import('@/types/hub').MapDescriptor} MapDescriptor
 * @typedef {import('@/types/hub').SquadPlayer} SquadPlayer
 * @typedef {import('@/types/hub').MapProgressState} MapProgressState
 * @typedef {import('@/types/hub').SyncPayload} SyncPayload
 * @typedef {import('@/types/hub').SyncPreviewResult} SyncPreviewResult
 */

const STORAGE_PREFIX = 'aether_hub_progress_'
const LAST_MAP_KEY = 'aether_hub_last_map'
const FORBIDDEN_PROTO_KEYS = new Set(['__proto__', 'constructor', 'prototype'])
const VALID_ASSIGNMENTS = new Set(['p1', 'p2', 'p3', 'p4', 'all'])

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

/**
 * @param {MapDescriptor|null} mapMeta
 * @returns {MapProgressState}
 */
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

function isPlainObject(val) {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false
  const proto = Object.getPrototypeOf(val)
  return proto === Object.prototype || proto === null
}

/**
 * Valida recursivamente y clona un objeto/valor JSON descartando cualquier intento
 * de contaminación de prototipo (__proto__, constructor, prototype).
 * @param {any} node
 * @param {number} [depth=0]
 * @returns {{ ok: boolean, value?: any, error?: string }}
 */
function sanitizeSafeJsonNode(node, depth = 0) {
  if (depth > 8) {
    return { ok: false, error: 'Estructura adicional (x) excede la profundidad máxima permitida.' }
  }
  if (node === null || typeof node === 'boolean' || typeof node === 'string') {
    return { ok: true, value: node }
  }
  if (typeof node === 'number') {
    if (!Number.isFinite(node)) {
      return { ok: false, error: 'Valor numérico inválido detectado en el código.' }
    }
    return { ok: true, value: node }
  }
  if (Array.isArray(node)) {
    if (node.length > 500) {
      return { ok: false, error: 'Arreglo demasiado extenso en los datos del mapa.' }
    }
    const outArr = []
    for (const item of node) {
      const res = sanitizeSafeJsonNode(item, depth + 1)
      if (!res.ok) return res
      outArr.push(res.value)
    }
    return { ok: true, value: outArr }
  }
  if (isPlainObject(node)) {
    const ownNames = Object.getOwnPropertyNames(node)
    if (ownNames.length > 300) {
      return { ok: false, error: 'Objeto con demasiadas propiedades en los datos del mapa.' }
    }
    const outObj = {}
    for (const key of ownNames) {
      if (FORBIDDEN_PROTO_KEYS.has(key)) {
        return { ok: false, error: 'Código rechazado por seguridad: contiene claves reservadas de prototipo.' }
      }
      const res = sanitizeSafeJsonNode(node[key], depth + 1)
      if (!res.ok) return res
      outObj[key] = res.value
    }
    return { ok: true, value: outObj }
  }
  return { ok: false, error: 'Tipo de dato no soportado en el estado adicional (x).' }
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

/**
 * Construye un enlace completo compatible con Hash Router y GitHub Pages para compartir partida.
 * @param {string} mapId
 * @param {string} code
 * @returns {string}
 */
export function buildSyncUrl(mapId, code) {
  const cleanCode = String(code || '').trim()
  if (typeof window === 'undefined') {
    return `#/map/${mapId}?sync=${encodeURIComponent(cleanCode)}`
  }
  return `${window.location.origin}${window.location.pathname}#/map/${mapId}?sync=${encodeURIComponent(cleanCode)}`
}

/**
 * Valida y normaliza de forma pura (sin efectos secundarios ni mutación de estado) un código `ATH1:` o JSON.
 * @param {string} rawInput
 * @param {string|null} [expectedMapId=null]
 */
function validateSyncCodePayload(rawInput, expectedMapId = null) {
  const trimmed = String(rawInput || '').trim()
  const expectedMeta = expectedMapId ? getMapById(expectedMapId) : null
  const fallbackTotal = expectedMeta?.globalKeys?.length || 0

  if (!trimmed) {
    return {
      ok: false,
      error: 'Pega un código de sincronización válido.',
      mapId: expectedMapId || undefined,
      totalSteps: fallbackTotal,
      rawCode: trimmed
    }
  }

  let parsed
  let headerMapId = null
  try {
    if (trimmed.startsWith('ATH1:')) {
      const parts = trimmed.split(':')
      headerMapId = parts[1]
      const b64 = parts.slice(2).join(':').trim()
      if (parts.length < 3 || !headerMapId || !b64) {
        return {
          ok: false,
          error: 'Formato de código táctico ATH1 incompleto o truncado.',
          mapId: expectedMapId || headerMapId || undefined,
          totalSteps: fallbackTotal,
          rawCode: trimmed
        }
      }
      if (expectedMapId && headerMapId !== expectedMapId) {
        const otherMap = getMapById(headerMapId)
        return {
          ok: false,
          error: `Este código pertenece a "${otherMap?.name || headerMapId}", no a "${expectedMeta?.name || expectedMapId}".`,
          mapId: headerMapId,
          totalSteps: fallbackTotal,
          rawCode: trimmed
        }
      }
      parsed = JSON.parse(base64ToUtf8(b64))
    } else {
      parsed = JSON.parse(trimmed)
    }
  } catch {
    return {
      ok: false,
      error: 'No se pudo decodificar el código. Verifica que esté copiado completo y sin cortes.',
      mapId: expectedMapId || headerMapId || undefined,
      totalSteps: fallbackTotal,
      rawCode: trimmed
    }
  }

  if (!isPlainObject(parsed)) {
    return {
      ok: false,
      error: 'Estructura inválida: el código decodificado no es un objeto de progreso.',
      mapId: expectedMapId || undefined,
      totalSteps: fallbackTotal,
      rawCode: trimmed
    }
  }

  for (const ownKey of Object.getOwnPropertyNames(parsed)) {
    if (FORBIDDEN_PROTO_KEYS.has(ownKey)) {
      return {
        ok: false,
        error: 'Código rechazado por seguridad: contiene claves reservadas no permitidas.',
        mapId: expectedMapId || undefined,
        totalSteps: fallbackTotal,
        rawCode: trimmed
      }
    }
  }

  if (parsed.v !== 1) {
    return {
      ok: false,
      error: `Versión de código incompatible o no soportada (recibido v=${String(parsed.v ?? '?')}, se requiere v=1).`,
      mapId: expectedMapId || undefined,
      totalSteps: fallbackTotal,
      rawCode: trimmed
    }
  }

  const targetMapId = expectedMapId || (typeof parsed.m === 'string' ? parsed.m : '')
  if (typeof parsed.m !== 'string' || !targetMapId || parsed.m !== targetMapId || (headerMapId && parsed.m !== headerMapId)) {
    const otherMap = typeof parsed.m === 'string' ? getMapById(parsed.m) : null
    return {
      ok: false,
      error: `Este código pertenece a "${otherMap?.name || parsed.m || 'otro mapa'}", no a "${expectedMeta?.name || targetMapId || 'este mapa'}".`,
      mapId: typeof parsed.m === 'string' ? parsed.m : undefined,
      totalSteps: fallbackTotal,
      rawCode: trimmed
    }
  }

  const targetMeta = getMapById(targetMapId)
  if (!targetMeta || targetMeta.status !== 'available') {
    return {
      ok: false,
      error: `El mapa "${targetMapId}" no está disponible actualmente en el Hub.`,
      mapId: targetMapId,
      totalSteps: fallbackTotal,
      rawCode: trimmed
    }
  }

  const def = buildDefaultState(targetMeta)
  const totalSteps = targetMeta.globalKeys?.length || 0

  // 1. Validar y acotar pc (1..4)
  let nextPlayerCount = def.playerCount
  if (parsed.pc !== undefined) {
    if (typeof parsed.pc !== 'number' || !Number.isFinite(parsed.pc) || !Number.isInteger(parsed.pc)) {
      return {
        ok: false,
        error: 'El número de jugadores (pc) del código es inválido.',
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    nextPlayerCount = Math.min(4, Math.max(1, parsed.pc))
  }

  // 2. Validar y sanitizar pl (nombres de jugadores)
  let nextPlayerNames = PLAYER_PALETTE.map(pal => pal.defaultName)
  if (parsed.pl !== undefined) {
    if (!Array.isArray(parsed.pl) || parsed.pl.length > 8 || !parsed.pl.every(item => typeof item === 'string')) {
      return {
        ok: false,
        error: 'La lista de jugadores (pl) está corrupta o tiene tipos inválidos.',
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    nextPlayerNames = PLAYER_PALETTE.map((pal, i) => {
      const clean = (parsed.pl[i] || '').trim().slice(0, 16)
      return clean || pal.defaultName
    })
  }

  // 3. Validar c (arreglo de claves de progreso)
  if (!Array.isArray(parsed.c) || parsed.c.length > 500) {
    return {
      ok: false,
      error: 'La lista de objetivos marcados (c) falta o es inválida.',
      mapId: targetMapId,
      totalSteps,
      rawCode: trimmed
    }
  }
  const nextChecks = {}
  for (const key of parsed.c) {
    if (typeof key !== 'string') {
      return {
        ok: false,
        error: 'La lista de objetivos marcados (c) contiene elementos no textuales.',
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    const cleanKey = key.trim()
    if (!cleanKey || cleanKey.length > 64 || FORBIDDEN_PROTO_KEYS.has(cleanKey)) {
      return {
        ok: false,
        error: 'La lista de objetivos marcados (c) contiene claves inválidas.',
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    nextChecks[cleanKey] = true
  }

  // 4. Validar a (objeto plano de asignaciones válidas 'p1'..'p4'|'all')
  const nextAssignments = { ...def.assignments }
  if (parsed.a !== undefined) {
    if (!isPlainObject(parsed.a)) {
      return {
        ok: false,
        error: 'El registro de asignaciones (a) tiene un formato inválido.',
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    for (const assignKey of Object.getOwnPropertyNames(parsed.a)) {
      if (FORBIDDEN_PROTO_KEYS.has(assignKey) || !assignKey.trim() || assignKey.length > 64) {
        return {
          ok: false,
          error: 'El registro de asignaciones (a) contiene claves no permitidas.',
          mapId: targetMapId,
          totalSteps,
          rawCode: trimmed
        }
      }
      const rawAssign = parsed.a[assignKey]
      const normalizedAssign = rawAssign === 'both' ? 'all' : rawAssign
      if (typeof normalizedAssign !== 'string' || !VALID_ASSIGNMENTS.has(normalizedAssign)) {
        return {
          ok: false,
          error: `Asignación de jugador inválida en "${assignKey}".`,
          mapId: targetMapId,
          totalSteps,
          rawCode: trimmed
        }
      }
      nextAssignments[assignKey] = normalizedAssign
    }
  }

  // 5. Validar y sanitizar x (objeto plano libre de contaminación de prototipo)
  let nextExtra = cloneDeep(def.extra)
  if (parsed.x !== undefined) {
    if (!isPlainObject(parsed.x)) {
      return {
        ok: false,
        error: 'El estado de herramientas y puzzles (x) tiene un formato inválido.',
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    const sanitizedExtra = sanitizeSafeJsonNode(parsed.x)
    if (!sanitizedExtra.ok) {
      return {
        ok: false,
        error: sanitizedExtra.error,
        mapId: targetMapId,
        totalSteps,
        rawCode: trimmed
      }
    }
    nextExtra = mergeExtra(def.extra, sanitizedExtra.value)
  }

  return {
    ok: true,
    mapId: targetMapId,
    mapMeta: targetMeta,
    totalSteps,
    nextPlayerCount,
    nextPlayerNames,
    nextChecks,
    nextAssignments,
    nextExtra,
    rawCode: trimmed
  }
}

/**
 * Inspecciona de forma pura un código `ATH1:` o JSON sin mutar ningún estado reactivo ni `localStorage`.
 * @param {string} rawCode
 * @param {string|null} [expectedMapId=null]
 * @returns {SyncPreviewResult}
 */
export function previewProgressCode(rawCode, expectedMapId = null) {
  const res = validateSyncCodePayload(rawCode, expectedMapId)
  if (!res.ok) {
    return {
      valid: false,
      error: res.error,
      mapId: res.mapId,
      checkedCount: 0,
      totalSteps: res.totalSteps || 0,
      pct: 0,
      playerCount: 0,
      players: [],
      rawCode: res.rawCode
    }
  }

  const globalKeys = res.mapMeta?.globalKeys || []
  const totalSteps = globalKeys.length
  const checkedCount = globalKeys.filter(k => !!res.nextChecks[k]).length
  const pct = totalSteps ? Math.round((checkedCount / totalSteps) * 100) : 0

  return {
    valid: true,
    mapId: res.mapId,
    checkedCount,
    totalSteps,
    pct,
    playerCount: res.nextPlayerCount,
    players: res.nextPlayerNames.slice(0, res.nextPlayerCount),
    rawCode: res.rawCode
  }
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

  /**
   * Exporta el estado actual del mapa en formato compacto `ATH1:<mapId>:<base64>`.
   * @returns {string}
   */
  function exportProgressCode() {
    const activeChecks = Object.keys(state.checks).filter(k => !!state.checks[k])
    /** @type {SyncPayload} */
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

  /**
   * Previsualiza un código de sincronización para este mapa sin modificar el progreso local.
   * @param {string} rawCode
   * @returns {SyncPreviewResult}
   */
  function previewMapCode(rawCode) {
    return previewProgressCode(rawCode, mapId)
  }

  /**
   * Valida defensivamente e importa un código `ATH1:` o JSON `SyncPayload` sin mutar
   * el estado reactivo si cualquier verificación falla.
   * @param {string} rawInput
   * @returns {{ ok: boolean, error?: string }}
   */
  function importProgressCode(rawInput) {
    const res = validateSyncCodePayload(rawInput, mapId)
    if (!res.ok) {
      return { ok: false, error: res.error }
    }

    // Mutación atómica una vez superadas todas las validaciones
    state.playerCount = res.nextPlayerCount
    PLAYER_PALETTE.forEach((_, i) => {
      state.players[i].name = res.nextPlayerNames[i]
    })
    state.checks = res.nextChecks
    state.assignments = res.nextAssignments
    state.extra = res.nextExtra

    return { ok: true }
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
    previewProgressCode: previewMapCode,
    buildSyncUrl: code => buildSyncUrl(mapId, code ?? exportProgressCode()),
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
