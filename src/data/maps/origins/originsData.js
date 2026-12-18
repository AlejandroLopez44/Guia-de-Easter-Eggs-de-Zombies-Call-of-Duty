// ============================================================================
// ORIGINS (EXCAVATION SITE 64 — FRANCIA, 1918)
// Fuente de verdad 100% fiel a reference/origins_centro_t_ctico_d_o_bo3_zombies.html
// ============================================================================

export const ORIGINS_TABS = [
  { id: 'tab-ruta', label: 'Ruta Guiada', shortLabel: 'Ruta', icon: 'Compass' },
  { id: 'tab-setup', label: 'Setup & Armables', shortLabel: 'Setup', icon: 'Wrench' },
  { id: 'tab-bastones', label: 'Bastones', shortLabel: 'Bastones', icon: 'Zap' },
  { id: 'tab-ee', label: 'Pasos EE', shortLabel: 'Pasos EE', icon: 'Skull' },
  { id: 'tab-mapa', label: 'Mapa & Guías', shortLabel: 'Mapa', icon: 'Map' }
]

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

export const ORIGINS_GLOBAL_KEYS = [
  ...ORIGINS_TRACKED_KEYS['tab-setup'],
  ...ORIGINS_TRACKED_KEYS['tab-bastones'],
  ...ORIGINS_TRACKED_KEYS['tab-ee']
]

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
  mapLayers: {
    generators: true,
    robots: true,
    panels: false,
    boxesWind: false,
    tank: false
  },
  mapCategory: 'shield',
  mapLevel: 'surface',
  selectedMapPoint: 'm_g1',
  openGuides: {
    g1: true,
    g2: false,
    g3: false,
    g4: false
  }
}

// Símbolos de Hielo (0..11): tokens 0=○, 1=●, 2=:, 3=⋮
export const ICE_TABLE = [
  { dec: 0, wall: [0], ceil: [0] },
  { dec: 1, wall: [1], ceil: [1] },
  { dec: 2, wall: [2], ceil: [2] },
  { dec: 3, wall: [1, 0], ceil: [3] },
  { dec: 4, wall: [1, 1], ceil: [1, 0] },
  { dec: 5, wall: [1, 2], ceil: [1, 1] },
  { dec: 6, wall: [2, 0], ceil: [1, 2] },
  { dec: 7, wall: [2, 1], ceil: [1, 3] },
  { dec: 8, wall: [2, 2], ceil: [2, 0] },
  { dec: 9, wall: [1, 0, 0], ceil: [2, 1] },
  { dec: 10, wall: [1, 0, 1], ceil: [2, 2] },
  { dec: 11, wall: [1, 0, 2], ceil: [2, 3] }
]

export const ICE_TOMBS = [
  { id: 'ice_t1', label: 'Tumba 1: Detrás de Juggernog (Gen 4)', sub: 'Mira hacia la huella del robot detrás de Gen 4.' },
  { id: 'ice_t2', label: 'Tumba 2: Detrás de Excavación', sub: 'En el camino que baja desde Excavación hacia Gen 4.' },
  { id: 'ice_t3', label: 'Tumba 3: Camino del Tanque (Gen 2)', sub: 'En el barro detrás de la Estación del Tanque.' }
]

// Acordes del Piano (Rayo) y frecuencias individuales de las 7 teclas blancas (A3..G4)
export const LIGHTNING_CHORDS = [
  { idx: 0, name: 'Acorde 1 (La menor)', notes: 'A - C - E', keys: [1, 3, 6], freqs: [220, 261.63, 329.63] },
  { idx: 1, name: 'Acorde 2 (Mi menor)', notes: 'C - E - G', keys: [3, 5, 7], freqs: [261.63, 329.63, 392.0] },
  { idx: 2, name: 'Acorde 3 (Re menor)', notes: 'B - D - F', keys: [2, 4, 6], freqs: [246.94, 293.66, 349.23] }
]

export const PIANO_KEY_FREQS = {
  1: 220.0,
  2: 246.94,
  3: 261.63,
  4: 293.66,
  5: 329.63,
  6: 349.23,
  7: 392.0
}

export const PIANO_BLACK_KEY_X = [35, 85, 185, 235, 285]

// 7 Paneles eléctricos del Rayo
export const LIGHTNING_PANELS = [
  { id: 'lp1', name: 'Gen 5 (Stamin-Up)', dir: 'ABAJO', clock: '6:00', angle: 180, arrow: '↓' },
  { id: 'lp2', name: 'Iglesia abajo (detrás tanque)', dir: 'DERECHA', clock: '3:00', angle: 90, arrow: '→' },
  { id: 'lp3', name: 'Iglesia arriba (escaleras)', dir: 'ARRIBA', clock: '12:00', angle: 0, arrow: '↑' },
  { id: 'lp4', name: 'Gen 4 (túnel de Viento)', dir: 'ARRIBA', clock: '12:00', angle: 0, arrow: '↑' },
  { id: 'lp5', name: 'Spawn (planta baja)', dir: 'IZQUIERDA', clock: '9:00', angle: 270, arrow: '←' },
  { id: 'lp6', name: 'Estación Tanque (Gen 2)', dir: 'ABAJO', clock: '6:00', angle: 180, arrow: '↓' },
  { id: 'lp7', name: 'Excavación (rampa Iglesia)', dir: 'ARRIBA', clock: '12:00', angle: 0, arrow: '↑' }
]

// 7 Símbolos de Fuego (Iglesia)
export const FIRE_SYMBOLS = [
  { num: 3, tokens: [1, 0], blood: false },
  { num: 4, tokens: [1, 1], blood: true },
  { num: 5, tokens: [1, 2], blood: false },
  { num: 6, tokens: [2, 0], blood: false },
  { num: 7, tokens: [2, 1], blood: false },
  { num: 9, tokens: [1, 0, 0], blood: false },
  { num: 11, tokens: [1, 0, 2], blood: false }
]

// Orden de recorrido de las antorchas en planta baja de la Iglesia
export const CHURCH_TORCHES = [
  { num: 11, x: 52, y: 155, label: '11', blood: false },
  { num: 5, x: 52, y: 95, label: '5', blood: false },
  { num: 9, x: 92, y: 42, label: '9', blood: false },
  { num: 7, x: 165, y: 36, label: '7', blood: false },
  { num: 6, x: 238, y: 42, label: '6', blood: false },
  { num: 3, x: 278, y: 95, label: '3', blood: false },
  { num: 4, x: 278, y: 155, label: '4 (SANGRE)', blood: true }
]

// Viento: Anillos y Bolas Humeantes
export const WIND_RINGS = [
  { id: 'wr1', label: 'Anillo 1 (Interno)' },
  { id: 'wr2', label: 'Anillo 2' },
  { id: 'wr3', label: 'Anillo 3' },
  { id: 'wr4', label: 'Anillo 4 (Externo)' }
]

export const WIND_ORBS = [
  { id: 'wb1', label: 'Bola 1: Junto a Gen 4 / Juggernog' },
  { id: 'wb2', label: 'Bola 2: Detrás de la Iglesia (camino de barro)' },
  { id: 'wb3', label: 'Bola 3: Junto a Gen 5 / Stamin-Up' }
]

// Ruta Guiada (5 Fases Cronológicas Dúo / Escuadra)
export const ROUTE_PHASES = [
  {
    id: 'rf1',
    title: 'Fase 1: Rondas 1–4 — Inicio, Puntos y Palas',
    badge: 'Rondas 1–4',
    p1Task: 'Activa Gen 1, agarra Pala en Spawn y abre hacia Gen 2 (Estación Tanque). Busca disco de Hielo y tablilla de G-Strikes.',
    p2Task: 'Maximiza puntos con cuchillo (R1: 4 tiros + cuchillo), agarra la 2da Pala y abre hacia Gen 3 (Speed Cola).',
    checks: [
      { id: 'r1_1', text: 'Activar Generador 1 y coger las 2 Palas en Spawn', jump: { tab: 'tab-setup', el: 'sec-gens', label: 'Ver Generadores →' } },
      { id: 'r1_2', text: 'Abrir hacia Gen 2 y Gen 3; recoger piezas del Escudo cercanas', jump: { tab: 'tab-setup', el: 'sec-craft', label: 'Ver Armables →' } },
      { id: 'r1_3', text: 'Excavar montículos SI NIEVA para sacar piezas de Hielo temprano', jump: { tab: 'tab-setup', el: 'sec-staves-parts', label: 'Ver Piezas Bastones →' } }
    ]
  },
  {
    id: 'rf2',
    title: 'Fase 2: Rondas 5–7 — Generadores, Escudo, Dron y Discos',
    badge: 'Rondas 5–7',
    p1Task: 'Abre Tierra de Nadie, recoge Gramófono + Disco Negro, arma el Escudo y recolecta piezas de Rayo/Hielo.',
    p2Task: 'Enciende Gen 4, Gen 5 y Gen 6 (Iglesia), recoge piezas del Dron de Maxis y busca pies brillantes para Viento.',
    checks: [
      { id: 'r2_1', text: 'Encender los 6 Generadores (desbloquea Pack-a-Punch y pieza de Fuego)', jump: { tab: 'tab-setup', el: 'sec-gens', label: 'Ir a Generadores →' } },
      { id: 'r2_2', text: 'Construir Escudo Zombie y Dron de Maxis', jump: { tab: 'tab-setup', el: 'sec-craft', label: 'Ir a Armables →' } },
      { id: 'r2_3', text: 'Abrir escaleras de la Excavación con el Gramófono y recoger Gemas', jump: { tab: 'tab-setup', el: 'sec-staves-parts', label: 'Ver Piezas Bastones →' } }
    ]
  },
  {
    id: 'rf3',
    title: 'Fase 3: Ronda 8 — Panzer Soldat, Bastones Base y Cajas de Almas',
    badge: 'Ronda 8',
    p1Task: 'Lleva al Panzer a zona abierta, cúbrelo y recoge la pieza de Fuego que suelta. Empieza a llenar Cajas de Almas.',
    p2Task: 'Compra MP40/STG-44 o Juggernog, dispara al casco del Panzer y derriba el avión naranja para completar Fuego.',
    checks: [
      { id: 'r3_1', text: 'Derrotar al Panzer de Ronda 8 y recoger su pieza de Bastón de Fuego', jump: { tab: 'tab-mapa', el: 'guide-panzer', guide: 'g1', label: 'Guía Anti-Panzer →' } },
      { id: 'r3_2', text: 'Construir los 4 Bastones Base en el fondo de la Excavación', jump: { tab: 'tab-setup', el: 'sec-staves-parts', label: 'Ver Piezas Bastones →' } },
      { id: 'r3_3', text: 'Completar las 4 Cajas de Almas y recoger el Puño de Una Pulgada', jump: { tab: 'tab-setup', el: 'sec-boxes', label: 'Ver Cajas de Almas →' } }
    ]
  },
  {
    id: 'rf4',
    title: 'Fase 4: Rondas 9–12 — Mejora de los 4 Bastones y G-Strikes',
    badge: 'Rondas 9–12',
    p1Task: 'Mejora Bastón de Hielo (Base 3→4 + Tumbas) y Bastón de Rayo (Piano + 7 Paneles).',
    p2Task: 'Mejora Bastón de Fuego (Calderos + Antorchas Iglesia) y Bastón de Viento (Anillos + 3 Bolas) + Tablilla G-Strikes.',
    checks: [
      { id: 'r4_1', text: 'Mejorar Bastón de Hielo y Bastón de Rayo (J1)', jump: { tab: 'tab-bastones', el: 'puzzle-zone', staff: 'ice', label: 'Abrir Puzzle Hielo →' } },
      { id: 'r4_2', text: 'Mejorar Bastón de Fuego y Bastón de Viento (J2)', jump: { tab: 'tab-bastones', el: 'puzzle-zone', staff: 'fire', label: 'Abrir Puzzle Fuego →' } },
      { id: 'r4_3', text: 'Completar la tablilla de los G-Strikes (sin pisar barro al volver)', jump: { tab: 'tab-setup', el: 'sec-gstrikes', label: 'Ver G-Strikes →' } }
    ]
  },
  {
    id: 'rf5',
    title: 'Fase 5: Rondas 12+ — Pasos 2 al 8 del Easter Egg (Little Lost Girl)',
    badge: 'Rondas 12+',
    p1Task: 'Coloca Rayo (Thor) e Hielo (Freya). En Paso 3 entra al Robot y cuenta "3, 2, 1, ¡YA!".',
    p2Task: 'Coloca Viento (Odin) y Fuego (Excavación). En Paso 3 lanza el G-Strike al sello fuera de Gen 5.',
    checks: [
      { id: 'r5_1', text: 'Paso 2: Colocar los 4 bastones en Robots (Thor/Odin/Freya) y Excavación', jump: { tab: 'tab-ee', el: 'ee-step-2', label: 'Ir a Paso 2 →' } },
      { id: 'r5_2', text: 'Paso 3 & 4: Rain Fire (Botón + G-Strike) y Oleada de Panzers con Dron', jump: { tab: 'tab-ee', el: 'ee-step-3', label: 'Ir a Paso 3: Rain Fire →' } },
      { id: 'r5_3', text: 'Paso 5–8: Sangre de Zombie, Puño de Hierro, 100 bajas en Crazy Place y Final', jump: { tab: 'tab-ee', el: 'ee-step-5', label: 'Ir a Pasos Finales →' } }
    ]
  }
]

// Setup & Armables
export const ORIGINS_GENERATORS = [
  { id: 'gen1', num: 1, name: 'Spawn', perk: 'Quick Revive' },
  { id: 'gen2', num: 2, name: 'Estación Tanque', perk: 'Tablilla / Hielo' },
  { id: 'gen3', num: 3, name: 'Búnker Der.', perk: 'Speed Cola' },
  { id: 'gen4', num: 4, name: 'Tierra Nadie Izq.', perk: 'Juggernog' },
  { id: 'gen5', num: 5, name: 'Tierra Nadie Der.', perk: 'Stamin-Up' },
  { id: 'gen6', num: 6, name: 'Iglesia', perk: 'Pieza Fuego' }
]

export const ORIGINS_SHIELD_PARTS = [
  { id: 'sh1', label: 'Pieza 1: Zona Gen 2', sub: 'En la trinchera o búnker camino a Gen 2.' },
  { id: 'sh2', label: 'Pieza 2: Zona Gen 3', sub: 'En las trincheras camino a Gen 3 / Speed Cola.' },
  { id: 'sh3', label: 'Pieza 3: Huellas de Tierra de Nadie', sub: 'Dentro de las pisadas gigantes entre Excavación y Gen 4/5.' }
]

export const ORIGINS_DRONE_PARTS = [
  { id: 'dr1', label: 'Cerebro (Fijo en Spawn)', sub: 'Sobre la mesa frente a la salida de Gen 1.' },
  { id: 'dr2', label: 'Marco (Pozo de Excavación)', sub: 'En los andamios o bajada hacia Pack-a-Punch.' },
  { id: 'dr3', label: 'Rotores (Iglesia / Camino Tanque)', sub: 'Dentro de la Iglesia arriba o en el camino del barro hacia Gen 6.' }
]

export const ORIGINS_GRAMOPHONE_PARTS = [
  { id: 'gram1', label: 'Gramófono', sub: 'En el suelo de la sala de pedestales (centro de Excavación).' },
  { id: 'gram2', label: 'Disco Negro (Master)', sub: 'Alrededor del Pozo de Excavación (carretilla, cajas o camino hacia Iglesia).' }
]

export const ORIGINS_SOUL_BOXES = [
  { id: 'box1', label: 'Caja 1: Gen 4', sub: 'Junto a Juggernog' },
  { id: 'box2', label: 'Caja 2: Gen 5', sub: 'Junto a Stamin-Up' },
  { id: 'box3', label: 'Caja 3: Iglesia', sub: 'Barro frente a Iglesia' },
  { id: 'box4', label: 'Caja 4: Excavación', sub: 'Lateral del montículo' }
]

export const ORIGINS_SOUL_FIST = {
  id: 'box_fist',
  label: 'Recoger Puño de Una Pulgada en el cofre de recompensas',
  sub: 'Disponible en Spawn (Gen 1) o Iglesia (Gen 6).'
}

export const ORIGINS_GSTRIKES_STEPS = [
  { id: 'gs1', label: '1. Recoger tablilla en Gen 2 (Estación del Tanque)', sub: '' },
  { id: 'gs2', label: '2. Colocarla en la pila de agua bendita (Iglesia arriba)', sub: '' },
  { id: 'gs3', label: '3. Matar ~20 zombies cuerpo a cuerpo junto a la pila', sub: '' },
  { id: 'gs4', label: '4. Llevarla de vuelta a Gen 2 SIN PISAR EL BARRO', sub: 'Usa los tablones de madera o viaja encima del Tanque.' },
  { id: 'gs5', label: '5. Matar ~20 zombies cuerpo a cuerpo en Gen 2 y recoger G-Strikes', sub: '' }
]

export const ORIGINS_STAVES_PARTS = [
  {
    id: 'ice',
    title: '❄️ Bastón de Hielo',
    assignKey: 'staff_ice',
    color: '#38bdf8',
    upgradeCheck: 'up_ice',
    parts: [
      { id: 'si_d', label: 'Disco Azul', sub: 'Estación del Tanque (Gen 2).' },
      { id: 'si_1', label: 'Pieza 1 (SOLO NIEVE)', sub: 'Excavar zona Spawn / Gen 2–3.' },
      { id: 'si_2', label: 'Pieza 2 (SOLO NIEVE)', sub: 'Excavar Tierra de Nadie / Gen 4–5.' },
      { id: 'si_3', label: 'Pieza 3 (SOLO NIEVE)', sub: 'Excavar zona Iglesia / Gen 6.' },
      { id: 'si_g', label: 'Gema Azul', sub: 'Crazy Place (Túnel Iglesia / Gen 6).' }
    ]
  },
  {
    id: 'wind',
    title: '🌪️ Bastón de Viento',
    assignKey: 'staff_wind',
    color: '#eab308',
    upgradeCheck: 'up_wind',
    parts: [
      { id: 'sw_d', label: 'Disco Amarillo', sub: 'Alrededor de Gen 5 / Stamin-Up.' },
      { id: 'sw_1', label: 'Pieza 1: Robot THOR', sub: 'Entrar al pie brillante en Spawn / Gen 2–3.' },
      { id: 'sw_2', label: 'Pieza 2: Robot ODIN', sub: 'Entrar al pie brillante en Centro / Gen 4–5.' },
      { id: 'sw_3', label: 'Pieza 3: Robot FREYA', sub: 'Entrar al pie brillante en Iglesia / Gen 6.' },
      { id: 'sw_g', label: 'Gema Amarilla', sub: 'Crazy Place (Túnel Gen 4 / Juggernog).' }
    ]
  },
  {
    id: 'lightning',
    title: '⚡ Bastón de Rayo',
    assignKey: 'staff_lightning',
    color: '#a855f7',
    upgradeCheck: 'up_lightning',
    parts: [
      { id: 'sl_d', label: 'Disco Morado', sub: 'Alrededor de Gen 4 / Juggernog.' },
      { id: 'sl_1', label: 'Pieza 1: Salto Tanque #1', sub: 'Iglesia → Gen 2: saltar a la DERECHA.' },
      { id: 'sl_2', label: 'Pieza 2: Salto Tanque #2', sub: 'Gen 2 → Iglesia: saltar IZQ. en Excavación.' },
      { id: 'sl_3', label: 'Pieza 3: Salto Tanque #3', sub: 'Gen 2 → Iglesia: saltar DER. antes de Iglesia.' },
      { id: 'sl_g', label: 'Gema Morada', sub: 'Crazy Place (Túnel Gen 5 / Stamin-Up).' }
    ]
  },
  {
    id: 'fire',
    title: '🔥 Bastón de Fuego',
    assignKey: 'staff_fire',
    color: '#ef4444',
    upgradeCheck: 'up_fire',
    parts: [
      { id: 'sf_d', label: 'Disco Rojo', sub: 'Iglesia / Gen 6 (bancos o detrás).' },
      { id: 'sf_1', label: 'Pieza 1: Panzer Soldat', sub: 'Matar al Panzer de Ronda 8.' },
      { id: 'sf_2', label: 'Pieza 2: Generador 6', sub: 'Recompensa al encender Gen 6.' },
      { id: 'sf_3', label: 'Pieza 3: Avión Naranja', sub: 'Derribar avión brillante; cae en Excavación.' },
      { id: 'sf_g', label: 'Gema Roja', sub: 'Crazy Place (Túnel Gen 3 / Spawn).' }
    ]
  }
]

export const STAFF_TABS_META = [
  { id: 'ice', name: '❄️ Hielo', color: '#38bdf8', check: 'up_ice' },
  { id: 'lightning', name: '⚡ Rayo', color: '#a855f7', check: 'up_lightning' },
  { id: 'fire', name: '🔥 Fuego', color: '#ef4444', check: 'up_fire' },
  { id: 'wind', name: '🌪️ Viento', color: '#eab308', check: 'up_wind' }
]

// Pasos del Easter Egg "Little Lost Girl"
export const ORIGINS_EE_STEP2_PEDESTALS = [
  { id: 'ee_2_thor', assign: 'ee_p2_thor', title: 'Robot THOR', zone: 'Spawn / Gen 2–3', staff: '⚡ RAYO', color: '#a855f7' },
  { id: 'ee_2_odin', assign: 'ee_p2_odin', title: 'Robot ODIN', zone: 'Centro / Gen 4–5', staff: '🌪️ VIENTO', color: '#eab308' },
  { id: 'ee_2_freya', assign: 'ee_p2_freya', title: 'Robot FREYA', zone: 'Iglesia / Gen 6', staff: '❄️ HIELO', color: '#38bdf8' },
  { id: 'ee_2_excav', assign: 'ee_p2_excav', title: 'EXCAVACIÓN', zone: 'Pedestal inferior', staff: '🔥 FUEGO', color: '#ef4444' }
]

export const ORIGINS_EE_LATER_STEPS = [
  {
    id: 'ee_4',
    num: 4,
    assign: 'ee_p4',
    title: 'Desatar la horda (Unleash the Horde)',
    desc: 'Lanza el Dron de Maxis dentro del agujero recién abierto detrás de Gen 5. Saldrán varios Panzers: retrocedan haciendo kiting hacia la Excavación y derrítenlos con los bastones de Hielo/Fuego/Viento.'
  },
  {
    id: 'ee_5',
    num: 5,
    assign: 'ee_p5',
    title: 'Atravesar a la bestia alada (Skewer the Winged Beast)',
    desc: 'Saca Sangre de Zombie garantizada apagando los 3 carruajes en llamas alrededor de la Excavación con el Bastón de Hielo. Con Sangre de Zombie activa, derriba el avión invisible con un arma de balas y corre en sentido ANTIHORARIO alrededor de la Excavación para matar al zombie invisible con chispas rojas y recuperar el Dron.'
  },
  {
    id: 'ee_6',
    num: 6,
    assign: 'ee_p6',
    title: 'Empuñar el puño de hierro (Wield a Fist of Iron)',
    desc: 'Baja al fondo de la Excavación (sala de pedestales) y mata ~20 zombies que tengan aura blanca en los brazos usando el Puño de Una Pulgada hasta que suelten la piedra de mejora. (En dúo basta con que un jugador lo complete).'
  },
  {
    id: 'ee_7',
    num: 7,
    assign: 'ee_p7',
    title: 'Levantar el infierno (Raise Hell)',
    desc: 'Bajen al Crazy Place, coloquen los 4 bastones mejorados en sus pedestales (las paredes dejarán de caer) y consigan ~100 bajas en equipo. ¡El lugar más seguro para campear juntos!'
  },
  {
    id: 'ee_8',
    num: 8,
    assign: 'ee_p8',
    title: 'Libertad (Freedom) — FINAL',
    desc: 'Cuando el haz de luz aparezca en el centro del Crazy Place, despliega el Dron de Maxis para que suba por el portal. Luego ambos jugadores interactúan con el portal para la cinemática final.'
  }
]

// Capas y Puntos del Mapa Táctico SVG (500 x 500)
export const ORIGINS_MAP_LAYERS = [
  { key: 'generators', label: 'Generadores 1–6', color: '#22d3ee' },
  { key: 'robots', label: 'Rutas Robots', color: '#d4a359' },
  { key: 'panels', label: '7 Paneles Rayo', color: '#a855f7' },
  { key: 'boxesWind', label: 'Cajas + Bolas Viento', color: '#eab308' },
  { key: 'tank', label: 'Tanque y 3 Saltos', color: '#f97316' }
]

export const ORIGINS_MAP_POINTS = [
  // Generadores
  { id: 'm_g1', layer: 'generators', x: 250, y: 450, color: '#22d3ee', short: 'G1', title: 'Generador 1 — Spawn (Quick Revive)', desc: 'Zona inicial. Aquí están las 2 Palas, el Cerebro del Dron de Maxis (sobre la mesa) y el Panel Eléctrico de Spawn (← 9:00).' },
  { id: 'm_g2', layer: 'generators', x: 110, y: 370, color: '#22d3ee', short: 'G2', title: 'Generador 2 — Estación del Tanque', desc: 'Aquí recoges la Tablilla de los G-Strikes, encuentras el Disco de Hielo y el Panel Eléctrico del búnker (↓ 6:00).' },
  { id: 'm_g3', layer: 'generators', x: 390, y: 370, color: '#22d3ee', short: 'G3', title: 'Generador 3 — Speed Cola / Túnel Fuego', desc: 'Zona derecha del inicio. Pieza del Escudo y entrada al túnel del Crazy Place (Fuego).' },
  { id: 'm_g4', layer: 'generators', x: 115, y: 215, color: '#22d3ee', short: 'G4', title: 'Generador 4 — Juggernog / Túnel Viento', desc: 'Disco de Rayo, 1ra Caja de Almas, Bola Humeante de Viento #1 y Panel Eléctrico (↑ 12:00).' },
  { id: 'm_g5', layer: 'generators', x: 385, y: 215, color: '#22d3ee', short: 'G5', title: 'Generador 5 — Stamin-Up / Túnel Rayo', desc: 'Disco de Viento, 2da Caja de Almas, Bola Humeante de Viento #3, Panel Eléctrico (↓ 6:00) y el Sello de Rain Fire (detrás).' },
  { id: 'm_g6', layer: 'generators', x: 250, y: 65, color: '#22d3ee', short: 'G6', title: 'Generador 6 — Iglesia / Túnel Hielo', desc: 'Al encenderlo suelta una pieza del Bastón de Fuego. Arriba está la pila de agua bendita y los símbolos de Fuego; abajo las 7 antorchas y el Tanque.' },

  // Paneles eléctricos del Rayo
  { id: 'm_lp1', layer: 'panels', x: 405, y: 235, color: '#a855f7', short: '↓', title: 'Panel Rayo #1 — Gen 5', desc: 'Junto a Stamin-Up / Gen 5. Girar el dial apuntando hacia ABAJO (6:00 ↓).' },
  { id: 'm_lp2', layer: 'panels', x: 220, y: 95, color: '#a855f7', short: '→', title: 'Panel Rayo #2 — Iglesia Abajo', desc: 'Detrás de la estación del tanque dentro de la Iglesia. Girar a la DERECHA (3:00 →).' },
  { id: 'm_lp3', layer: 'panels', x: 280, y: 80, color: '#a855f7', short: '↑', title: 'Panel Rayo #3 — Iglesia Arriba', desc: 'Junto a las escaleras de la planta alta. Girar hacia ARRIBA (12:00 ↑).' },
  { id: 'm_lp4', layer: 'panels', x: 90, y: 235, color: '#a855f7', short: '↑', title: 'Panel Rayo #4 — Gen 4 (Túnel Viento)', desc: 'En la bajada hacia el túnel de Viento. Girar hacia ARRIBA (12:00 ↑).' },
  { id: 'm_lp5', layer: 'panels', x: 225, y: 430, color: '#a855f7', short: '←', title: 'Panel Rayo #5 — Spawn', desc: 'Planta baja de la sala inicial. Girar hacia la IZQUIERDA (9:00 ←).' },
  { id: 'm_lp6', layer: 'panels', x: 90, y: 350, color: '#a855f7', short: '↓', title: 'Panel Rayo #6 — Búnker Gen 2', desc: 'Dentro de la Estación del Tanque (Gen 2). Girar hacia ABAJO (6:00 ↓).' },
  { id: 'm_lp7', layer: 'panels', x: 275, y: 200, color: '#a855f7', short: '↑', title: 'Panel Rayo #7 — Excavación', desc: 'En la rampa de la Excavación mirando hacia la Iglesia. Girar hacia ARRIBA (12:00 ↑).' },

  // Cajas de almas + Bolas de viento
  { id: 'm_b1', layer: 'boxesWind', x: 145, y: 245, color: '#38bdf8', short: 'C1', title: 'Caja de Almas #1 — Gen 4', desc: 'Junto a Juggernog. ¡Cuidado con la pisada de Odin! Llénala entre pisadas.' },
  { id: 'm_b2', layer: 'boxesWind', x: 355, y: 245, color: '#38bdf8', short: 'C2', title: 'Caja de Almas #2 — Gen 5', desc: 'Cerca de Stamin-Up. También en la ruta de Odin.' },
  { id: 'm_b3', layer: 'boxesWind', x: 210, y: 120, color: '#38bdf8', short: 'C3', title: 'Caja de Almas #3 — Iglesia', desc: 'Frente a la Iglesia en el barro. Cuidado con la pisada de Freya.' },
  { id: 'm_b4', layer: 'boxesWind', x: 250, y: 270, color: '#38bdf8', short: 'C4', title: 'Caja de Almas #4 — Excavación', desc: 'En el lateral del montículo de Excavación. Zona más segura.' },
  { id: 'm_w1', layer: 'boxesWind', x: 85, y: 190, color: '#eab308', short: 'V1', title: 'Bola Humeante #1 — Gen 4', desc: 'Dispara con Bastón de Viento hasta que el humo apunte al Pozo de Excavación (centro).' },
  { id: 'm_w2', layer: 'boxesWind', x: 310, y: 110, color: '#eab308', short: 'V2', title: 'Bola Humeante #2 — Detrás de Iglesia', desc: 'Junto al camino de barro saliendo de la Iglesia. El humo debe apuntar hacia la Excavación.' },
  { id: 'm_w3', layer: 'boxesWind', x: 415, y: 190, color: '#eab308', short: 'V3', title: 'Bola Humeante #3 — Gen 5', desc: 'Detrás de Stamin-Up. Apunta el humo directamente hacia la Excavación.' },

  // Saltos del Tanque (Rayo)
  { id: 'm_t1', layer: 'tank', x: 140, y: 295, color: '#f97316', short: 'S1', title: 'Salto del Rayo #1 (Iglesia → Gen 2)', desc: 'Viajando desde Iglesia hacia Gen 2, salta a la DERECHA sobre la pasarela de madera antes de llegar a la estación.' },
  { id: 'm_t2', layer: 'tank', x: 295, y: 245, color: '#f97316', short: 'S2', title: 'Salto del Rayo #2 (Gen 2 → Iglesia)', desc: 'Viajando desde Gen 2 hacia Iglesia, salta a la IZQUIERDA hacia la plataforma de la Excavación.' },
  { id: 'm_t3', layer: 'tank', x: 345, y: 145, color: '#f97316', short: 'S3', title: 'Salto del Rayo #3 (Gen 2 → Iglesia)', desc: 'Siguiendo hacia la Iglesia, salta a la DERECHA hacia la plataforma elevada justo antes de entrar a la Iglesia.' }
]

// Guías rápidas de supervivencia
export const ORIGINS_GUIDES = [
  {
    id: 'g1',
    anchor: 'guide-panzer',
    title: '🛡️ Cómo derrotar al Panzer de Ronda 8 sin morir',
    body: 'Intenten llegar a Ronda 8 con al menos 1 bastón construido (Hielo o Viento lo frenan al instante) o con MP40/STG-44 + Juggernog. Mantengan el Escudo en la espalda para bloquear fuego al correr, disparen directamente al visor/núcleo amarillo del casco y mantengan distancia en Tierra de Nadie.'
  },
  {
    id: 'g2',
    anchor: 'guide-gums',
    title: '🍬 Mejores GobbleGums para Dúo en BO3',
    body: 'Clásicos (Gratis): En Plena Vista (In Plain Sight) para revivir o hacer pasos tranquilos, Alquimista (Alchemical Antithesis) para munición infinita de bastones, En Cualquier Lugar (Anywhere But Here). Megas opcionales: Compras Gratis (Shopping Free), Puntos Dobles extra, Ojos Inactivos (Idle Eyes) o Near Death Experience.'
  },
  {
    id: 'g3',
    anchor: 'guide-points',
    title: '💰 Gestión de Puntos y Rondas Bajas',
    body: 'En Ronda 1 den 4 tiros a la pierna + cuchillo; en Ronda 2, 8 tiros + cuchillo. Nunca maten al último zombie mientras hacen puzzles o excavan. Recojan las 2 Palas desde Ronda 1 para empezar a cavar en cuanto caiga nieve.'
  },
  {
    id: 'g4',
    anchor: 'guide-templars',
    title: '⚔️ Defensa de Generadores contra Templarios',
    body: 'Cuando suene la alarma de Templarios, vayan rápido al generador atacado (si lo apagan pierden electricidad de esa zona y Pack-a-Punch). Un solo disparo cargado del Bastón de Hielo o Fuego limpia a todos los Templarios sin gastar balas.'
  }
]
