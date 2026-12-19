import { markRaw } from 'vue'
import { Compass, Wrench, Zap, Skull, Map as MapIcon } from '@lucide/vue'

/** @typedef {import('@/types/hub').MapTabConfig} MapTabConfig */

/** @type {MapTabConfig[]} */
export const ORIGINS_TABS = [
  { id: 'tab-ruta', label: 'Ruta Guiada', shortLabel: 'Ruta', icon: markRaw(Compass) },
  { id: 'tab-setup', label: 'Setup & Armables', shortLabel: 'Setup', icon: markRaw(Wrench) },
  { id: 'tab-bastones', label: 'Bastones', shortLabel: 'Bastones', icon: markRaw(Zap) },
  { id: 'tab-ee', label: 'Pasos EE', shortLabel: 'Pasos EE', icon: markRaw(Skull) },
  { id: 'tab-mapa', label: 'Mapa & Guías', shortLabel: 'Mapa', icon: markRaw(MapIcon) }
]

/** @type {Record<string, string[]>} */
export const ORIGINS_TRACKED_KEYS = {
  'tab-ruta': [
    'r1_1', 'r1_2', 'r1_3',
    'r2_1', 'r2_2', 'r2_3',
    'r3_1', 'r3_2', 'r3_3',
    'r4_1', 'r4_2', 'r4_3',
    'r5_1', 'r5_2', 'r5_3'
  ],
  'tab-setup': [
    'gen1', 'gen2', 'gen3', 'gen4', 'gen5', 'gen6',
    'sh1', 'sh2', 'sh3', 'dr1', 'dr2', 'dr3', 'gram1', 'gram2',
    'box1', 'box2', 'box3', 'box4', 'box_fist',
    'gs1', 'gs2', 'gs3', 'gs4', 'gs5',
    'si_d', 'si_1', 'si_2', 'si_3', 'si_g',
    'sw_d', 'sw_1', 'sw_2', 'sw_3', 'sw_g',
    'sl_d', 'sl_1', 'sl_2', 'sl_3', 'sl_g',
    'sf_d', 'sf_1', 'sf_2', 'sf_3', 'sf_g'
  ],
  'tab-bastones': ['up_ice', 'up_lightning', 'up_fire', 'up_wind'],
  'tab-ee': [
    'ee_2_thor', 'ee_2_odin', 'ee_2_freya', 'ee_2_excav',
    'ee_3', 'ee_4', 'ee_5', 'ee_6', 'ee_7', 'ee_8'
  ]
}

/** @type {string[]} */
export const ORIGINS_GLOBAL_KEYS = [
  ...ORIGINS_TRACKED_KEYS['tab-setup'],
  ...ORIGINS_TRACKED_KEYS['tab-bastones'],
  ...ORIGINS_TRACKED_KEYS['tab-ee']
]

/** @type {Record<string, string>} */
export const ORIGINS_DEFAULT_ASSIGNMENTS = {
  staff_ice: 'p1',
  staff_lightning: 'p1',
  staff_fire: 'p2',
  staff_wind: 'p2',
  ee_p2_thor: 'p1',
  ee_p2_freya: 'p1',
  ee_p2_odin: 'p2',
  ee_p2_excav: 'p2',
  ee_p3: 'all',
  ee_p4: 'all',
  ee_p5: 'p1',
  ee_p6: 'p2',
  ee_p7: 'all',
  ee_p8: 'all'
}

export const ORIGINS_DEFAULT_EXTRA_STATE = {
  activeTab: 'tab-ruta',
  activeStaff: 'ice',
  puzzles: {
    iceSelected: 3,
    iceHits: 0,
    lightningMuted: false,
    lightningChord: null,
    fireSelected: [],
    fireCauldrons: 0,
    excavationColor: 'ice'
  },
  mapCategory: 'shield',
  mapLevel: 'surface',
  openGuides: {
    g1: true,
    g2: false,
    g3: false,
    g4: false
  }
}
