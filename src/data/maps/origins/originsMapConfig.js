// ============================================================================
// ORIGINS — PLANO ARQUITECTÓNICO 2D Y MARCADORES PORCENTUALES (0-100)
// Replicando la topografía real de Sitio de Excavación 64 (ZedzDEMIZie layout)
// ============================================================================

/** @typedef {import('@/types/hub').TacticalMapConfig} TacticalMapConfig */

/** @type {TacticalMapConfig} */
export const ORIGINS_MAP_CONFIG = {
  mapId: 'origins',
  title: 'Plano Topográfico 2D — Origins (Sitio de Excavación 64)',
  subtitle: 'Orientación táctica panorámica (Este/Spawn a la derecha • Centro/Excavación • Oeste/Iglesia a la izquierda).',
  canvasWidth: 1000,
  canvasHeight: 580,
  backgroundImage: '',

  levels: [
    {
      id: 'surface',
      label: 'Superficie / Trincheras',
      geometryLayer: 'surface',
      camera: { x: 0, y: 0, w: 1000, h: 580 }
    },
    {
      id: 'underground',
      label: 'Subsuelo / Crazy Place',
      geometryLayer: 'underground',
      camera: { x: 0, y: 0, w: 1000, h: 580 }
    }
  ],

  categories: [
    {
      id: 'shield',
      label: 'Escudo',
      color: '#ff6a00',
      groups: [
        { id: 'p1', label: 'Pieza 1 • Trincheras Gen 2 (3)', color: '#ff6a00' },
        { id: 'p2', label: 'Pieza 2 • Trincheras Gen 3 (3)', color: '#22d3ee' },
        { id: 'p3', label: 'Pieza 3 • Tierra de Nadie (3)', color: '#22c55e' }
      ]
    },
    {
      id: 'drone',
      label: 'Dron de Maxis',
      color: '#22d3ee',
      groups: [
        { id: 'd1', label: 'Cerebro • Fijo Spawn (1)', color: '#ff6a00' },
        { id: 'd2', label: 'Rotores • Iglesia / Túnel (3)', color: '#22d3ee' },
        { id: 'd3', label: 'Marco • Excavación (3)', color: '#22c55e' }
      ]
    },
    {
      id: 'gensBoxes',
      label: 'Generadores y Cajas',
      color: '#ff8c1a',
      groups: [
        { id: 'gen', label: 'Generadores 1–6', color: '#ff8c1a' },
        { id: 'box', label: '4 Cajas de Almas', color: '#38bdf8' },
        { id: 'gs', label: 'Tablilla G-Strikes', color: '#eab308' }
      ]
    },
    {
      id: 'staves',
      label: 'Bastones y Túneles',
      color: '#38bdf8',
      groups: [
        { id: 'ice', label: '❄️ Hielo', color: '#38bdf8' },
        { id: 'lightning', label: '⚡ Rayo', color: '#a855f7' },
        { id: 'fire', label: '🔥 Fuego', color: '#ef4444' },
        { id: 'wind', label: '🌪️ Viento', color: '#eab308' },
        { id: 'gram', label: '📀 Gramófono', color: '#ffb347' }
      ]
    },
    {
      id: 'panels',
      label: '7 Paneles Rayo',
      color: '#a855f7',
      groups: []
    },
    {
      id: 'robotsTank',
      label: 'Robots y Tanque',
      color: '#eab308',
      groups: [
        { id: 'thor', label: 'Robot Thor (Derecha)', color: '#a855f7' },
        { id: 'odin', label: 'Robot Odin (Centro)', color: '#eab308' },
        { id: 'freya', label: 'Robot Freya (Iglesia)', color: '#38bdf8' },
        { id: 'tank', label: 'Tanque Mark IV', color: '#ff6a00' }
      ]
    }
  ],

  geometry: {
    // ========================================================================
    // NIVEL 1: SUPERFICIE / TRINCHERAS / TIERRA DE NADIE / IGLESIA
    // ========================================================================
    surface: {
      sectorFrames: [],

      // Circuito cerrado de Barro (Recorrido real del Tanque Mark IV)
      grounds: [
        {
          mud: true,
          stroke: '#4b3b2b',
          strokeWidth: 2,
          d: 'M 785 208 L 760 132 Q 665 112 542 146 L 418 134 Q 305 148 214 236 L 236 252 Q 315 176 418 164 L 542 176 Q 662 144 736 160 L 758 212 Z'
        },
        {
          mud: true,
          stroke: '#4b3b2b',
          strokeWidth: 2,
          d: 'M 218 366 Q 315 446 420 456 Q 480 458 525 396 L 692 392 Q 775 344 838 292 L 838 195 L 785 195 L 785 218 L 812 218 L 812 276 Q 758 320 684 364 L 512 368 Q 468 428 418 426 Q 326 416 242 348 Z'
        }
      ],

      // Plataformas moradas de Salto desde el Tanque (Bastón de Rayo)
      ledges: [
        { points: '188,236 254,205 262,226 196,254' },
        { points: '476,204 498,204 498,246 476,246' },
        { points: '688,382 746,356 755,372 702,482 686,482' }
      ],

      // Geometría poligonal de edificios techados (roofed: true) y pasillos/trincheras abiertas
      structures: [
        // Gen 1 / Búnker de Spawn (Abajo-Derecha)
        {
          roofed: true,
          stroke: '#7c8aa1',
          points: '788,422 882,422 882,470 912,470 912,522 820,522 820,490 766,490 766,446 788,446'
        },
        // Trincheras inferiores conectando Spawn con Gen 3 y Gen 2
        {
          roofed: false,
          points: '698,390 766,390 766,476 732,476 732,432 698,432'
        },
        {
          roofed: false,
          points: '762,312 802,312 802,422 774,422 774,344 762,344'
        },
        // Búnker Estación del Tanque (Gen 2 — Techado) + Patio Gen 2
        {
          roofed: true,
          stroke: '#7c8aa1',
          points: '766,208 826,208 826,294 766,294'
        },
        {
          roofed: false,
          points: '710,216 766,216 766,286 710,286'
        },
        {
          roofed: false,
          points: '734,156 760,156 760,216 734,216'
        },
        // Búnker Gen 3 / Speed Cola (Techado) + Patio Gen 3 + Pasillo hacia Tierra de Nadie
        {
          roofed: true,
          stroke: '#7c8aa1',
          points: '676,282 718,282 718,358 676,358'
        },
        {
          roofed: false,
          points: '618,282 676,282 676,354 618,354'
        },
        {
          roofed: false,
          points: '544,212 658,212 658,282 632,282 632,238 544,238'
        },
        // Complejo Norte: Gen 5 / Stamin-Up
        {
          roofed: false,
          points: '410,28 524,28 524,108 490,108 490,94 434,94 434,78 410,78'
        },
        {
          roofed: false,
          points: '418,78 436,78 436,144 418,144'
        },
        // Pasarelas de Tierra de Nadie alrededor del Montículo
        {
          roofed: false,
          points: '298,256 368,256 368,198 412,182 412,212 388,224 388,332 414,344 414,374 356,366 356,282 298,282'
        },
        {
          roofed: false,
          points: '478,182 548,205 548,242 504,242 504,335 452,354 452,332 482,318 482,210'
        },
        // Montículo Central de Excavación (Estructura poligonal escalonada de 8 lados)
        {
          roofed: false,
          fill: '#1b2230',
          stroke: '#94a3b8',
          points: '426,214 474,214 494,234 494,282 474,302 426,302 406,282 406,234'
        },
        {
          roofed: true,
          stroke: '#ff8c1a',
          strokeWidth: 1.8,
          points: '435,228 465,228 479,242 479,274 465,288 435,288 421,274 421,242'
        },
        // Complejo Sur: Gen 4 / Juggernog
        {
          roofed: false,
          points: '412,456 454,426 496,412 536,412 536,488 496,494 452,532 412,544'
        },
        {
          roofed: false,
          points: '444,354 466,354 466,432 444,432'
        },
        // Iglesia (Oeste — Edificio gótico inclinado techado) + Patio Gen 6
        {
          roofed: true,
          stroke: '#94a3b8',
          points: '178,250 248,234 272,358 202,374'
        },
        {
          roofed: false,
          points: '164,334 202,334 202,360 164,360'
        },
        {
          roofed: false,
          points: '98,318 164,318 164,388 98,388'
        }
      ],

      // Escaleras y pasarelas de tablones
      stairs: [
        { x1: 426, y1: 258, x2: 474, y2: 258, stroke: '#ffb347', dash: '3 3' },
        { x1: 450, y1: 232, x2: 450, y2: 284, stroke: '#ffb347', dash: '3 3' },
        { x1: 192, y1: 298, x2: 256, y2: 284, stroke: '#64748b', dash: '4 3' },
        { x1: 766, y1: 250, x2: 824, y2: 250, stroke: '#64748b', dash: '4 3' }
      ],

      // 11 Huellas Gigantes de los 3 Robots (Thor, Odin y Freya) con resaltado declarativo
      footprints: [
        // Thor (Derecha)
        { x: 682, y: 284, w: 34, h: 66, highlightOnCategory: 'robotsTank' },
        { x: 742, y: 424, w: 28, h: 52, highlightOnCategory: 'robotsTank' },
        // Odin (Centro)
        { x: 408, y: 28, w: 28, h: 52, highlightOnCategory: 'robotsTank' },
        { x: 492, y: 98, w: 30, h: 62, highlightOnCategory: 'robotsTank' },
        { x: 408, y: 152, w: 28, h: 58, highlightOnCategory: 'robotsTank' },
        { x: 504, y: 274, w: 32, h: 68, highlightOnCategory: 'robotsTank' },
        { x: 414, y: 342, w: 30, h: 62, highlightOnCategory: 'robotsTank' },
        { x: 498, y: 414, w: 34, h: 70, highlightOnCategory: 'robotsTank' },
        { x: 412, y: 484, w: 30, h: 62, highlightOnCategory: 'robotsTank' },
        // Freya (Izquierda)
        { x: 272, y: 258, w: 30, h: 66, highlightOnCategory: 'robotsTank' },
        { x: 166, y: 312, w: 28, h: 60, highlightOnCategory: 'robotsTank' }
      ],

      // Etiquetas arquitectónicas ordenadas sin superponerse con pines
      labels: [
        { x: 854, y: 538, text: 'SPAWN / GEN 1', sub: 'LABORATORIO 935' },
        { x: 774, y: 196, text: 'ESTACIÓN TANQUE (GEN 2)' },
        { x: 646, y: 372, text: 'TRINCHERAS (GEN 3)' },
        { x: 352, y: 54, text: 'GEN 5 • STAMIN-UP' },
        { x: 450, y: 204, text: 'MONTÍCULO DE EXCAVACIÓN', color: '#ffb347' },
        { x: 586, y: 202, text: 'TIERRA DE NADIE' },
        { x: 342, y: 192, text: ' RUTA DE BARRO (NORTE)', size: 8, color: '#a1887f' },
        { x: 605, y: 408, text: 'RUTA DE BARRO (SUR)', size: 8, color: '#a1887f' },
        { x: 476, y: 558, text: 'GEN 4 • JUGGERNOG' },
        { x: 222, y: 224, text: 'IGLESIA (NORTE/OESTE)' },
        { x: 130, y: 404, text: 'GEN 6' }
      ],

      // Vectores dinámicos por categoría
      categoryVectors: {
        robotsTank: [
          {
            d: 'M 710 25 L 710 555',
            color: '#a855f7',
            label: 'CORREDOR ROBOT THOR (RAYO)',
            lx: 710,
            ly: 570
          },
          {
            d: 'M 465 25 L 465 555',
            color: '#eab308',
            label: 'CORREDOR ROBOT ODIN (VIENTO)',
            lx: 365,
            ly: 570
          },
          {
            d: 'M 225 25 L 225 555',
            color: '#38bdf8',
            label: 'CORREDOR ROBOT FREYA (HIELO)',
            lx: 225,
            ly: 570
          },
          {
            d: 'M 796 238 L 748 146 Q 662 128 542 160 L 418 148 Q 312 162 226 244 L 234 354 Q 320 432 420 442 Q 474 442 518 382 L 688 378 Q 768 332 824 282 Z',
            color: '#ff6a00',
            width: 3,
            dash: '9 5',
            label: 'RECORRIDO DEL TANQUE',
            lx: 608,
            ly: 126
          }
        ]
      }
    },

    // ========================================================================
    // NIVEL 2: SUBSUELO DE EXCAVACIÓN & THE CRAZY PLACE
    // ========================================================================
    underground: {
      sectorFrames: [
        { x: 24, y: 24, w: 436, h: 532, title: 'SUBSUELO: INTERIOR DEL MONTÍCULO (PACK-A-PUNCH)' },
        { x: 492, y: 24, w: 484, h: 532, title: 'DIMENSIÓN AGARTHA: THE CRAZY PLACE (4 PORTALES)' }
      ],
      grounds: [],
      ledges: [],
      structures: [
        // Sala Superior de Pedestales y Gramófono
        { roofed: true, points: '95,78 395,78 415,102 415,172 395,192 95,192 75,172 75,102' },
        // Escalera de Caracol y Eje de 4 Anillos
        { roofed: false, points: '140,192 350,192 372,226 372,374 350,404 140,404 118,374 118,226' },
        { roofed: true, stroke: '#ff8c1a', points: '198,250 292,250 310,272 310,326 292,348 198,348 180,326 180,272' },
        // Fondo: Pack-a-Punch y Pedestal de Fuego Paso 2
        { roofed: true, stroke: '#94a3b8', points: '105,404 385,404 405,432 405,516 85,516 85,432' },

        // Crazy Place — Cámara poligonal con 4 alas elementales
        {
          roofed: true,
          stroke: '#7c8aa1',
          points: '655,66 815,66 835,112 942,188 942,386 835,462 815,516 655,516 635,462 528,386 528,188 635,112'
        },
        // Plataforma ritual central (100 bajas / Portal final)
        {
          roofed: false,
          fill: '#141923',
          stroke: '#ff8c1a',
          points: '695,236 775,236 805,266 805,320 775,350 695,350 665,320 665,266'
        }
      ],
      stairs: [
        { x1: 145, y1: 215, x2: 345, y2: 215, stroke: '#64748b', dash: '5 4' },
        { x1: 145, y1: 382, x2: 345, y2: 382, stroke: '#64748b', dash: '5 4' }
      ],
      footprints: [],
      labels: [
        { x: 245, y: 98, text: 'SALA DE PEDESTALES BASE' },
        { x: 245, y: 240, text: 'ANDAMIOS Y 4 ANILLOS GIRATORIOS', color: '#ffb347' },
        { x: 245, y: 502, text: 'FONDO EXCAVACIÓN • PACK-A-PUNCH' },
        { x: 735, y: 88, text: 'ALA NORTE: HIELO (IGLESIA)', color: '#38bdf8' },
        { x: 882, y: 292, text: 'ALA ESTE: RAYO', color: '#a855f7' },
        { x: 735, y: 498, text: 'ALA SUR: VIENTO (GEN 4)', color: '#eab308' },
        { x: 588, y: 292, text: 'ALA OESTE: FUEGO', color: '#ef4444' },
        { x: 735, y: 296, text: 'PORTAL CENTRAL', sub: '100 ALMAS (PASO 7)', color: '#ffb347' }
      ],
      categoryVectors: {}
    }
  },

  // ==========================================================================
  // PINES INTERACTIVOS EN COORDENADAS PORCENTUALES (x: 0-100, y: 0-100)
  // ==========================================================================
  markers: [
    // --- 1. ESCUDO ZOMBIE (9 spawns agrupados en 3 piezas) ---
    { id: 'os_p1_a', geometryLayer: 'surface', category: 'shield', group: 'p1', groupLabel: 'Escudo • Pieza 1 (1/3)', short: 'E1', x: 78.5, y: 57, color: '#ff6a00', zone: 'Trinchera Gen 2', title: 'Escudo Pieza 1 (Spawn A) — Trinchera hacia Gen 2', desc: 'Apoyada junto a una carretilla en el pasillo de trinchera subiendo desde Spawn hacia Gen 2.' },
    { id: 'os_p1_b', geometryLayer: 'surface', category: 'shield', group: 'p1', groupLabel: 'Escudo • Pieza 1 (2/3)', short: 'E1', x: 80.5, y: 45, color: '#ff6a00', zone: 'Búnker Gen 2', title: 'Escudo Pieza 1 (Spawn B) — Interior Estación Tanque', desc: 'Sobre la mesa/estantería lateral dentro del búnker donde está estacionado el Tanque en Gen 2.' },
    { id: 'os_p1_c', geometryLayer: 'surface', category: 'shield', group: 'p1', groupLabel: 'Escudo • Pieza 1 (3/3)', short: 'E1', x: 74.5, y: 31, color: '#ff6a00', zone: 'Zanja Norte Gen 2', title: 'Escudo Pieza 1 (Spawn C) — Final de trinchera tras Gen 2', desc: 'Al fondo del callejón de madera/barro pasando el Generador 2, junto a la caja misteriosa.' },

    { id: 'os_p2_a', geometryLayer: 'surface', category: 'shield', group: 'p2', groupLabel: 'Escudo • Pieza 2 (1/3)', short: 'E2', x: 74.5, y: 71, color: '#22d3ee', zone: 'Salida Izq. Spawn', title: 'Escudo Pieza 2 (Spawn A) — Sala superior camino a Gen 3', desc: 'En la habitación superior de las trincheras nada más abrir la puerta desde Gen 1 hacia Gen 3.' },
    { id: 'os_p2_b', geometryLayer: 'surface', category: 'shield', group: 'p2', groupLabel: 'Escudo • Pieza 2 (2/3)', short: 'E2', x: 64.5, y: 58, color: '#22d3ee', zone: 'Gen 3 / Speed Cola', title: 'Escudo Pieza 2 (Spawn B) — Pasillo frente a Speed Cola', desc: 'Apoyada contra las cajas en la explanada del Generador 3, cerca de Speed Cola.' },
    { id: 'os_p2_c', geometryLayer: 'surface', category: 'shield', group: 'p2', groupLabel: 'Escudo • Pieza 2 (3/3)', short: 'E2', x: 76.8, y: 81, color: '#22d3ee', zone: 'Entrada Túnel Fuego', title: 'Escudo Pieza 2 (Spawn C) — Bajada al Túnel de Fuego', desc: 'En el rincón oscuro frente a las escaleras que bajan al Túnel de Fuego entre Gen 1 y Gen 3.' },

    { id: 'os_p3_a', geometryLayer: 'surface', category: 'shield', group: 'p3', groupLabel: 'Escudo • Pieza 3 (1/3)', short: 'E3', x: 50.8, y: 21, color: '#22c55e', zone: 'Huella Gen 5', title: 'Escudo Pieza 3 (Spawn A) — Huella derecha de Gen 5', desc: 'Dentro de la huella gigante de Odin saliendo de Stamin-Up (Gen 5) hacia Tierra de Nadie.' },
    { id: 'os_p3_b', geometryLayer: 'surface', category: 'shield', group: 'p3', groupLabel: 'Escudo • Pieza 3 (2/3)', short: 'E3', x: 42.2, y: 31, color: '#22c55e', zone: 'Huella Excavación', title: 'Escudo Pieza 3 (Spawn B) — Huella norte de Excavación', desc: 'En la huella de robot situada justo encima del Montículo de Excavación mirando hacia Gen 5.' },
    { id: 'os_p3_c', geometryLayer: 'surface', category: 'shield', group: 'p3', groupLabel: 'Escudo • Pieza 3 (3/3)', short: 'E3', x: 42.6, y: 88, color: '#22c55e', zone: 'Huella Gen 4', title: 'Escudo Pieza 3 (Spawn C) — Huella detrás de Juggernog', desc: 'Dentro de la huella gigante al fondo detrás del Generador 4 y la máquina de Juggernog.' },

    // --- 2. DRON DE MAXIS (Cerebro + Rotores + Marco) ---
    { id: 'od_c1', geometryLayer: 'surface', category: 'drone', group: 'd1', groupLabel: 'Dron • Cerebro (Fijo)', short: 'DC', x: 85, y: 80, color: '#ff6a00', zone: 'Spawn (Gen 1)', title: 'Dron de Maxis — Cerebro (Ubicación Fija)', desc: 'Siempre aparece sobre la mesa iluminada en la sala inicial (Spawn / Generador 1).', checkKey: 'dr1' },

    { id: 'od_r1', geometryLayer: 'surface', category: 'drone', group: 'd2', groupLabel: 'Dron • Rotores (1/3)', short: 'DR', x: 21.5, y: 47, color: '#22d3ee', zone: 'Iglesia Arriba', title: 'Dron Rotores (Spawn A) — Banco en Iglesia Superior', desc: 'Sobre los bancos de madera en el piso superior de la Iglesia, cerca de la ventana y la pila de agua bendita.' },
    { id: 'od_r2', geometryLayer: 'surface', category: 'drone', group: 'd2', groupLabel: 'Dron • Rotores (2/3)', short: 'DR', x: 31.5, y: 34, color: '#22d3ee', zone: 'Barro Iglesia', title: 'Dron Rotores (Spawn B) — Vía del Tanque hacia Iglesia', desc: 'A un costado del camino de barro entre el Montículo de Excavación y la entrada de la Iglesia.' },
    { id: 'od_r3', geometryLayer: 'surface', category: 'drone', group: 'd2', groupLabel: 'Dron • Rotores (3/3)', short: 'DR', x: 21.5, y: 65, color: '#22d3ee', zone: 'Túnel de Hielo', title: 'Dron Rotores (Spawn C) — Interior del Túnel de Hielo', desc: 'Bajando las escaleras del Túnel de Hielo (bajo la Iglesia / Gen 6) junto a la entrada del portal.' },

    { id: 'od_m1', geometryLayer: 'surface', category: 'drone', group: 'd3', groupLabel: 'Dron • Marco (1/3)', short: 'DM', x: 37, y: 58, color: '#22c55e', zone: 'Camino Sur Iglesia', title: 'Dron Marco (Spawn A) — Cartel de Calavera en el Barro', desc: 'En el suelo fangoso junto al cartel de advertencia con calavera entre Excavación y la Iglesia.' },
    { id: 'od_m2', geometryLayer: 'surface', category: 'drone', group: 'd3', groupLabel: 'Dron • Marco (2/3)', short: 'DM', x: 45, y: 46, color: '#22c55e', zone: 'Pozo Excavación', title: 'Dron Marco (Spawn B) — Bajada a Pack-a-Punch', desc: 'En los andamios internos del Montículo de Excavación (requiere abrir con el Gramófono). Ver vista Subsuelo.' },
    { id: 'od_m3', geometryLayer: 'underground', category: 'drone', group: 'd3', groupLabel: 'Dron • Marco (Subsuelo)', short: 'DM', x: 24.5, y: 52, color: '#22c55e', zone: 'Andamios PaP', title: 'Dron Marco — Pasarelas inferiores hacia Pack-a-Punch', desc: 'Apoyado contra los engranajes o vigas de madera bajando la escalera de caracol hacia Pack-a-Punch.', checkKey: 'dr2' },

    // --- 3. GENERADORES (1-6), CAJAS DE ALMAS (4) Y G-STRIKES ---
    { id: 'og_1', geometryLayer: 'surface', category: 'gensBoxes', group: 'gen', groupLabel: 'Generador 1', short: 'G1', x: 84.5, y: 76, color: '#ff8c1a', zone: 'Spawn', title: 'Generador 1 — Spawn (Quick Revive)', desc: 'Primer generador en el laboratorio inicial. En Solo otorga un Quick Revive gratis al activarlo.', checkKey: 'gen1' },
    { id: 'og_2', geometryLayer: 'surface', category: 'gensBoxes', group: 'gen', groupLabel: 'Generador 2', short: 'G2', x: 73.5, y: 43, color: '#ff8c1a', zone: 'Estación Tanque', title: 'Generador 2 — Estación del Tanque', desc: 'Alimenta la zona superior de trincheras. Cerca están la Tablilla G-Strikes y el Disco de Hielo.', checkKey: 'gen2' },
    { id: 'og_3', geometryLayer: 'surface', category: 'gensBoxes', group: 'gen', groupLabel: 'Generador 3', short: 'G3', x: 64.5, y: 53, color: '#ff8c1a', zone: 'Trinchera Speed Cola', title: 'Generador 3 — Speed Cola', desc: 'Activa Speed Cola y abre el acceso derecho hacia Tierra de Nadie.', checkKey: 'gen3' },
    { id: 'og_4', geometryLayer: 'surface', category: 'gensBoxes', group: 'gen', groupLabel: 'Generador 4', short: 'G4', x: 46.8, y: 81, color: '#ff8c1a', zone: 'Juggernog', title: 'Generador 4 — Juggernog y Túnel de Viento', desc: 'Imprescindible encenderlo temprano para comprar Juggernog antes del Panzer de Ronda 8.', checkKey: 'gen4' },
    { id: 'og_5', geometryLayer: 'surface', category: 'gensBoxes', group: 'gen', groupLabel: 'Generador 5', short: 'G5', x: 46.8, y: 8.5, color: '#ff8c1a', zone: 'Stamin-Up', title: 'Generador 5 — Stamin-Up y Túnel de Rayo', desc: 'Alimenta Stamin-Up (vital para correr sobre el barro) y está frente al sello de Rain Fire.', checkKey: 'gen5' },
    { id: 'og_6', geometryLayer: 'surface', category: 'gensBoxes', group: 'gen', groupLabel: 'Generador 6', short: 'G6', x: 12.8, y: 60, color: '#ff8c1a', zone: 'Detrás Iglesia', title: 'Generador 6 — Patio de la Iglesia', desc: 'Al completarlo entrega en su cofre una de las 3 piezas del Bastón de Fuego.', checkKey: 'gen6' },

    { id: 'ob_1', geometryLayer: 'surface', category: 'gensBoxes', group: 'box', groupLabel: 'Caja de Almas #1', short: 'C1', x: 42.6, y: 78, color: '#38bdf8', zone: 'Gen 4', title: 'Caja de Almas #1 — Huella junto a Juggernog', desc: 'Mata ~30 zombies cerca. Si Odin la pisa antes de llenarse se reinicia; vigila el cielo.', checkKey: 'box1' },
    { id: 'ob_2', geometryLayer: 'surface', category: 'gensBoxes', group: 'box', groupLabel: 'Caja de Almas #2', short: 'C2', x: 42.4, y: 12, color: '#38bdf8', zone: 'Gen 5', title: 'Caja de Almas #2 — Huella junto a Stamin-Up', desc: 'Situada en la huella izquierda del Generador 5. Llénala rápido entre pasadas de Odin.', checkKey: 'box2' },
    { id: 'ob_3', geometryLayer: 'surface', category: 'gensBoxes', group: 'box', groupLabel: 'Caja de Almas #3', short: 'C3', x: 28.6, y: 50, color: '#38bdf8', zone: 'Frente Iglesia', title: 'Caja de Almas #3 — Huella este de la Iglesia', desc: 'En la huella de Freya saliendo de Tierra de Nadie hacia la Iglesia.', checkKey: 'box3' },
    { id: 'ob_4', geometryLayer: 'surface', category: 'gensBoxes', group: 'box', groupLabel: 'Caja de Almas #4', short: 'C4', x: 51.8, y: 52, color: '#38bdf8', zone: 'Excavación Este', title: 'Caja de Almas #4 — Huella lateral de Excavación', desc: 'Al costado derecho del Montículo de Excavación. Al llenar las 4 reclama el Puño en el cofre.', checkKey: 'box4' },

    { id: 'ogs_1', geometryLayer: 'surface', category: 'gensBoxes', group: 'gs', groupLabel: 'G-Strikes • Inicio/Fin', short: 'GT', x: 78.5, y: 40, color: '#eab308', zone: 'Mesa Gen 2', title: 'Mesa de Tablillas (G-Strikes) — Estación Tanque', desc: 'Toma aquí la piedra sucia y tráela de vuelta limpia desde la Iglesia SIN PISAR BARRO (+20 bajas melee).', checkKey: 'gs1' },
    { id: 'ogs_2', geometryLayer: 'surface', category: 'gensBoxes', group: 'gs', groupLabel: 'G-Strikes • Pila', short: 'GA', x: 20, y: 45, color: '#eab347', zone: 'Iglesia Arriba', title: 'Pila de Agua Bendita (G-Strikes) — Iglesia Superior', desc: 'Coloca la tablilla en el agua, mata ~20 zombies cuerpo a cuerpo y regresa a Gen 2 sin tocar barro.', checkKey: 'gs2' },

    // --- 4. BASTONES (DISCOS, PIEZAS, TUMBAS, BOLAS Y TÚNELES) ---
    // Hielo
    { id: 'ost_id', geometryLayer: 'surface', category: 'staves', group: 'ice', groupLabel: '❄️ Hielo • Disco', short: 'HD', x: 79.5, y: 48, color: '#38bdf8', zone: 'Búnker Gen 2', title: 'Disco Azul (Hielo) — Estación del Tanque', desc: 'Aparece en una de las 3 mesas/estanterías dentro del búnker del Generador 2.', checkKey: 'si_d' },
    { id: 'ost_it', geometryLayer: 'surface', category: 'staves', group: 'ice', groupLabel: '❄️ Hielo • Túnel', short: 'HT', x: 21.8, y: 66, color: '#38bdf8', zone: 'Bajo Iglesia', title: 'Túnel de Hielo — Bajada entre Iglesia y Gen 6', desc: 'Coloca el Gramófono con el Disco Azul para entrar al ala Norte del Crazy Place y tomar la Gema Azul.', checkKey: 'si_g' },
    { id: 'ost_ig1', geometryLayer: 'surface', category: 'staves', group: 'ice', groupLabel: '❄️ Hielo • Tumba #1', short: 'T1', x: 39, y: 89, color: '#38bdf8', zone: 'Detrás Gen 4', title: 'Tumba de Hielo #1 — Detrás de Juggernog', desc: 'Fuera del mapa mirando detrás de la huella de Gen 4. Congélala con Hielo y destrúyela con arma de balas.', checkKey: 'ice_t1' },
    { id: 'ost_ig2', geometryLayer: 'surface', category: 'staves', group: 'ice', groupLabel: '❄️ Hielo • Tumba #2', short: 'T2', x: 41.2, y: 56, color: '#38bdf8', zone: 'Sur Excavación', title: 'Tumba de Hielo #2 — Ladera del Montículo', desc: 'Al pie suroeste del Montículo de Excavación junto a la huella de Odin.', checkKey: 'ice_t2' },
    { id: 'ost_ig3', geometryLayer: 'surface', category: 'staves', group: 'ice', groupLabel: '❄️ Hielo • Tumba #3', short: 'T3', x: 79, y: 24, color: '#38bdf8', zone: 'Curva Tanque Gen 2', title: 'Tumba de Hielo #3 — Curva de Barro Norte de Gen 2', desc: 'Fuera de la valla en la curva superior donde el Tanque sale del Generador 2.', checkKey: 'ice_t3' },

    // Rayo
    { id: 'ost_ld', geometryLayer: 'surface', category: 'staves', group: 'lightning', groupLabel: '⚡ Rayo • Disco', short: 'RD', x: 45, y: 76, color: '#a855f7', zone: 'Gen 4', title: 'Disco Morado (Rayo) — Zona Juggernog / Gen 4', desc: 'En la mesa junto a Wonderfizz, sobre el carro a la entrada de Gen 4 o al final del Túnel de Viento.', checkKey: 'sl_d' },
    { id: 'ost_lt', geometryLayer: 'surface', category: 'staves', group: 'lightning', groupLabel: '⚡ Rayo • Túnel', short: 'RT', x: 48.2, y: 14, color: '#a855f7', zone: 'Gen 5', title: 'Túnel de Rayo — Bajada junto a Stamin-Up (Gen 5)', desc: 'Lleva al ala Este del Crazy Place donde están la Gema Morada y el Piano del puzzle de mejora.', checkKey: 'sl_g' },
    { id: 'ost_ls1', geometryLayer: 'surface', category: 'staves', group: 'lightning', groupLabel: '⚡ Rayo • Salto #1', short: 'S1', x: 72, y: 66, color: '#a855f7', zone: 'Trinchera Derecha', title: 'Pieza Rayo #1 — Salto del Tanque hacia Pasarela (Iglesia → Gen 2)', desc: 'Viajando en el Tanque de regreso a Gen 2, salta a la pasarela elevada de madera antes de entrar al búnker.', checkKey: 'sl_1' },
    { id: 'ost_ls2', geometryLayer: 'surface', category: 'staves', group: 'lightning', groupLabel: '⚡ Rayo • Salto #2', short: 'S2', x: 48.6, y: 39, color: '#a855f7', zone: 'Excavación NE', title: 'Pieza Rayo #2 — Salto del Tanque a Excavación (Gen 2 → Iglesia)', desc: 'Saliendo de Gen 2 en el Tanque, salta por el costado izquierdo hacia la plataforma del Montículo.', checkKey: 'sl_2' },
    { id: 'ost_ls3', geometryLayer: 'surface', category: 'staves', group: 'lightning', groupLabel: '⚡ Rayo • Salto #3', short: 'S3', x: 22.5, y: 39, color: '#a855f7', zone: 'Entrada Iglesia', title: 'Pieza Rayo #3 — Salto del Tanque a Iglesia Alta (Gen 2 → Iglesia)', desc: 'Justo antes de que el Tanque entre a la Iglesia, salta a la derecha hacia el balcón roto superior.', checkKey: 'sl_3' },

    // Fuego
    { id: 'ost_fd', geometryLayer: 'surface', category: 'staves', group: 'fire', groupLabel: '🔥 Fuego • Disco', short: 'FD', x: 23.2, y: 52, color: '#ef4444', zone: 'Iglesia / Gen 6', title: 'Disco Rojo (Fuego) — Interior Iglesia / Patio Gen 6', desc: 'Aparece entre el Tanque y las escaleras de la Iglesia, en bancos superiores o junto a cajas de Gen 6.', checkKey: 'sf_d' },
    { id: 'ost_ft', geometryLayer: 'surface', category: 'staves', group: 'fire', groupLabel: '🔥 Fuego • Túnel', short: 'FT', x: 78.5, y: 84, color: '#ef4444', zone: 'Junto a Spawn', title: 'Túnel de Fuego — Trinchera entre Gen 1 y Gen 3', desc: 'Conduce al ala Oeste del Crazy Place donde se recoge la Gema Roja y se llenan los 4 calderos.', checkKey: 'sf_g' },
    { id: 'ost_fp1', geometryLayer: 'surface', category: 'staves', group: 'fire', groupLabel: '🔥 Fuego • Pieza Gen 6', short: 'F2', x: 12.8, y: 56, color: '#ef4444', zone: 'Cofre Gen 6', title: 'Pieza Fuego (Gen 6) — Cofre tras activar Generador 6', desc: 'Se entrega automáticamente en el cofre de recompensa al terminar de capturar el Generador 6.', checkKey: 'sf_2' },
    { id: 'ost_fp2', geometryLayer: 'surface', category: 'staves', group: 'fire', groupLabel: '🔥 Fuego • Avión', short: 'F3', x: 43, y: 52, color: '#ef4444', zone: 'Cielo Excavación', title: 'Pieza Fuego (Avión) — Cae junto al Montículo', desc: 'Tras abrir Gen 6, dispara al avión con brillo naranja en el cielo; la pieza aterriza junto a Excavación.', checkKey: 'sf_3' },

    // Viento
    { id: 'ost_wd', geometryLayer: 'surface', category: 'staves', group: 'wind', groupLabel: '🌪️ Viento • Disco', short: 'VD', x: 44.5, y: 15, color: '#eab308', zone: 'Gen 5', title: 'Disco Amarillo (Viento) — Alrededor de Stamin-Up (Gen 5)', desc: 'Sobre cajas junto a Stamin-Up, muro frente al generador o dentro del Túnel de Rayo.', checkKey: 'sw_d' },
    { id: 'ost_wt', geometryLayer: 'surface', category: 'staves', group: 'wind', groupLabel: '🌪️ Viento • Túnel', short: 'VT', x: 51.6, y: 78, color: '#eab308', zone: 'Gen 4', title: 'Túnel de Viento — Bajo la huella derecha de Gen 4', desc: 'Conduce al ala Sur del Crazy Place donde están la Gema Amarilla y los 4 anillos del techo.', checkKey: 'sw_g' },
    { id: 'ost_wb1', geometryLayer: 'surface', category: 'staves', group: 'wind', groupLabel: '🌪️ Viento • Bola #1', short: 'V1', x: 47.5, y: 73, color: '#eab308', zone: 'Gen 4', title: 'Bola Humeante #1 — Zona Juggernog (Gen 4)', desc: 'Dispara con el Bastón de Viento hasta que la columna de humo apunte directo al Montículo central.', checkKey: 'wb1', shotTarget: { x: 45, y: 46, label: 'HUMO →', color: '#eab308' } },
    { id: 'ost_wb2', geometryLayer: 'surface', category: 'staves', group: 'wind', groupLabel: '🌪️ Viento • Bola #2', short: 'V2', x: 27.5, y: 36, color: '#eab308', zone: 'Barro Iglesia', title: 'Bola Humeante #2 — Curva de Barro junto a la Iglesia', desc: 'Gira el humo con un disparo de Viento para que apunte hacia el Montículo de Excavación.', checkKey: 'wb2', shotTarget: { x: 45, y: 46, label: 'HUMO →', color: '#eab308' } },
    { id: 'ost_wb3', geometryLayer: 'surface', category: 'staves', group: 'wind', groupLabel: '🌪️ Viento • Bola #3', short: 'V3', x: 54, y: 19, color: '#eab308', zone: 'Gen 5', title: 'Bola Humeante #3 — Salida derecha de Stamin-Up (Gen 5)', desc: 'Orienta el humo hacia el centro del mapa para que el haz de luz baje a la Excavación.', checkKey: 'wb3', shotTarget: { x: 45, y: 46, label: 'HUMO →', color: '#eab308' } },

    // Gramófono y Disco Negro
    { id: 'ost_gm', geometryLayer: 'surface', category: 'staves', group: 'gram', groupLabel: '📀 Disco Negro', short: 'DN', x: 45, y: 39, color: '#ffb347', zone: 'Borde Excavación', title: 'Disco Negro + Acceso Subsuelo de Excavación', desc: 'El Disco Negro aparece en la carretilla trasera, cajas hacia Iglesia o pasarela norte del Montículo.', checkKey: 'gram2' },

    // Pines en Nivel 2 (Subsuelo / Crazy Place)
    { id: 'oug_gram', geometryLayer: 'underground', category: 'staves', group: 'gram', groupLabel: '📀 Gramófono', short: 'GR', x: 24.5, y: 24, color: '#ffb347', zone: 'Sala Pedestales', title: 'Gramófono y Mesa de Apertura de Excavación', desc: 'Recoge el Gramófono en el suelo junto a la mesa; colócalo con el Disco Negro para desplegar la escalera.', checkKey: 'gram1' },
    { id: 'oug_rings', geometryLayer: 'underground', category: 'staves', group: 'gram', groupLabel: '4 Anillos + Orbe', short: '4A', x: 24.5, y: 52, color: '#ff8c1a', zone: 'Eje Central', title: '4 Palancas de Anillos y Orbe Elemental', desc: 'Cambia los 4 anillos al color del bastón a mejorar y dispara al orbe flotante inferior antes de ir al Crazy Place.' },
    { id: 'oug_pap', geometryLayer: 'underground', category: 'gensBoxes', group: 'gen', groupLabel: 'Pack-a-Punch', short: 'PP', x: 24.5, y: 79, color: '#ff6a00', zone: 'Fondo Excavación', title: 'Pack-a-Punch, Mesa de los 4 Bastones y Pedestal Fuego (Paso 2)', desc: 'Aquí armas los 4 bastones base, mejoras armas (si los 6 generadores están activos) y colocas Fuego en el Paso 2.' },
    { id: 'oug_cp_ice', geometryLayer: 'underground', category: 'staves', group: 'ice', groupLabel: '❄️ Crazy Place Hielo', short: 'CH', x: 73.5, y: 22, color: '#38bdf8', zone: 'Ala Norte', title: 'Pedestal de Hielo & Baldosas Base 3 → Base 4', desc: 'Recoge la Gema Azul, resuelve las 6 baldosas del techo con Hielo y carga ~20 almas para mejorar.', checkKey: 'up_ice' },
    { id: 'oug_cp_lig', geometryLayer: 'underground', category: 'staves', group: 'lightning', groupLabel: '⚡ Crazy Place Rayo', short: 'CR', x: 88, y: 58, color: '#a855f7', zone: 'Ala Este', title: 'Pedestal de Rayo & Teclado Piano en la Pared', desc: 'Toca los 3 acordes (1-3-6, 3-5-7, 2-4-6) tras alinear los 7 paneles eléctricos exteriores.', checkKey: 'up_lightning' },
    { id: 'oug_cp_win', geometryLayer: 'underground', category: 'staves', group: 'wind', groupLabel: '🌪️ Crazy Place Viento', short: 'CV', x: 73.5, y: 78, color: '#eab308', zone: 'Ala Sur', title: 'Pedestal de Viento & 4 Anillos del Techo', desc: 'Dispara a los 4 anillos circulares sobre el portal hasta alinear los símbolos con la línea de entrada.', checkKey: 'up_wind' },
    { id: 'oug_cp_fir', geometryLayer: 'underground', category: 'staves', group: 'fire', groupLabel: '🔥 Crazy Place Fuego', short: 'CF', x: 59, y: 58, color: '#ef4444', zone: 'Ala Oeste', title: 'Pedestal de Fuego & 4 Calderos en las Rejillas', desc: 'Mata zombies sobre la rejilla metálica con el Bastón de Fuego hasta encender los 4 calderos.', checkKey: 'up_fire' },

    // --- 5. LOS 7 PANELES ELÉCTRICOS DEL RAYO (Indicando dirección exacta del dial) ---
    { id: 'op_1', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #1 • 6:00 ↓', short: '↓', x: 49.5, y: 10, color: '#a855f7', zone: 'Gen 5', title: 'Panel Rayo #1 (Gen 5 / Stamin-Up) → Apuntar ABAJO (6:00 ↓)', desc: 'Junto a la máquina de Stamin-Up. Pulsa interactuar hasta que la aguja apunte hacia ABAJO (6:00).', checkKey: 'lp1' },
    { id: 'op_2', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #2 • 3:00 →', short: '→', x: 21, y: 58, color: '#a855f7', zone: 'Iglesia Abajo', title: 'Panel Rayo #2 (Iglesia Planta Baja) → Apuntar DERECHA (3:00 →)', desc: 'En la pared trasera detrás del Tanque en la planta baja de la Iglesia. Girar a la DERECHA (3:00).', checkKey: 'lp2' },
    { id: 'op_3', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #3 • 12:00 ↑', short: '↑', x: 24.5, y: 45, color: '#a855f7', zone: 'Iglesia Arriba', title: 'Panel Rayo #3 (Iglesia Planta Alta) → Apuntar ARRIBA (12:00 ↑)', desc: 'Subiendo las escaleras de la Iglesia junto a Wonderfizz. Girar hacia ARRIBA (12:00).', checkKey: 'lp3' },
    { id: 'op_4', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #4 • 12:00 ↑', short: '↑', x: 49.5, y: 74, color: '#a855f7', zone: 'Gen 4', title: 'Panel Rayo #4 (Entrada Túnel Viento / Gen 4) → Apuntar ARRIBA (12:00 ↑)', desc: 'Frente a la rampa que baja al Túnel de Viento en Gen 4. Girar hacia ARRIBA (12:00).', checkKey: 'lp4' },
    { id: 'op_5', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #5 • 9:00 ←', short: '←', x: 82, y: 84, color: '#a855f7', zone: 'Spawn', title: 'Panel Rayo #5 (Sala Inicial / Gen 1) → Apuntar IZQUIERDA (9:00 ←)', desc: 'En la pared de la sala de inicio junto al pasillo hacia Gen 3. Girar a la IZQUIERDA (9:00).', checkKey: 'lp5' },
    { id: 'op_6', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #6 • 6:00 ↓', short: '↓', x: 77.5, y: 38, color: '#a855f7', zone: 'Búnker Gen 2', title: 'Panel Rayo #6 (Estación del Tanque / Gen 2) → Apuntar ABAJO (6:00 ↓)', desc: 'En la pared interior de la estación donde arranca el Tanque. Girar hacia ABAJO (6:00).', checkKey: 'lp6' },
    { id: 'op_7', geometryLayer: 'surface', category: 'panels', group: 'panels', groupLabel: 'Panel #7 • 12:00 ↑', short: '↑', x: 38.5, y: 45, color: '#a855f7', zone: 'Excavación Oeste', title: 'Panel Rayo #7 (Salida Excavación a Iglesia) → Apuntar ARRIBA (12:00 ↑)', desc: 'En el poste al pie de la rampa del Montículo mirando hacia la Iglesia. Girar hacia ARRIBA (12:00).', checkKey: 'lp7' },

    // --- 6. RUTAS DE ROBOTS, PARADAS DEL TANQUE Y RAIN FIRE ---
    { id: 'ort_thor', geometryLayer: 'surface', category: 'robotsTank', group: 'thor', groupLabel: 'Robot Thor', short: 'TH', x: 70, y: 53, color: '#a855f7', zone: 'Trincheras / Spawn', title: 'Huellas de Entrada — Robot THOR (Pedestal Rayo)', desc: 'Pisa en Gen 2/3 y trinchera de Spawn. Dispara a la planta iluminada del pie para subir (Pieza Viento #1 y Paso 2 Rayo).', checkKey: 'ee_2_thor' },
    { id: 'ort_odin', geometryLayer: 'surface', category: 'robotsTank', group: 'odin', groupLabel: 'Robot Odin', short: 'OD', x: 51.8, y: 49, color: '#eab308', zone: 'Tierra de Nadie', title: 'Huellas de Entrada — Robot ODIN (Pedestal Viento)', desc: 'Cruza Gen 5, Excavación y Gen 4. Mejor robot para pulsar el botón rojo del Paso 3 (Rain Fire).', checkKey: 'ee_2_odin' },
    { id: 'ort_freya', geometryLayer: 'surface', category: 'robotsTank', group: 'freya', groupLabel: 'Robot Freya', short: 'FR', x: 28.6, y: 48, color: '#38bdf8', zone: 'Iglesia / Gen 6', title: 'Huellas de Entrada — Robot FREYA (Pedestal Hielo)', desc: 'Pisa delante y detrás de la Iglesia. Contiene pieza de Viento #3 y pedestal del Bastón de Hielo (Paso 2).', checkKey: 'ee_2_freya' },
    { id: 'ort_tk1', geometryLayer: 'surface', category: 'robotsTank', group: 'tank', groupLabel: 'Parada Tanque #1', short: 'TK', x: 80, y: 42, color: '#ff6a00', zone: 'Estación Gen 2', title: 'Parada del Tanque #1 — Estación Principal (Gen 2)', desc: 'Cuesta 500 pts activarlo. Recorre el tramo Norte hacia la Iglesia (permite los Saltos #2 y #3 de Rayo).' },
    { id: 'ort_tk2', geometryLayer: 'surface', category: 'robotsTank', group: 'tank', groupLabel: 'Parada Tanque #2', short: 'TK', x: 22.8, y: 55, color: '#ff6a00', zone: 'Iglesia Baja', title: 'Parada del Tanque #2 — Enfriamiento en Iglesia', desc: 'Tras enfriarse regresa por el barro Sur hacia Gen 2 (permite el Salto #1 de Rayo y llevar limpia la Tablilla).' },
    { id: 'ort_seal', geometryLayer: 'surface', category: 'robotsTank', group: 'odin', groupLabel: 'Paso 3 • Rain Fire', short: 'RF', x: 48, y: 7.5, color: '#ef4444', zone: 'Exterior Gen 5', title: 'Punto de Lanzamiento G-Strike (Rain Fire — Paso 3)', desc: 'Párate junto a la valla detrás de Gen 5 y lanza el G-Strike al sello de piedra justo cuando tu compañero pulse el botón rojo.', checkKey: 'ee_3', shotTarget: { x: 56.5, y: 4.5, label: 'SELLO', color: '#ef4444' } }
  ]
}
