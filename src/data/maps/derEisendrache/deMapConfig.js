// ============================================================================
// DER EISENDRACHE — PLANO ARQUITECTÓNICO 2D Y MARCADORES PORCENTUALES (0-100)
// Niveles: Vista Completa, Castillo Principal, Undercroft y Zona del Cohete
// ============================================================================

/** @typedef {import('@/types/hub').TacticalMapConfig} TacticalMapConfig */

/** @type {TacticalMapConfig} */
export const DE_MAP_CONFIG = {
  mapId: 'der-eisendrache',
  title: 'Plano Topográfico 2D — Der Eisendrache (Castillo Griffin)',
  subtitle: 'Arquitectura completa de los 3 sectores: Castillo Principal, Cripta Subterránea (Undercroft) y Sitio de Pruebas 935 (Cohete).',
  canvasWidth: 1000,
  canvasHeight: 600,
  backgroundImage: '',

  levels: [
    {
      id: 'all-zones',
      label: 'Vista Completa (3 Zonas)',
      geometryLayer: 'de-blueprint',
      filterZone: null,
      camera: { x: 0, y: 0, w: 1000, h: 600 }
    },
    {
      id: 'castle',
      label: 'Castillo Principal',
      geometryLayer: 'de-blueprint',
      filterZone: 'castle',
      camera: { x: 326, y: 14, w: 662, h: 572 }
    },
    {
      id: 'undercroft',
      label: 'Undercroft (Pirámide)',
      geometryLayer: 'de-blueprint',
      filterZone: 'undercroft',
      camera: { x: 14, y: 14, w: 304, h: 288 }
    },
    {
      id: 'rocket',
      label: 'Zona del Cohete',
      geometryLayer: 'de-blueprint',
      filterZone: 'rocket',
      camera: { x: 14, y: 310, w: 304, h: 278 }
    }
  ],

  categories: [
    {
      id: 'shield',
      label: 'Escudo',
      color: '#ff6a00',
      groups: [
        { id: 'sp1', label: 'Pieza 1 • Patio / Guard Tower (3)', color: '#ff6a00' },
        { id: 'sp2', label: 'Pieza 2 • Discovery / Iglesia (3)', color: '#22d3ee' },
        { id: 'sp3', label: 'Pieza 3 • Undercroft Gravedad (3)', color: '#22c55e' }
      ]
    },
    {
      id: 'pap',
      label: 'Pack-a-Punch',
      color: '#ffb347',
      groups: []
    },
    {
      id: 'stormBow',
      label: 'Arco Eléctrico',
      color: '#38bdf8',
      groups: [
        { id: 'fireShot', label: '3 Fogatas + Línea de Tiro', color: '#ff8c1a' },
        { id: 'urns', label: '3 Urnas Eléctricas', color: '#38bdf8' },
        { id: 'forging', label: 'Veleta, Wall-Run y Cofre', color: '#a855f7' }
      ]
    },
    {
      id: 'dragons',
      label: 'Dragones',
      color: '#ef4444',
      groups: []
    },
    {
      id: 'wisps',
      label: 'Wisps (8)',
      color: '#22d3ee',
      groups: []
    },
    {
      id: 'simonRagnarok',
      label: 'Simón Dice y DG-4',
      color: '#a855f7',
      groups: [
        { id: 'simon', label: 'Simón Dice y Caja Fuerte', color: '#ffb347' },
        { id: 'dg4', label: 'Piezas Ragnarok DG-4', color: '#a855f7' }
      ]
    },
    {
      id: 'mobility',
      label: 'Wunderspheres y TP',
      color: '#22c55e',
      groups: []
    }
  ],

  geometry: {
    'de-blueprint': {
      sectorFrames: [
        { x: 18, y: 18, w: 294, h: 278, title: 'SUBNIVEL: UNDERCROFT (PIRÁMIDE MPD)' },
        { x: 18, y: 314, w: 294, h: 268, title: 'SITIO 935: ZONA DEL COHETE (TEST SITE)' },
        { x: 330, y: 18, w: 652, h: 564, title: 'FORTALEZA: CASTILLO GRIFFIN (NIVEL PRINCIPAL)' }
      ],

      // Patios abiertos empedrados (Courtyard, Tesla Balcony, Rocket Apron)
      grounds: [
        // Patio Principal (Courtyard) y Escalinata Diagonal desde Guard Tower
        {
          mud: false,
          fill: '#111620',
          stroke: '#475569',
          points: '442,164 596,164 596,356 484,424 434,376 434,234'
        },
        // Bastión Central / Tesla Balcony (Patio abierto del Rayo de la Muerte)
        {
          mud: false,
          fill: '#121824',
          stroke: '#4f6078',
          points: '596,210 756,210 778,240 778,348 746,374 596,374'
        },
        // Pasarela exterior Sur-Este (Sky Lift -> Puerta Baja Double Tap)
        {
          mud: false,
          fill: '#10141d',
          stroke: '#3f4b5e',
          points: '704,458 764,458 842,396 842,340 806,340 806,378 748,426 704,426'
        },
        // Plataforma exterior de lanzamiento del Cohete (Polígono fortificado 10 lados)
        {
          mud: false,
          fill: '#121620',
          stroke: '#4f6078',
          points: '112,422 214,422 256,456 256,528 214,562 112,562 70,528 70,456'
        }
      ],

      ledges: [],

      // Estructuras arquitectónicas techadas (roofed: true) y murallas internas
      structures: [
        // ==================== SECTOR 1: CASTILLO PRINCIPAL ====================
        // Sky Lift / Góndola (Spawn)
        {
          roofed: true,
          stroke: '#8292a8',
          points: '604,426 706,426 706,512 678,512 678,532 632,532 632,512 604,512'
        },
        // Corredor Sur-Oeste (Spawn -> Look-Out)
        {
          roofed: false,
          points: '554,454 604,454 604,486 554,486'
        },
        // Look-Out (Mirador Sur con balcón quebrado)
        {
          roofed: true,
          stroke: '#718096',
          points: '488,452 554,452 566,482 556,544 494,544 476,512'
        },
        // Guard Tower (Torreón defensivo poligonal Suroeste)
        {
          roofed: true,
          stroke: '#8292a8',
          points: '384,376 436,376 466,408 466,464 436,496 384,496 354,464 354,408'
        },
        // Discovery Room & Habitación de Samantha (Ala Norte del Castillo)
        {
          roofed: true,
          stroke: '#8292a8',
          points: '486,48 614,48 614,164 486,164 486,112 462,112 462,76 486,76'
        },
        // Griffin Castle / Sala de Armaduras y Torre del Reloj (Norte-Centro)
        {
          roofed: true,
          stroke: '#94a3b8',
          points: '614,68 746,68 746,210 614,210'
        },
        // Balcón saliente de la Torre del Reloj (Punto de disparo Fogata #1)
        {
          roofed: false,
          stroke: '#ff8c1a',
          points: '586,108 614,108 614,148 586,148'
        },
        // Núcleo octogonal del Rayo de la Muerte (Tesla Sphere Platform)
        {
          roofed: true,
          stroke: '#38bdf8',
          points: '656,258 696,258 712,274 712,304 696,320 656,320 640,304 640,274'
        },
        // Pasaje Double Tap y Sala Superior sobre Double Tap
        {
          roofed: true,
          stroke: '#718096',
          points: '746,258 806,258 806,356 746,356'
        },
        // Workshop / Iglesia — Sala de Mando (Ala Este)
        {
          roofed: true,
          stroke: '#94a3b8',
          points: '782,138 944,138 944,214 960,214 960,318 898,318 898,342 806,342 806,258 782,258'
        },

        // ==================== SECTOR 2: UNDERCROFT (PIRÁMIDE) ====================
        // Pasillo Izquierdo + Sala del Teletransportador y Caja Fuerte
        {
          roofed: true,
          stroke: '#718096',
          points: '42,102 122,102 122,202 158,202 158,278 72,278 72,188 42,188'
        },
        // Gran Cámara de la Pirámide (MPD) y Cripta de los Caballeros
        {
          roofed: true,
          stroke: '#8292a8',
          points: '122,56 292,56 292,216 244,216 244,196 122,196'
        },
        // Pirámide MPD Triangular en el centro del Undercroft
        {
          roofed: false,
          fill: '#172538',
          stroke: '#38bdf8',
          strokeWidth: 2.2,
          points: '216,102 244,152 188,152'
        },

        // ==================== SECTOR 3: ZONA DEL COHETE ====================
        // Búnker Interior del Cohete (Teletransportador + Panel 3 Botones + Compuertas)
        {
          roofed: true,
          stroke: '#8292a8',
          points: '92,344 234,344 234,422 92,422'
        }
      ],

      // Escaleras arquitectónicas
      stairs: [
        // Escalinata Guard Tower -> Courtyard
        { x1: 454, y1: 396, x2: 504, y2: 346, stroke: '#94a3b8', dash: '4 3' },
        { x1: 466, y1: 408, x2: 516, y2: 358, stroke: '#94a3b8', dash: '4 3' },
        // Escalera Iglesia -> Undercroft
        { x1: 848, y1: 304, x2: 888, y2: 304, stroke: '#ffb347', dash: '3 3' },
        { x1: 248, y1: 218, x2: 286, y2: 248, stroke: '#ffb347', dash: '3 3' },
        // Compuerta Búnker del Cohete
        { x1: 142, y1: 422, x2: 184, y2: 422, stroke: '#ff6a00', w: 3 }
      ],

      // 4 Placas Azules de Baja Gravedad alrededor de la Pirámide MPD
      footprints: [
        { x: 208, y: 80, w: 16, h: 12, fill: 'rgba(56, 189, 248, 0.25)', stroke: '#38bdf8' },
        { x: 252, y: 124, w: 12, h: 16, fill: 'rgba(56, 189, 248, 0.25)', stroke: '#38bdf8' },
        { x: 208, y: 162, w: 16, h: 12, fill: 'rgba(56, 189, 248, 0.25)', stroke: '#38bdf8' },
        { x: 166, y: 124, w: 12, h: 16, fill: 'rgba(56, 189, 248, 0.25)', stroke: '#38bdf8' }
      ],

      // Etiquetas de salas limpias y sin solapamientos
      labels: [
        // Castillo Principal
        { x: 655, y: 504, text: 'SKY LIFT (SPAWN)', sub: 'QUICK REVIVE' },
        { x: 520, y: 534, text: 'LOOK-OUT' },
        { x: 410, y: 440, text: 'GUARD TOWER' },
        { x: 516, y: 278, text: 'COURTYARD', sub: 'PATIO PRINCIPAL' },
        { x: 550, y: 66, text: 'DISCOVERY ROOM' },
        { x: 682, y: 86, text: 'GRIFFIN CASTLE & RELOJ' },
        { x: 676, y: 246, text: 'TESLA BALCONY (RAYO)', color: '#ffb347' },
        { x: 776, y: 368, text: 'DOUBLE TAP' },
        { x: 874, y: 158, text: 'IGLESIA / SALA DE MANDO', sub: 'WORKSHOP & POWER' },

        // Undercroft
        { x: 208, y: 48, text: 'SALA DE LA PIRÁMIDE (MPD)', color: '#38bdf8' },
        { x: 115, y: 270, text: 'TELEPORTER & BÓVEDA' },
        { x: 272, y: 234, text: '↘ A IGLESIA', size: 8, color: '#ffb347' },

        // Zona del Cohete
        { x: 162, y: 358, text: 'BÚNKER DEL COHETE' },
        { x: 162, y: 552, text: 'PLATAFORMA DEL COHETE' }
      ],

      // Vectores tácticos para movilidad (Wunderspheres + Teletransportador)
      categoryVectors: {
        mobility: [
          {
            d: 'M 612 274 Q 535 215 466 234',
            color: '#22c55e',
            arrow: true,
            label: 'SALTO WUNDERSPHERE',
            lx: 536,
            ly: 214
          },
          {
            d: 'M 112 522 Q 280 565 464 246',
            color: '#22c55e',
            arrow: true,
            label: 'RETORNO COHETE → PATIO',
            lx: 262,
            ly: 572
          },
          {
            d: 'M 115 248 L 130 366',
            color: '#38bdf8',
            dash: '4 4',
            arrow: true,
            label: 'ENLACE TP',
            lx: 84,
            ly: 306
          }
        ]
      }
    }
  },

  // ==========================================================================
  // PINES INTERACTIVOS EN COORDENADAS PORCENTUALES (x: 0-100, y: 0-100)
  // ==========================================================================
  markers: [
    // --- 1. ESCUDO COHETE (9 ubicaciones agrupadas en Pieza 1, Pieza 2 y Pieza 3) ---
    { id: 'des_1a', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'shield', group: 'sp1', groupLabel: 'Escudo • Pieza 1 (1/3)', short: 'E1', x: 52.5, y: 84, color: '#ff6a00', zone: 'Look-Out', title: 'Escudo Pieza 1 (Spawn A) — Balcón quebrado de Look-Out', desc: 'Saliendo del Spawn hacia la izquierda, apoyada junto al muro roto que mira al precipicio.' },
    { id: 'des_1b', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'shield', group: 'sp1', groupLabel: 'Escudo • Pieza 1 (2/3)', short: 'E1', x: 38.5, y: 72, color: '#ff6a00', zone: 'Guard Tower', title: 'Escudo Pieza 1 (Spawn B) — Interior de Guard Tower', desc: 'A mitad de la escalera circular de piedra dentro del torreón, frente al primer Dragón.' },
    { id: 'des_1c', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'shield', group: 'sp1', groupLabel: 'Escudo • Pieza 1 (3/3)', short: 'E1', x: 46.5, y: 58, color: '#ff6a00', zone: 'Patio Inferior', title: 'Escudo Pieza 1 (Spawn C) — Cajas al pie del Patio', desc: 'Subiendo la escalinata desde Guard Tower al Patio, apoyada en cajas a la izquierda.' },

    { id: 'des_2a', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'shield', group: 'sp2', groupLabel: 'Escudo • Pieza 2 (1/3)', short: 'E2', x: 51.5, y: 22, color: '#22d3ee', zone: 'Samantha', title: 'Escudo Pieza 2 (Spawn A) — Pasillo fuera de Hab. Samantha', desc: 'Apoyada junto a los maniquíes y el globo terráqueo frente al cuarto de Samantha.' },
    { id: 'des_2b', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'shield', group: 'sp2', groupLabel: 'Escudo • Pieza 2 (2/3)', short: 'E2', x: 58.5, y: 14, color: '#22d3ee', zone: 'Discovery Room', title: 'Escudo Pieza 2 (Spawn B) — Balcón de Discovery Room', desc: 'En el balcón exterior de madera que asoma sobre el Patio Superior desde Discovery Room.' },
    { id: 'des_2c', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'shield', group: 'sp2', groupLabel: 'Escudo • Pieza 2 (3/3)', short: 'E2', x: 85.5, y: 27, color: '#22d3ee', zone: 'Iglesia Alta', title: 'Escudo Pieza 2 (Spawn C) — Piso superior de la Iglesia', desc: 'Subiendo las escaleras laterales de la Sala de Mando (sobre Speed Cola), apoyada junto a las ventanas.' },

    { id: 'des_3a', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'shield', group: 'sp3', groupLabel: 'Escudo • Pieza 3 (1/3)', short: 'E3', x: 14.5, y: 14, color: '#22c55e', zone: 'Undercroft', title: 'Escudo Pieza 3 (Spawn A) — Viga encima del Pack-a-Punch', desc: 'Requiere activar Baja Gravedad (4 placas azules). Corre por la pared sobre la ubicación del PaP.' },
    { id: 'des_3b', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'shield', group: 'sp3', groupLabel: 'Escudo • Pieza 3 (2/3)', short: 'E3', x: 15, y: 30, color: '#22c55e', zone: 'Undercroft', title: 'Escudo Pieza 3 (Spawn B) — Dintel sobre puerta al Teleporter', desc: 'En Baja Gravedad, salta hacia el marco superior encima del pasillo que baja al Teletransportador.' },
    { id: 'des_3c', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'shield', group: 'sp3', groupLabel: 'Escudo • Pieza 3 (3/3)', short: 'E3', x: 25.5, y: 12, color: '#22c55e', zone: 'Undercroft', title: 'Escudo Pieza 3 (Spawn C) — Pared alta sobre el Dragón #3', desc: 'En Baja Gravedad, corre por la pared encima de los cofres de arcos y el mural del tercer Dragón.' },

    // --- 2. PACK-A-PUNCH (3 ubicaciones posibles) ---
    { id: 'dep_1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'pap', group: 'pap', groupLabel: 'Pack-a-Punch #1', short: 'P1', x: 67.5, y: 37, color: '#ffb347', zone: 'Bastión / Rayo', title: 'Pack-a-Punch (Ubicación 1) — Muro del Rayo de la Muerte', desc: 'En el balcón trasero junto a las escaleras del Rayo de la Muerte. Si no está la máquina, activa aquí su pieza.' },
    { id: 'dep_2', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'pap', group: 'pap', groupLabel: 'Pack-a-Punch #2', short: 'P2', x: 13.5, y: 22, color: '#ffb347', zone: 'Undercroft', title: 'Pack-a-Punch (Ubicación 2) — Sala de la Pirámide', desc: 'En el muro izquierdo de la cámara de la Pirámide MPD, justo frente a la mesa de trabajo.' },
    { id: 'dep_3', geometryLayer: 'de-blueprint', zoneId: 'rocket', category: 'pap', group: 'pap', groupLabel: 'Pack-a-Punch #3', short: 'P3', x: 22.5, y: 85, color: '#ffb347', zone: 'Zona Cohete', title: 'Pack-a-Punch (Ubicación 3) — Plataforma del Cohete', desc: 'En el extremo derecho del patio exterior del Cohete, al lado de las cajas de munición.' },

    // --- 3. ARCO ELÉCTRICO (Veleta, 3 Fogatas con línea punteada de disparo, 3 Urnas y Wall-Run) ---
    { id: 'deb_wv', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'stormBow', group: 'forging', groupLabel: 'Paso 1 • Veleta', short: 'VL', x: 63.5, y: 39, color: '#a855f7', zone: 'Bastión Izq.', title: 'Veleta del Dragón — Flecha Rota y Humo Azul', desc: 'Dispara con el arco base a la veleta sobre el muro entre Patio y Rayo de la Muerte para iniciar el Arco Eléctrico.', checkKey: 'p2_1' },

    {
      id: 'deb_bf1',
      geometryLayer: 'de-blueprint',
      zoneId: 'castle',
      category: 'stormBow',
      group: 'fireShot',
      groupLabel: 'Tiro a Fogata #1',
      short: 'F1',
      x: 59.5,
      y: 21,
      color: '#ff8c1a',
      zone: 'Balcón Torre Reloj',
      title: 'Posición de Disparo #1 → Fogata Norte (Desde Torre del Reloj)',
      desc: 'Sal a la pasarela exterior de la Torre del Reloj y apunta con caída media hacia la torre lejana en la montaña.',
      shotTarget: { x: 40, y: 8, label: 'FOGATA #1', color: '#ff6a00' }
    },
    {
      id: 'deb_bf2',
      geometryLayer: 'de-blueprint',
      zoneId: 'castle',
      category: 'stormBow',
      group: 'fireShot',
      groupLabel: 'Tiro a Fogata #2',
      short: 'F2',
      x: 75.5,
      y: 55,
      color: '#ff8c1a',
      zone: 'Sobre Double Tap',
      title: 'Posición de Disparo #2 → Fogata Sur (Desde Escaleras Rayo / Double Tap)',
      desc: 'Párate en las escaleras entre el Rayo de la Muerte y Double Tap mirando al valle sur fuera de la muralla.',
      shotTarget: { x: 88, y: 89, label: 'FOGATA #2', color: '#ff6a00' }
    },
    {
      id: 'deb_bf3',
      geometryLayer: 'de-blueprint',
      zoneId: 'rocket',
      category: 'stormBow',
      group: 'fireShot',
      groupLabel: 'Tiro a Fogata #3',
      short: 'F3',
      x: 18,
      y: 76,
      color: '#ff8c1a',
      zone: 'Patio del Cohete',
      title: 'Posición de Disparo #3 → Fogata del Cohete (Pico Derecho)',
      desc: 'Sal del búnker al patio del Cohete y apunta bien alto a la cima rocosa de la derecha. Tiro más corto y directo.',
      shotTarget: { x: 28, y: 61, label: 'FOGATA #3', color: '#ff6a00' }
    },

    { id: 'deb_u1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'stormBow', group: 'urns', groupLabel: 'Urna Eléctrica #1', short: 'U1', x: 63.5, y: 26, color: '#38bdf8', zone: 'Torre del Reloj', title: 'Urna Electrificada #1 — Planta Baja Torre del Reloj', desc: 'Dentro de la base de la Torre del Reloj (~5 bajas). Tensa el arco junto a ella para electrificar la punta y re-disparar a Fogata #1.' },
    { id: 'deb_u2', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'stormBow', group: 'urns', groupLabel: 'Urna Eléctrica #2', short: 'U2', x: 77.5, y: 46, color: '#38bdf8', zone: 'Sobre Double Tap', title: 'Urna Electrificada #2 — Sala encima de Double Tap', desc: 'Justo debajo de la Wundersphere derecha (~5 bajas). Carga la flecha aquí para re-disparar a Fogata #2.' },
    { id: 'deb_u3', geometryLayer: 'de-blueprint', zoneId: 'rocket', category: 'stormBow', group: 'urns', groupLabel: 'Urna Eléctrica #3', short: 'U3', x: 18.5, y: 61, color: '#38bdf8', zone: 'Búnker Cohete', title: 'Urna Electrificada #3 — Esquina junto al Teletransportador', desc: 'Dentro del búnker del Cohete tras cajas (~5 bajas). Carga aquí la flecha antes de salir a disparar a Fogata #3.' },

    { id: 'deb_wr', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'stormBow', group: 'forging', groupLabel: 'Wall-Run & Cofre', short: 'WR', x: 21.5, y: 22, color: '#a855f7', zone: 'Pirámide MPD', title: '5 Símbolos de Viento (Wall-Run) y Cofre del Arco Eléctrico', desc: 'Corre por las 5 placas de viento sin tocar el suelo en Baja Gravedad. Al final carga 20 almas en el cofre junto a la Pirámide.', checkKey: 'p2_3' },

    // --- 4. LOS 3 DRAGONES Y CRIPTA DEL ARCO BASE ---
    { id: 'ded_1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'dragons', group: 'dragons', groupLabel: 'Dragón #1', short: 'D1', x: 43.5, y: 66, color: '#ef4444', zone: 'Guard Tower / Patio', title: 'Dragón de Piedra #1 — Escaleras Inferiores (Guard Tower)', desc: 'Primer dragón óptimo en rondas 2–3. Mata ~8 zombies de uno en uno esperando a que termine de tragar cada alma.' },
    { id: 'ded_2', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'dragons', group: 'dragons', groupLabel: 'Dragón #2', short: 'D2', x: 83, y: 34, color: '#ef4444', zone: 'Iglesia (Speed Cola)', title: 'Dragón de Piedra #2 — Chimenea de la Iglesia / Sala de Mando', desc: 'Segundo dragón óptimo tras encender la Electricidad (~8 zombies uno por uno frente a Speed Cola).' },
    { id: 'ded_3', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'dragons', group: 'dragons', groupLabel: 'Dragón #3', short: 'D3', x: 19, y: 15, color: '#ef4444', zone: 'Undercroft', title: 'Dragón de Piedra #3 — Mural sobre la Pirámide MPD', desc: 'Tercer dragón óptimo. Al completarlo subes por la cripta recogiendo inmediatamente el arco base.' },
    { id: 'ded_bow', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'dragons', group: 'dragons', groupLabel: 'Arco Base', short: 'AB', x: 27, y: 31, color: '#ffb347', zone: 'Cripta Caballeros', title: 'Tumba del Caballero — Arco Base (Ira de los Antiguos) y Vara Dorada', desc: 'Aquí recoges el arco base tras los 3 dragones, y en la Fase 6 insertas la Vara Dorada para invocar al Guardián.', checkKey: 'p1_3' },

    // --- 5. LOS 8 PUNTOS DE WISPS (Coordinados 1:1 con el Tracker de Wisps) ---
    { id: 'dew_1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #1 (Tracker)', short: 'W1', x: 68, y: 81, color: '#22d3ee', zone: 'Spawn', title: '1. Teléfono en el inicio (Spawn, junto a Quick Revive)', desc: 'Sobre la columna/pared a un costado de Quick Revive en la plataforma del Sky Lift.', checkKey: 'wisp:w1' },
    { id: 'dew_2', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #2 (Tracker)', short: 'W2', x: 91, y: 31, color: '#22d3ee', zone: 'Electricidad', title: '2. Teléfono junto al interruptor de Electricidad (Power)', desc: 'En la mesa/pared justo a la izquierda de la palanca de Electricidad al fondo de la Iglesia.', checkKey: 'wisp:w2' },
    { id: 'dew_3', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #3 (Tracker)', short: 'W3', x: 79, y: 59, color: '#22d3ee', zone: 'Double Tap', title: '3. Neumático de carro cerca de Double Tap', desc: 'En la rueda delantera del automóvil destruido junto al arco de piedra de Double Tap.', checkKey: 'wisp:w3' },
    { id: 'dew_4', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #4 (Tracker)', short: 'W4', x: 78, y: 50, color: '#22d3ee', zone: 'Sobre Double Tap', title: '4. Caja/archivador encima de Double Tap (junto a Wundersphere)', desc: 'En la esquina oscura junto a la Wundersphere en la habitación sobre Double Tap.', checkKey: 'wisp:w4' },
    { id: 'dew_5', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #5 (Tracker)', short: 'W5', x: 54.5, y: 17, color: '#22d3ee', zone: 'Samantha', title: '5. Globo terráqueo junto a la habitación de Samantha', desc: 'Brilla sobre el globo terráqueo en el pasillo que conecta el cuarto de Samantha con Discovery Room.', checkKey: 'wisp:w5' },
    { id: 'dew_6', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #6 (Tracker)', short: 'W6', x: 92, y: 45, color: '#22d3ee', zone: 'Iglesia', title: '6. Radio en la esquina frente a Speed Cola (Iglesia)', desc: 'Sobre la mesa con equipos de radio en la esquina opuesta a Speed Cola dentro de la Iglesia.', checkKey: 'wisp:w6' },
    { id: 'dew_7', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #7 (Tracker)', short: 'W7', x: 82.5, y: 27, color: '#22d3ee', zone: 'Iglesia', title: '7. Reloj de pared encima del dragón en la Iglesia', desc: 'En lo alto del muro central de la Iglesia, encima de la chimenea del Dragón #2.', checkKey: 'wisp:w7' },
    { id: 'dew_8', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'wisps', group: 'wisps', groupLabel: 'Wisp #8 (Tracker)', short: 'W8', x: 70.5, y: 28, color: '#22d3ee', zone: 'Pasillo Torre', title: '8. Reloj de pared en el pasillo sobre las escaleras (Torre ↔ Iglesia)', desc: 'En la galería superior que conecta los cuarteles/Torre del Reloj con la Iglesia.', checkKey: 'wisp:w8' },

    // --- 6. SIMÓN DICE, CAJA FUERTE Y RAGNAROK DG-4 ---
    { id: 'desr_dr', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'simonRagnarok', group: 'simon', groupLabel: 'Interruptor Rayo', short: 'SW', x: 69.5, y: 44, color: '#ff6a00', zone: 'Bastión Rayo', title: 'Rayo de la Muerte — Fusibles, Modo PROTECT/DESTROY y Botón Verde', desc: 'Ponlo en PROTECT para abrir la Caja Fuerte, y cámbialo obligatoriamente a DESTROY antes de hacer Simón Dice. Detrás está el botón verde que derriba el cohete.', checkKey: 'p4_6' },
    { id: 'desr_pc', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'simonRagnarok', group: 'simon', groupLabel: 'Terminal Código', short: 'PC', x: 67, y: 19, color: '#ffb347', zone: 'Junto a Torre', title: 'Terminal del Código de 3 Símbolos (Abre Caja Fuerte)', desc: 'Con el Rayo en PROTECT activo, introduce aquí los 3 símbolos anotados en el Viaje al Pasado #1 (también finaliza el EE con la Llave).', checkKey: 'p4_3' },
    { id: 'desr_sf', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'simonRagnarok', group: 'simon', groupLabel: 'Caja Fuerte 935', short: 'CF', x: 8.8, y: 38, color: '#ffb347', zone: 'Sala Teleporter', title: 'Caja Fuerte 935 y Caja del Kronorium (Pasado)', desc: 'En el pasado miras aquí el código y en el Viaje #2 abres la caja de la Tabla de Piedra. En el presente recoges los 2 fusibles Tesla.', checkKey: 'p4_4' },
    { id: 'desr_s1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'simonRagnarok', group: 'simon', groupLabel: 'Simón Dice #1', short: 'S1', x: 62, y: 18, color: '#ffb347', zone: 'Torre del Reloj', title: 'Simón Dice #1 — 4 Pantallas en Torre del Reloj', desc: 'Inserta el disquete y repite la secuencia con el Anotador Izq → Der (asegúrate de que el Rayo esté en DESTROY).', checkKey: 'p4_7' },
    { id: 'desr_s2', geometryLayer: 'de-blueprint', zoneId: 'rocket', category: 'simonRagnarok', group: 'simon', groupLabel: 'Simón Dice #2', short: 'S2', x: 10, y: 78, color: '#ffb347', zone: 'Patio Cohete', title: 'Simón Dice #2 — 4 Pantallas en Plataforma del Cohete', desc: 'Espera si está por sonar una prueba del cohete. Al completarlo se encenderán las 2 esferas gigantes del Bastión.', checkKey: 'p4_8' },

    { id: 'desr_rg1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'simonRagnarok', group: 'dg4', groupLabel: 'Ragnarok • Pieza 1', short: 'R1', x: 52, y: 46, color: '#a855f7', zone: 'Patio / Ronda 12', title: 'Ragnarok DG-4 (Pieza 1) — Drop del Panzer Soldat', desc: 'La suelta automáticamente el primer Panzer Soldat al eliminarlo en Ronda 12 (o el que aparece tras el Viaje #1).', checkKey: 'p1_6' },
    { id: 'desr_rg2', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'simonRagnarok', group: 'dg4', groupLabel: 'Ragnarok • Pieza 2', short: 'R2', x: 66.5, y: 49, color: '#a855f7', zone: 'Aire Bastión', title: 'Ragnarok DG-4 (Pieza 2) — Flotando en el Rayo de la Muerte', desc: 'Activa el Rayo de la Muerte y lanza la Wundersphere del Bastión (o Patio) para atravesar la pieza en el aire.', checkKey: 'p1_7' },
    { id: 'desr_rg3', geometryLayer: 'de-blueprint', zoneId: 'rocket', category: 'simonRagnarok', group: 'dg4', groupLabel: 'Ragnarok • Pieza 3', short: 'R3', x: 20.5, y: 65, color: '#a855f7', zone: 'Búnker Cohete', title: 'Ragnarok DG-4 (Pieza 3) — Palanca Prueba Cohete + 3 Luces Verdes', desc: 'Cuando inicie una prueba del cohete, tira de la palanca junto a la compuerta exterior, entra al búnker, espera las 3 luces verdes en la consola y tómala en el Teleporter.', checkKey: 'p1_8' },
    { id: 'desr_boss', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'simonRagnarok', group: 'dg4', groupLabel: 'Entrada Boss Fight', short: 'BF', x: 21.5, y: 27, color: '#ef4444', zone: 'Placas Pirámide', title: 'Placas de la Pirámide — Colocar Vial y Ragnarok DG-4 (Boss Fight)', desc: 'Tras cargar las 4 estaciones del Guardián (no olvides poner la Tabla de Piedra en Double Tap), planta todos los DG-4 sobre las placas azules para iniciar el Jefe.', checkKey: 'p7_4' },

    // --- 7. WUNDERSPHERES Y TELETRANSPORTADOR ---
    { id: 'dem_w1', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'mobility', group: 'ws', groupLabel: 'Wundersphere #1', short: 'J1', x: 61.2, y: 46, color: '#22c55e', zone: 'Bastión Izq.', title: 'Wundersphere — Bastión Izquierdo (Hacia Patio)', desc: 'Salto rápido de escape desde el Rayo de la Muerte hacia el Patio; recoge la pieza flotante de los DG-4 cuando está en esa ruta.' },
    { id: 'dem_w2', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'mobility', group: 'ws', groupLabel: 'Wundersphere #2', short: 'J2', x: 73.8, y: 46, color: '#22c55e', zone: 'Sobre Double Tap', title: 'Wundersphere — Bastión Derecho / Sobre Double Tap', desc: 'Lanza hacia la entrada del Spawn / Torre; segunda ruta posible para agarrar en el aire la pieza del Ragnarok DG-4.' },
    { id: 'dem_w3', geometryLayer: 'de-blueprint', zoneId: 'castle', category: 'mobility', group: 'ws', groupLabel: 'Wundersphere #3', short: 'J3', x: 46.5, y: 39, color: '#22c55e', zone: 'Patio Superior', title: 'Wundersphere — Patio Superior (Hacia Bastión Rayo)', desc: 'Conecta el Patio directamente con el balcón del Rayo de la Muerte por 500 pts.' },
    { id: 'dem_w4', geometryLayer: 'de-blueprint', zoneId: 'rocket', category: 'mobility', group: 'ws', groupLabel: 'Wundersphere #4', short: 'J4', x: 11.2, y: 87, color: '#22c55e', zone: 'Patio Cohete', title: 'Wundersphere — Escape Rápido del Cohete al Patio', desc: 'Única forma de regresar de la Zona del Cohete sin gastar 500 pts de nuevo en el Teletransportador (y segura durante pruebas).' },
    { id: 'dem_tp1', geometryLayer: 'de-blueprint', zoneId: 'undercroft', category: 'mobility', group: 'tp', groupLabel: 'Teleporter Cripta', short: 'TP', x: 11.5, y: 41, color: '#38bdf8', zone: 'Undercroft', title: 'Teletransportador Principal & 6 Clavijas (Viaje al Pasado)', desc: 'Viaja al Cohete (luz blanca) o al Pasado del Dr. Groph (luz morada tras activar las 6 clavijas con arco base + 4 Wisps).', checkKey: 'p3_1' },
    { id: 'dem_tp2', geometryLayer: 'de-blueprint', zoneId: 'rocket', category: 'mobility', group: 'tp', groupLabel: 'Teleporter Cohete', short: 'TP', x: 13, y: 61, color: '#38bdf8', zone: 'Búnker Cohete', title: 'Teletransportador — Búnker del Cohete', desc: 'Punto de llegada en el Sitio 935 y plataforma donde se materializa la Pieza 3 de los Ragnarok DG-4.' }
  ]
}
