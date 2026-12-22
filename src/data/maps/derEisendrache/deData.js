// ============================================================================
// DER EISENDRACHE (CASTILLO GRIFFIN — AUSTRIA, 1945)
// Datos tácticos de las 7 fases, Arco Eléctrico, herramientas, Jefe y guías
// ============================================================================

export {
  DE_TABS,
  DE_ALL_STEP_KEYS,
  DE_TRACKED_KEYS,
  DE_DEFAULT_EXTRA_STATE
} from './deMeta'

export const DE_SYMBOLS = [
  {
    id: 'lightning',
    name: 'Rayo',
    paths: [
      { tag: 'polygon', attrs: { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' } }
    ]
  },
  {
    id: 'circle',
    name: 'Círculo',
    paths: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '8' } },
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '2.5', fill: 'currentColor' } }
    ]
  },
  {
    id: 'rocket',
    name: 'Cohete',
    paths: [
      { tag: 'path', attrs: { d: 'M12 2L16 8v7l-4 4-4-4V8l4-6z' } },
      { tag: 'path', attrs: { d: 'M8 13l-3 3v3l3-1' } },
      { tag: 'path', attrs: { d: 'M16 13l3 3v3l-3-1' } }
    ]
  },
  {
    id: 'door',
    name: 'Puerta',
    paths: [
      { tag: 'path', attrs: { d: 'M5 3h10l4 4v14H5V3z' } },
      { tag: 'line', attrs: { x1: '9', y1: '12', x2: '15', y2: '12' } }
    ]
  }
]

export const DE_WISP_LOCATIONS = [
  { id: 'w1', num: 1, zone: 'Spawn', label: '1. Teléfono en el inicio (Spawn, junto a Quick Revive)' },
  { id: 'w2', num: 2, zone: 'Electricidad', label: '2. Teléfono junto al interruptor de Electricidad (Power)' },
  { id: 'w3', num: 3, zone: 'Double Tap', label: '3. Neumático de carro cerca de Double Tap' },
  { id: 'w4', num: 4, zone: 'Sobre Double Tap', label: '4. Caja/archivador encima de Double Tap (junto a Wundersphere)' },
  { id: 'w5', num: 5, zone: 'Samantha', label: '5. Globo terráqueo junto a la habitación de Samantha' },
  { id: 'w6', num: 6, zone: 'Iglesia', label: '6. Radio en la esquina frente a Speed Cola (iglesia)' },
  { id: 'w7', num: 7, zone: 'Iglesia', label: '7. Reloj de pared encima del dragón en la iglesia (Speed Cola)' },
  { id: 'w8', num: 8, zone: 'Pasillo Torre', label: '8. Reloj de pared en el pasillo sobre las escaleras (Torre ↔ Iglesia)' }
]

export const DE_PHASES = [
  {
    id: 'fase-1',
    shortNav: '1. Setup',
    title: 'Fase 1: Preparación Base (Setup)',
    banner: {
      type: 'info',
      text: 'Juega en partida SOLO o PRIVADA CLASIFICATORIA (Ranked) para que el juego solo te pida mejorar 1 arco en lugar de los 4.'
    },
    steps: [
      { id: 'p1_1', title: 'Encender la Electricidad', desc: 'Activa el interruptor en la iglesia / sala de mando.' },
      {
        id: 'p1_2',
        title: 'Alimentar los 3 Dragones (~8 zombis c/u)',
        desc: 'Mátalos de uno en uno cerca de cada dragón: Patio inferior, Iglesia/Sala de mando y Sala de la Pirámide.',
        jump: { tab: 'tab-mapa', mapCategory: 'dragons', label: 'Mapa Dragones →' }
      },
      { id: 'p1_3', title: 'Recoger el arco base (Ira de los Antiguos)', desc: 'Aparece en la cripta de los caballeros tras llenar el tercer dragón.' },
      { id: 'p1_4', title: 'Activar la Baja Gravedad', desc: 'Pisa las 4 placas azules en el suelo de la Sala de la Pirámide hasta que se iluminen.' },
      {
        id: 'p1_5',
        title: 'Construir el Escudo Cohete',
        badge: 'RECOMENDADO',
        desc: 'Recoge las 3 piezas (patio/torre, zona de la iglesia y sala de la Pirámide en baja gravedad) y constrúyelo.',
        jump: { tab: 'tab-mapa', mapCategory: 'shield', label: 'Spawns Escudo →' }
      },
      {
        id: 'p1_6',
        title: 'Ragnarok DG-4 — Pieza 1 (Panzer Soldat)',
        badge: 'OBLIGATORIO',
        desc: 'Mata al primer Panzer Soldat (ronda ~12) y recoge la pieza que suelta.',
        jump: { tab: 'tab-mapa', el: 'guide-de-panzer', guide: 'dg_panzer', label: 'Guía Panzer →' }
      },
      { id: 'p1_7', title: 'Ragnarok DG-4 — Pieza 2 (Rayo de la Muerte)', badge: 'OBLIGATORIO', desc: 'Activa el Rayo de la Muerte (1000 pts) y usa la plataforma de salto (Wundersphere) para agarrar la pieza flotando en el aire.' },
      { id: 'p1_8', title: 'Ragnarok DG-4 — Pieza 3 (Zona del Cohete)', badge: 'OBLIGATORIO', desc: 'Sobrevive a una prueba del cohete dentro del búnker, acciona la palanca verde junto a la puerta y pulsa los 3 botones verdes del panel para que aparezca en el teletransportador.' },
      { id: 'p1_9', title: 'Ensamblar los Ragnarok DG-4', badge: 'OBLIGATORIO', desc: 'Constrúyelos en cualquier mesa de trabajo.' }
    ]
  },
  {
    id: 'fase-2',
    shortNav: '2. Arco Relámpago',
    title: 'Fase 2: Mejorar el Arco del Relámpago (Storm Bow)',
    jumpTab: { tab: 'tab-arco', label: 'Abrir Guía Visual del Arco →' },
    steps: [
      { id: 'p2_1', title: 'Disparar a la veleta y recoger la flecha rota', desc: 'Dispara con el arco base al dragón giratorio junto al Rayo de la Muerte y recoge la flecha que cae.' },
      {
        id: 'p2_2',
        title: 'Encender las 3 hogueras fuera del mapa',
        desc: '(1) Desde el balcón de la Torre del Reloj, (2) Desde las escaleras/plataforma junto al Rayo de la Muerte sobre Double Tap, (3) En la montaña alta a la derecha en la Zona del Cohete.',
        jump: { tab: 'tab-mapa', mapCategory: 'stormBow', label: 'Plano 3 Fogatas →' }
      },
      { id: 'p2_3', title: 'Correr por la pared en Baja Gravedad (5 símbolos)', desc: 'Pisa los 5 símbolos de viento en la pared de la Pirámide seguidos sin tocar el suelo.' },
      { id: 'p2_4', title: 'Llenar las 3 urnas electrificadas (~5 almas c/u)', desc: 'Ubicaciones: Torre del Reloj, habitación sobre Double Tap, y búnker del Cohete (esquina del teletransportador).' },
      { id: 'p2_5', title: 'Electrificar la flecha y volver a disparar a las 3 hogueras', desc: 'Acércate a cada urna llena con el arco tensado para cargar electricidad en la punta y dispara de nuevo a las 3 hogueras.' },
      { id: 'p2_6', title: 'Interactuar con el humo azul en la veleta', desc: 'Pulsa interactuar en la base de la veleta (caerá un rayo) y recoge la flecha reforjada.' },
      { id: 'p2_7', title: 'Cargar la flecha en la Pirámide y recoger el Arco del Relámpago', desc: 'Coloca la flecha en la caja del Relámpago, mata ~20 zombis cerca y recoge tu arco mejorado.' }
    ],
    bannerBottom: {
      type: 'tip',
      text: 'TIP PRO: Antes de recoger el Arco del Relámpago mejorado, aprovecha que todavía tienes el arco base en la mano para disparar a las 6 clavijas amarillas del teletransportador (primer paso de la Fase 3).'
    }
  },
  {
    id: 'fase-3',
    shortNav: '3. Viaje #1',
    title: 'Fase 3: Viaje en el Tiempo #1 (Wisps y Código)',
    steps: [
      { id: 'p3_1', title: 'Disparar a las 6 clavijas del teletransportador', badge: 'ARCO BASE', desc: 'Con el arco SIN mejorar, dispara a las 6 esferas amarillas alrededor del teletransportador hasta que se pongan azules (escucharás un gruñido de Margwa).' },
      {
        id: 'p3_2',
        title: 'Disparar a 4 Wisps en la misma ronda',
        badge: 'ARCO MEJORADO',
        desc: 'Usa el Arco del Relámpago y el Rastreador de Wisps para encontrar y disparar a los 4 orbes azules.',
        jump: { tab: 'tab-herramientas', el: 'tool-wisps', label: 'Rastreador Wisps →' }
      },
      { id: 'p3_3', title: 'Entrar al teletransportador (luz morada)', desc: 'Viajarás al pasado por tiempo limitado. ¡Prepárate para actuar rápido!' },
      { id: 'p3_4', title: 'En el pasado: Recoger los fusibles azules', desc: 'Están sobre la caja a la derecha del teletransportador.' },
      { id: 'p3_5', title: 'En el pasado: Recoger el bote de almas (Vial)', desc: 'Está sobre la mesa / escritorio frente a ti.' },
      {
        id: 'p3_6',
        title: 'En el pasado: Anotar el código de 3 símbolos',
        badge: 'CRÍTICO',
        desc: 'Mira al Dr. Groph introducir los 3 símbolos en la caja fuerte y anótalos en el Anotador.',
        jump: { tab: 'tab-herramientas', el: 'tool-safe', label: 'Caja Fuerte →' }
      },
      { id: 'p3_7', title: 'Al volver al presente: Eliminar al Panzer Soldat', desc: 'Aparecerá en la Zona del Cohete. Intenta eliminarlo sin terminar la ronda si te conviene.' }
    ]
  },
  {
    id: 'fase-4',
    shortNav: '4. Simón Dice',
    title: 'Fase 4: Caja Fuerte, Simón Dice y el Cohete',
    steps: [
      { id: 'p4_1', title: 'Colocar los fusibles azules en el Rayo de la Muerte', desc: 'Insértalos en el costado opuesto al interruptor.' },
      { id: 'p4_2', title: 'Cambiar el Rayo de la Muerte a PROTECT y activarlo', desc: 'Gira el interruptor a PROTECT y paga 1000 pts para activarlo.' },
      {
        id: 'p4_3',
        title: 'Introducir el código de 3 símbolos en la terminal',
        desc: 'En la computadora junto a la Torre del Reloj, ingresa los 3 símbolos que anotaste.',
        jump: { tab: 'tab-herramientas', el: 'tool-safe', label: 'Ver Código →' }
      },
      { id: 'p4_4', title: 'Recoger 2 fusibles Tesla y el disquete de la caja fuerte', desc: 'Baja a la sala del teletransportador; la caja fuerte ya estará abierta.' },
      { id: 'p4_5', title: 'Colocar los 2 fusibles Tesla en el Rayo de la Muerte', desc: 'Pon uno en cada bobina gigante del Rayo de la Muerte.' },
      { id: 'p4_6', title: 'Cambiar el interruptor del Rayo de la Muerte a DESTROY', badge: 'CRÍTICO', desc: '¡Si no está en DESTROY, completar Simón Dice no contará y perderás tiempo!' },
      {
        id: 'p4_7',
        title: 'Completar Simón Dice — Torre del Reloj',
        desc: 'Usa el Anotador de Simón Dice (Izq → Der) para registrar las 4 pantallas y repetir la secuencia.',
        jump: { tab: 'tab-herramientas', el: 'tool-simon', label: 'Simón Dice →' }
      },
      {
        id: 'p4_8',
        title: 'Completar Simón Dice — Zona del Cohete',
        desc: 'Tip: Si está por empezar una prueba del cohete, espera a que termine antes de iniciar la secuencia.',
        jump: { tab: 'tab-herramientas', el: 'tool-simon', label: 'Simón Dice →' }
      },
      { id: 'p4_9', title: 'Pulsar el botón verde en el Rayo de la Muerte', desc: 'Está en la parte trasera del panel. Esto derribará el cohete del cielo.' },
      { id: 'p4_10', title: 'Recoger la Vara Dorada', desc: 'Ve al patio donde cayó la cápsula y recoge la Vara Dorada.' }
    ]
  },
  {
    id: 'fase-5',
    shortNav: '5. Viaje #2',
    title: 'Fase 5: Viaje en el Tiempo #2 (Tabla de Piedra)',
    steps: [
      {
        id: 'p5_1',
        title: 'Pasar de ronda y disparar a 4 nuevos Wisps',
        desc: 'Pulsa "Reiniciar Wisps (para Viaje #2)" en Herramientas y repite el paso con tu Arco Mejorado.',
        jump: { tab: 'tab-herramientas', el: 'tool-wisps', label: 'Reiniciar Wisps →' }
      },
      { id: 'p5_2', title: 'Viajar al pasado por segunda vez', desc: 'Entra al teletransportador con luz morada.' },
      { id: 'p5_3', title: 'Interactuar con el libro rojo (Kronorium)', desc: 'Está sobre la caja a la derecha; esto abrirá la caja 935 frente al teletransportador.' },
      { id: 'p5_4', title: 'Recoger la Tabla de Piedra del Guardián', desc: 'Tómala dentro de la caja 935 abierta y espera a regresar al presente.' }
    ]
  },
  {
    id: 'fase-6',
    shortNav: '6. Guardián',
    title: 'Fase 6: Cargar al Guardián Fantasma',
    steps: [
      { id: 'p6_1', title: 'Insertar la Vara Dorada en la tumba del caballero', desc: 'En la cripta donde recogiste el arco base para invocar al Guardián.' },
      { id: 'p6_2', title: 'Colocar la Tabla de Piedra junto a Double Tap', badge: 'CRÍTICO', desc: 'Insértala en el hueco de la pared cerca de Double Tap; sin esto el Guardián no absorberá almas allí.' },
      { id: 'p6_3', title: 'Cargar Estación 1: Patio', desc: 'Quédate dentro del círculo y mata zombis/perros infinitos con el Arco del Relámpago.' },
      { id: 'p6_4', title: 'Cargar Estación 2: Sala de Mule Kick', desc: 'Sigue al Guardián y llena el círculo de almas.' },
      { id: 'p6_5', title: 'Cargar Estación 3: Zona de Double Tap', desc: 'Asegúrate de haber puesto la Tabla de Piedra y llena las almas.' },
      { id: 'p6_6', title: 'Cargar Estación 4: Sala de Electricidad / Iglesia', desc: 'Última estación de almas antes de ir a la Pirámide.' },
      { id: 'p6_7', title: 'Colocar el bote de almas (Vial) en la Pirámide', desc: 'Sigue al Guardián hasta la Pirámide y coloca el Vial en el hueco vacío del frente.' }
    ]
  },
  {
    id: 'fase-7',
    shortNav: '7. Boss Fight',
    title: 'Fase 7: Preparación Pre-Jefe y Boss Fight',
    jumpTab: { tab: 'tab-jefe', label: 'Abrir Arena del Jefe & Tips →' },
    steps: [
      { id: 'p7_1', title: 'Pre-Jefe: Munición llena y arma anti-Panzer', desc: 'Arco del Relámpago lleno + escopeta mejorada (KRM, Brecci 205, Haymaker 12) o XM-53/Ray Gun.' },
      { id: 'p7_2', title: 'Pre-Jefe: Escudo nuevo y Ragnarok DG-4 cargados', desc: 'Repara tu Escudo Cohete y asegúrate de tener los DG-4 al 100%.' },
      { id: 'p7_3', title: 'Pre-Jefe: Perks y Chicle equipados', desc: 'Quick Revive, Juggernog, Speed Cola, Stamin-Up/Double Tap + Peligro Cercano, Aftertaste o A Plena Vista.' },
      { id: 'p7_4', title: 'Entrar a la arena del Jefe', desc: 'Coloca los Ragnarok DG-4 sobre una de las placas azules alrededor de la Pirámide.' },
      { id: 'p7_5', title: 'Ciclo de Daño 1', desc: 'Corre en círculos; cuando el Guardián cargue electricidad en el centro, planta los DG-4 debajo de él y dispara al pecho amarillo. (Si fallas, ¡escóndete tras un pilar!).' },
      { id: 'p7_6', title: 'Oleada de Panzers 1', desc: 'Elimina a los Panzers con tu escopeta/arco cargado y recoge la Munición Máxima del centro.' },
      { id: 'p7_7', title: 'Ciclo de Daño 2', desc: 'Repite la trampa de DG-4 en el centro y ataca el pecho del Guardián.' },
      { id: 'p7_8', title: 'Oleada de Panzers 2', desc: 'Derrota a los Panzers y recoge la Munición Máxima.' },
      { id: 'p7_9', title: 'Ciclo de Daño 3 (Final)', desc: 'Sobrevive a esqueletos/perros, atrapa al Guardián una última vez con los DG-4 y remátalo disparando al pecho.' },
      { id: 'p7_10', title: 'Final: Recoger la Llave de Invocación y activar la terminal', badge: 'FINAL', desc: 'Al volver a la Pirámide, toma la Llave de Invocación flotando dentro, corre a la terminal de la Torre del Reloj e interactúa para la cinemática y el logro.' }
    ]
  }
]

// Puntos visuales del Arco del Relámpago (Pestaña 2)
export const STORM_BOW_BONFIRES = [
  {
    num: 1,
    spot: 'Torre del Reloj (Balcón)',
    urn: 'Urna dentro de la Torre del Reloj (planta baja)',
    aim: 'Apunta hacia las montañas nevadas al norte/este desde la pasarela exterior de la Torre.'
  },
  {
    num: 2,
    spot: 'Sobre Double Tap / Rayo de la Muerte',
    urn: 'Urna en la habitación encima de Double Tap',
    aim: 'Apunta desde las escaleras junto al Rayo de la Muerte mirando hacia el valle inferior.'
  },
  {
    num: 3,
    spot: 'Zona del Cohete (Búnker)',
    urn: 'Urna en esquina junto al Teletransportador',
    aim: 'Sal del búnker, mira arriba a la derecha sobre el pico rocoso frente a la plataforma del cohete.'
  }
]

// Configuración estructurada de Loadout, GobbleGums y Perks para Der Eisendrache
/** @type {import('@/types/hub').MapLoadoutConfig} */
export const DE_LOADOUT = {
  title: 'Loadout Táctico y GobbleGums — Der Eisendrache',
  subtitle: 'Equipamiento óptimo para Castillo Griffin y la arena del Guardián Corrupto (Solo y Dúo).',
  classicGums: [
    {
      name: 'Peligro Cercano (Danger Closest)',
      mode: 'Solo / Dúo',
      desc: 'El mejor chicle gratuito para la Boss Fight: anula al 100% el daño explosivo y aturdimiento de las cargas del Panzer Soldat.'
    },
    {
      name: 'A Plena Vista (In Plain Sight)',
      mode: 'Solo / Dúo',
      desc: '2 cargas de 10s de invisibilidad; ideal para completar Simón Dice sin presión o revivir a tu compañero en la arena.'
    },
    {
      name: 'Antítesis Alquímica (Alchemical Antithesis)',
      mode: 'Solo / Dúo',
      desc: 'Convierte puntos en flechas del Arco del Relámpago durante 60s (2 activaciones) para cargar las 4 estaciones del Guardián.'
    },
    {
      name: 'Siempre en Movimiento (Anywhere But Here!)',
      mode: 'Solo',
      desc: 'Botón de escape instantáneo si quedas encerrado en Undercroft o en el búnker del Cohete.'
    }
  ],
  megaGums: [
    {
      name: 'Cerca de la Muerte (Near Death Experience)',
      mode: 'Solo / Dúo',
      desc: 'Inmortalidad práctica durante 3 rondas en la Boss Fight (en Solo basta llevar Quick Revive; en Dúo basta mantenerse cerca).'
    },
    {
      name: 'Adicto a las Ventajas (Perkaholic) / Soda Fountain',
      mode: 'Solo / Dúo',
      desc: 'Ahorra más de 10.000 puntos de setup y libera rondas tempranas para forjar los arcos antes de Ronda 10.'
    },
    {
      name: 'Giro de Compras (Shopping Free)',
      mode: 'Dúo',
      desc: 'Permite abrir hasta Electricidad/Undercroft y alimentar los 3 dragones entre Ronda 1 y Ronda 3.'
    },
    {
      name: 'Ojos Inactivos (Idle Eyes) / Después del Sabor (Aftertaste)',
      mode: 'Solo / Dúo',
      desc: 'Idle Eyes congela toda la arena para asegurar ciclos de daño limpios al pecho del Guardián; Aftertaste conserva Perks tras caer.'
    }
  ],
  priorityPerks: [
    {
      name: 'Juggernog',
      badge: 'Pasillo Spawn → Torre',
      desc: 'Prioridad absoluta tras encender la electricidad para resistir golpes de perros, esqueletos y el Panzer de Ronda 12.'
    },
    {
      name: 'Quick Revive',
      mode: 'Solo / Dúo',
      desc: 'Auto-reanimación indispensable en Solo (y requisito de Near Death Experience); reanimación ultrarrápida en Dúo.'
    },
    {
      name: 'Double Tap II / Speed Cola',
      badge: 'Muralla / Iglesia',
      desc: 'Double Tap II duplica el DPS de tu escopeta anti-Panzer (KRM-262 / Brecci); Speed Cola acelera recarga y tensado.'
    },
    {
      name: 'Stamin-Up',
      badge: 'Sala Electricidad',
      desc: 'Velocidad clave para recorrer la ruta de los 8 Wisps a tiempo y esquivar los rayos del Guardián en la arena.'
    }
  ],
  tacticalTips: [
    {
      name: 'Entrar a la Boss Fight antes de Ronda 20',
      mode: 'Solo / Dúo',
      desc: 'Mantén las rondas bajas alimentando dragones uno a uno; la vida de los Panzers escala drásticamente a partir de Ronda 20+.'
    },
    {
      name: 'Combo anti-Panzer (Arco Eléctrico + KRM-262 PaP)',
      mode: 'Solo / Dúo',
      desc: 'Dispara una flecha cargada del Relámpago a sus pies para levantarlo y vacía la escopeta mejorada en el núcleo amarillo del pecho.'
    },
    {
      name: 'Regla de los 4 Pilares en la Arena',
      mode: 'Solo / Dúo',
      desc: 'Si el Guardián carga electricidad en el centro y tus Ragnarok DG-4 no están listos, cúbrete de inmediato tras un pilar de piedra.'
    },
    {
      name: 'Partida Ranked en Solitario (1 Arco)',
      mode: 'Solo',
      desc: 'En Solo o partida Clasificada (Ranked) solo necesitas forjar 1 arco mejorado; si juegas Unranked la cripta exigirá los 4 arcos.'
    }
  ]
}

// Alias compatible con Pestaña 4 (DeBossTipsTab.vue)
export const DE_TIPS_GUIDE = {
  classicGums: DE_LOADOUT.classicGums,
  megaGums: DE_LOADOUT.megaGums,
  soloTips: DE_LOADOUT.tacticalTips
}

// Guías Colapsables Completas para la Pestaña 5: Mapa & Guías de Der Eisendrache
export const DE_SURVIVAL_GUIDES = [
  {
    id: 'dg_dragons',
    anchor: 'guide-de-dragons',
    title: '🐉 Orden Óptimo de los 3 Dragones (Rondas 2–5)',
    body: 'Para obtener la Ira de los Antiguos en ronda 4–5 sin desperdiciar bajas: (1) Abre primero por Look-Out hacia Guard Tower y alimenta al Dragón #1 en las escaleras inferiores; (2) sube por el Patio hacia la Iglesia, enciende la Electricidad y alimenta al Dragón #2 frente a Speed Cola; (3) baja de inmediato al Undercroft y alimenta al Dragón #3 sobre la Pirámide. Regla clave: mata a los ~8 zombies DE UNO EN UNO esperando a que el dragón termine la animación de masticar antes de matar al siguiente. Al terminar el tercero, recoge el arco base en la cripta y activa de paso las 4 placas de Baja Gravedad.'
  },
  {
    id: 'dg_panzer',
    anchor: 'guide-de-panzer',
    title: '🛡️ Cómo Eliminar al Panzer Soldat (Ronda 12+) Sin Morir',
    body: 'El primer Panzer llega en Ronda 12 (y otro aparece siempre al regresar del Viaje al Pasado #1). La combinación más segura y barata es comprar la KRM-262 de la pared y mejorarla (Pack-a-Punch): dispara una flecha cargada del Arco del Relámpago al suelo (o activa la trampa del Rayo de la Muerte por 1000 pts) para dejarlo flotando inmóvil, acércate y vacía la escopeta directamente en el núcleo amarillo de su pecho. Lleva siempre el Escudo Cohete en la espalda y aléjate en diagonal para esquivar sus cargas eléctricas.'
  },
  {
    id: 'dg_gums',
    anchor: 'guide-de-gums',
    title: '🍬 Mejores GobbleGums para Solo y Dúo',
    body: 'Clásicos (Gratis): Peligro Cercano (Danger Closest) bloquea al 100% el daño explosivo de las granadas aturdidoras de los Panzers en la Boss Fight; A Plena Vista (In Plain Sight) te da 10s de calma absoluta para Simón Dice o revivir en Dúo; Antítesis Alquímica (Alchemical Antithesis) recarga el Arco al instante. Megas (Opcionales): Cerca de la Muerte (Near Death Experience) garantiza victoria en la arena durante 3 rondas (en Solo basta tener Quick Revive; en Dúo basta estar cerca del compañero), Compras Gratis (Shopping Free) para abrir todo en Ronda 1 y Ojos Inactivos (Idle Eyes) para ciclos de daño limpios al Jefe.'
  },
  {
    id: 'dg_wisps_simon',
    anchor: 'guide-de-wisps-simon',
    title: '⚡ Tips para No Fallar los Wisps ni Simón Dice',
    body: 'Wisps: Nunca dispares balas normales, explosivos ni dejes que estallen granadas de Widow\'s Wine cerca de las 8 ubicaciones posibles, o sonará la bocina de fallo y tendrás que pasar de ronda. Recorre siempre la misma ruta rápida: Spawn → Iglesia (Electricidad, Radio y Reloj) → Pasillo Torre → Globo Samantha → Sobre Double Tap → Llanta Double Tap. Simón Dice: Antes de tocar cualquier terminal, verifica que el interruptor del Rayo de la Muerte diga DESTROY (si quedó en PROTECT no avanzará). En la Zona del Cohete, si escuchas la cuenta regresiva de prueba de motor, espera dentro del búnker primero y haz la secuencia justo después.'
  },
  {
    id: 'dg_boss',
    anchor: 'guide-de-boss',
    title: '💀 Guía Fase por Fase contra el Jefe Final (Guardián Corrupto)',
    body: 'Todos los jugadores deben pisar una placa azul con los Ragnarok DG-4 a la vez para entrar. Fase 1: Corre por el borde exterior; cuando el Guardián vaya al centro y brille con energía naranja/blanca, planta los DG-4 justo debajo de él y dispara flechas rápidas/cargadas o XM-53 a su pecho luminoso. Fase 2: Oleada de Panzers y perros; usa el Arco Eléctrico + escopeta y NO mates al último Panzer hasta que tus DG-4 estén 100% recargados con las almas de los perros (recoge el Max Ammo al final). Fase 3: Repite la trampa de DG-4; si el Guardián carga rayos en toda la sala y no tienes DG-4, ¡escóndete tras uno de los 4 pilares de piedra! Fase 4: Segunda oleada de Panzers + recarga completa de DG-4. Fase 5: Tercer y último ciclo de daño al pecho del Guardián; al volver a la Pirámide recoge la Llave de Invocación y colócala en la computadora junto a la Torre del Reloj.'
  }
]
