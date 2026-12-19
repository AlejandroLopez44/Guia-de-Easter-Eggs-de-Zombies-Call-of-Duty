import { markRaw } from 'vue'
import { ListChecks, Zap, Wrench, ShieldAlert, Map as MapIcon } from '@lucide/vue'

/** @typedef {import('@/types/hub').MapTabConfig} MapTabConfig */

/** @type {MapTabConfig[]} */
export const DE_TABS = [
  { id: 'tab-ruta', label: 'Ruta & Pasos', shortLabel: 'Ruta', icon: markRaw(ListChecks) },
  { id: 'tab-arco', label: 'Arco Eléctrico', shortLabel: 'Arco', icon: markRaw(Zap) },
  { id: 'tab-herramientas', label: 'Herramientas Rápidas', shortLabel: 'Tools', icon: markRaw(Wrench) },
  { id: 'tab-jefe', label: 'Jefe Final & Tips', shortLabel: 'Jefe', icon: markRaw(ShieldAlert) },
  { id: 'tab-mapa', label: 'Mapa & Guías', shortLabel: 'Mapa', icon: markRaw(MapIcon) }
]

const PHASE_1_KEYS = ['p1_1', 'p1_2', 'p1_3', 'p1_4', 'p1_5', 'p1_6', 'p1_7', 'p1_8', 'p1_9']
const PHASE_2_KEYS = ['p2_1', 'p2_2', 'p2_3', 'p2_4', 'p2_5', 'p2_6', 'p2_7']
const PHASE_3_KEYS = ['p3_1', 'p3_2', 'p3_3', 'p3_4', 'p3_5', 'p3_6', 'p3_7']
const PHASE_4_KEYS = ['p4_1', 'p4_2', 'p4_3', 'p4_4', 'p4_5', 'p4_6', 'p4_7', 'p4_8', 'p4_9', 'p4_10']
const PHASE_5_KEYS = ['p5_1', 'p5_2', 'p5_3', 'p5_4']
const PHASE_6_KEYS = ['p6_1', 'p6_2', 'p6_3', 'p6_4', 'p6_5', 'p6_6', 'p6_7']
const PHASE_7_KEYS = ['p7_1', 'p7_2', 'p7_3', 'p7_4', 'p7_5', 'p7_6', 'p7_7', 'p7_8', 'p7_9', 'p7_10']

/** @type {string[]} */
export const DE_ALL_STEP_KEYS = [
  ...PHASE_1_KEYS,
  ...PHASE_2_KEYS,
  ...PHASE_3_KEYS,
  ...PHASE_4_KEYS,
  ...PHASE_5_KEYS,
  ...PHASE_6_KEYS,
  ...PHASE_7_KEYS
]

/** @type {Record<string, string[]>} */
export const DE_TRACKED_KEYS = {
  'tab-ruta': DE_ALL_STEP_KEYS,
  'tab-arco': PHASE_2_KEYS,
  'tab-jefe': PHASE_7_KEYS
}

export const DE_DEFAULT_EXTRA_STATE = {
  activeTab: 'tab-ruta',
  safeCode: [],
  simonSays: [null, null, null, null],
  activeSimonSlot: 0,
  wisps: {},
  openPhases: {
    'fase-1': true,
    'fase-2': true,
    'fase-3': true,
    'fase-4': true,
    'fase-5': true,
    'fase-6': true,
    'fase-7': true
  },
  onlyPending: false,
  mapCategory: 'shield',
  mapLevel: 'all-zones',
  openGuides: {
    dg_dragons: true,
    dg_panzer: false,
    dg_gums: false,
    dg_wisps_simon: false,
    dg_boss: false
  }
}
