import {
  ORIGINS_TABS,
  ORIGINS_TRACKED_KEYS,
  ORIGINS_GLOBAL_KEYS,
  ORIGINS_DEFAULT_ASSIGNMENTS,
  ORIGINS_DEFAULT_EXTRA_STATE
} from './maps/origins/originsMeta'

import {
  DE_TABS,
  DE_TRACKED_KEYS,
  DE_ALL_STEP_KEYS,
  DE_DEFAULT_EXTRA_STATE
} from './maps/derEisendrache/deMeta'

/** @typedef {import('@/types/hub').MapDescriptor} MapDescriptor */

/**
 * Catálogo central ligero del Hub (sin importar vistas, textos pesados ni geometrías SVG).
 * @type {MapDescriptor[]}
 */
export const MAPS_REGISTRY = [
  {
    id: 'origins',
    name: 'Origins',
    subtitle: 'Sitio de Excavación 64 • Norte de Francia (1918)',
    easterEggName: 'Little Lost Girl',
    dlc: 'Zombies Chronicles',
    dossierCode: 'BO3-ZC // FR-1918-64',
    difficultySolo: 'Extrema',
    difficultyDuo: 'Alta',
    recommendedPlayers: '2 Jugadores (Dúo Táctico)',
    supportedPlayers: '1–4 Jugadores',
    defaultPlayers: 2,
    theme: 'origins',
    accentPreview: '#ff6a00',
    secondaryPreview: '#ffb347',
    status: 'available',
    summary: 'Trincheras de la Gran Guerra, 3 Robots Gigantes, 4 Bastones Elementales con solucionadores gráficos y plano arquitectónico 2D.',
    highlights: ['4 Solucionadores Bastones', 'Piano Web Audio + 7 Brújulas', 'Plano Topográfico 2D'],
    tabs: ORIGINS_TABS,
    totalSteps: ORIGINS_GLOBAL_KEYS.length,
    trackedKeys: ORIGINS_TRACKED_KEYS,
    globalKeys: ORIGINS_GLOBAL_KEYS,
    defaultAssignments: ORIGINS_DEFAULT_ASSIGNMENTS,
    defaultExtra: ORIGINS_DEFAULT_EXTRA_STATE
  },
  {
    id: 'der-eisendrache',
    name: 'Der Eisendrache',
    subtitle: 'Castillo Griffin • Alpes Austríacos (1945)',
    easterEggName: "My Brother's Keeper",
    dlc: 'DLC 1 — Awakening',
    dossierCode: 'BO3-DLC1 // AT-1945-GRF',
    difficultySolo: 'Media',
    difficultyDuo: 'Media',
    recommendedPlayers: '1 Jugador (Solo / Ranked)',
    supportedPlayers: '1–4 Jugadores',
    defaultPlayers: 1,
    theme: 'der-eisendrache',
    accentPreview: '#ff6a00',
    secondaryPreview: '#ffb347',
    status: 'available',
    summary: 'Fortaleza alpina del Grupo 935. Guía completa con Arco Eléctrico, Caja Fuerte, Simón Dice, Wisps, Guías y Plano Topográfico 2D.',
    highlights: ['Plano 2D 3 Niveles + 7 Capas', 'Caja Fuerte + Simón Dice', 'Tablero 8 Wisps + Guías'],
    tabs: DE_TABS,
    totalSteps: DE_ALL_STEP_KEYS.length,
    trackedKeys: DE_TRACKED_KEYS,
    globalKeys: DE_ALL_STEP_KEYS,
    defaultAssignments: {},
    defaultExtra: DE_DEFAULT_EXTRA_STATE
  },
  {
    id: 'zetsubou-no-shima',
    name: 'Zetsubou No Shima',
    subtitle: 'División 9 • Isla de Pohnpei, Pacífico (1945)',
    easterEggName: 'Seeds of Doubt',
    dlc: 'DLC 2 — Eclipse',
    dossierCode: 'BO3-DLC2 // PC-1945-ZNS',
    difficultySolo: 'Media-Alta',
    difficultyDuo: 'Media',
    recommendedPlayers: '1–2 Jugadores',
    supportedPlayers: '1–4 Jugadores',
    defaultPlayers: 2,
    theme: 'hub',
    accentPreview: '#ff6a00',
    secondaryPreview: '#ffb347',
    status: 'coming-soon',
    summary: 'Instalación biológica secreta de la División 9. Rastreador de desafíos de pilares, riego de plantas KT-4/Masamune y válvulas de búnker.',
    highlights: ['Tracker de Riego 3 Rondas', 'Desafíos de Altar', 'Calculadora de Válvulas'],
    tabs: [],
    totalSteps: 0,
    trackedKeys: {},
    globalKeys: [],
    defaultAssignments: {},
    defaultExtra: {}
  },
  {
    id: 'gorod-krovi',
    name: 'Gorod Krovi',
    subtitle: 'Stalingrado en Ruinas • Frente Oriental (1945)',
    easterEggName: 'Love and War',
    dlc: 'DLC 3 — Descent',
    dossierCode: 'BO3-DLC3 // SU-1945-GK',
    difficultySolo: 'Extrema',
    difficultyDuo: 'Muy Alta',
    recommendedPlayers: '2–4 Jugadores',
    supportedPlayers: '1–4 Jugadores',
    defaultPlayers: 2,
    theme: 'hub',
    accentPreview: '#ff6a00',
    secondaryPreview: '#ffb347',
    status: 'coming-soon',
    summary: 'Dragones y mechas sobre Stalingrado. Solucionador automático de Válvulas de Aire, ruta de Bomba y los 6 Trofeos de SOPHIA.',
    highlights: ['Solucionador 6 Válvulas', 'Anotador de Desactivación Bomba', '6 Desafíos de SOPHIA'],
    tabs: [],
    totalSteps: 0,
    trackedKeys: {},
    globalKeys: [],
    defaultAssignments: {},
    defaultExtra: {}
  },
  {
    id: 'revelations',
    name: 'Revelations',
    subtitle: 'Agartha Fragmentada • La Casa (Fin del Ciclo)',
    easterEggName: 'For The Good Of All',
    dlc: 'DLC 4 — Salvation',
    dossierCode: 'BO3-DLC4 // AG-FINAL-REV',
    difficultySolo: 'Media',
    difficultyDuo: 'Media',
    recommendedPlayers: '1–4 Jugadores',
    supportedPlayers: '1–4 Jugadores',
    defaultPlayers: 2,
    theme: 'hub',
    accentPreview: '#ff6a00',
    secondaryPreview: '#ffb347',
    status: 'coming-soon',
    summary: 'Convergencia dimensional contra el Shadowman. Seguimiento de tumbas, protector Guardián, 6 huesos de Sophia y 4 huevos Apothicon.',
    highlights: ['Rastreador 6 Huesos', '4 Runas de Creación', 'Arena del Shadowman'],
    tabs: [],
    totalSteps: 0,
    trackedKeys: {},
    globalKeys: [],
    defaultAssignments: {},
    defaultExtra: {}
  },
  {
    id: 'moon',
    name: 'Moon',
    subtitle: 'Estación Grifón • Área 51 / La Luna (2025)',
    easterEggName: "Richtofen's Grand Scheme",
    dlc: 'Zombies Chronicles',
    dossierCode: 'BO3-ZC // LN-2025-GRF',
    difficultySolo: 'Alta (RNG)',
    difficultyDuo: 'Media-Alta',
    recommendedPlayers: '2 Jugadores',
    supportedPlayers: '1–4 Jugadores',
    defaultPlayers: 2,
    theme: 'hub',
    accentPreview: '#ff6a00',
    secondaryPreview: '#ffb347',
    status: 'coming-soon',
    summary: 'Base lunar del Grupo 935. Rastreador de Simón Dice (Samantha Says), excavadoras Pi/Omicron/Epsilon, Hacker y transferencia de la MPD.',
    highlights: ['Samantha Says Tracker', 'Control de Excavadoras', 'Checklist RNG Caja Misteriosa'],
    tabs: [],
    totalSteps: 0,
    trackedKeys: {},
    globalKeys: [],
    defaultAssignments: {},
    defaultExtra: {}
  }
]

/**
 * @param {string} id
 * @returns {MapDescriptor|null}
 */
export function getMapById(id) {
  return MAPS_REGISTRY.find(m => m.id === id) || null
}
