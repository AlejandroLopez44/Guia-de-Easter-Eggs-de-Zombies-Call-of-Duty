/**
 * @file Contratos tipados centrales (JSDoc) de Aether Tactical Hub.
 * Cero costo en runtime; provee autocompletado y verificación estructural en el IDE.
 */

/**
 * @typedef {Object} MapTabConfig
 * @property {string} id - Identificador único de la pestaña (ej. 'tab-ruta').
 * @property {string} label - Nombre visible completo de la pestaña.
 * @property {string} shortLabel - Etiqueta corta para espacios reducidos.
 * @property {import('vue').Component} icon - Componente de icono Vue tree-shakeable (markRaw).
 */

/**
 * @typedef {Object} MapDescriptor
 * @property {string} id - Slug único del mapa en ruta (/map/:id) y sufijo en localStorage.
 * @property {string} name - Nombre oficial del mapa.
 * @property {string} subtitle - Ubicación y año dentro del lore.
 * @property {string} easterEggName - Nombre oficial de la misión principal (Main Quest).
 * @property {string} dlc - Paquete DLC o colección a la que pertenece.
 * @property {string} dossierCode - Código táctico estilo expediente Grupo 935 / BO3.
 * @property {string} difficultySolo - Nivel de dificultad estimado en solitario.
 * @property {string} difficultyDuo - Nivel de dificultad estimado en dúo/escuadra.
 * @property {string} recommendedPlayers - Configuración recomendada de jugadores.
 * @property {string} supportedPlayers - Rango de jugadores soportado por el mapa.
 * @property {number} defaultPlayers - Cantidad inicial de jugadores en el tracker (1..4).
 * @property {string} theme - Identificador de tema para [data-theme] en App.vue.
 * @property {string} accentPreview - Color hexadecimal principal de previsualización.
 * @property {string} secondaryPreview - Color hexadecimal secundario de previsualización.
 * @property {'available'|'coming-soon'} status - Estado operativo del módulo en el Hub.
 * @property {string} summary - Descripción corta para la tarjeta del Dashboard.
 * @property {string[]} highlights - Píldoras de herramientas destacadas del mapa.
 * @property {MapTabConfig[]} tabs - Configuración ligera de pestañas fijas en cabecera.
 * @property {number} totalSteps - Total de objetivos principales contabilizados en globalKeys.
 * @property {Record<string, string[]>} trackedKeys - Diccionario de claves de progreso por pestaña.
 * @property {string[]} globalKeys - Lista plana de claves que determinan el % global del mapa.
 * @property {Record<string, string>} defaultAssignments - Asignaciones iniciales de tareas ('p1'..'p4'|'all').
 * @property {Record<string, any>} defaultExtra - Estado reactivo adicional específico del mapa.
 */

/**
 * @typedef {Object} MapCameraBox
 * @property {number} x - Coordenada X inicial del viewBox.
 * @property {number} y - Coordenada Y inicial del viewBox.
 * @property {number} w - Ancho del viewBox en unidades del lienzo.
 * @property {number} h - Alto del viewBox en unidades del lienzo.
 */

/**
 * @typedef {Object} MapLevel
 * @property {string} id - Identificador único del nivel o subzona.
 * @property {string} label - Nombre visible en el selector de niveles.
 * @property {string} geometryLayer - Clave de la capa geométrica en `config.geometry`.
 * @property {string|null} [filterZone] - Subzona opcional para filtrar pines dentro de una misma capa.
 * @property {MapCameraBox} camera - Encuadre base del viewBox para este nivel.
 */

/**
 * @typedef {Object} MapCategoryGroup
 * @property {string} id - Identificador del subgrupo (ej. 'p1', 'ice').
 * @property {string} label - Etiqueta descriptiva del subgrupo.
 * @property {string} color - Color hexadecimal distintivo del subgrupo.
 */

/**
 * @typedef {Object} MapCategory
 * @property {string} id - Identificador de la categoría de filtro (ej. 'shield', 'wisps').
 * @property {string} label - Etiqueta del botón de filtro.
 * @property {string} color - Color indicador del filtro.
 * @property {MapCategoryGroup[]} groups - Subgrupos opcionales (ej. agrupación por número de pieza).
 */

/**
 * @typedef {Object} MapShotTarget
 * @property {number} x - Coordenada X porcentual (0–100) del objetivo exterior.
 * @property {number} y - Coordenada Y porcentual (0–100) del objetivo exterior.
 * @property {string} label - Etiqueta corta sobre el objetivo exterior.
 * @property {string} [color] - Color hexadecimal opcional del vector punteado.
 */

/**
 * @typedef {Object} MapMarker
 * @property {string} id - Identificador único del pin.
 * @property {string} geometryLayer - Capa geométrica donde reside el pin.
 * @property {string} [zoneId] - Subzona opcional (ej. 'castle', 'undercroft', 'rocket').
 * @property {string} category - Categoría principal a la que pertenece.
 * @property {string} group - Subgrupo dentro de la categoría.
 * @property {string} [groupLabel] - Etiqueta extendida mostrada en la ficha lateral.
 * @property {string} short - Código corto de 1 a 3 caracteres dentro del pin circular.
 * @property {number} x - Posición horizontal porcentual (0–100) respecto a `canvasWidth`.
 * @property {number} y - Posición vertical porcentual (0–100) respecto a `canvasHeight`.
 * @property {string} color - Color hexadecimal funcional del pin.
 * @property {string} zone - Nombre corto de la sala o sector.
 * @property {string} title - Título descriptivo del marcador.
 * @property {string} desc - Instrucción táctica exacta de ubicación o uso.
 * @property {string} [checkKey] - Clave opcional sincronizada con el tracker del mapa.
 * @property {MapShotTarget} [shotTarget] - Objetivo remoto opcional unido por línea de tiro punteada.
 */

/**
 * @typedef {Object} MapGeometryLayer
 * @property {Array<Record<string, any>>} [sectorFrames] - Marcos divisorios de subsectores.
 * @property {Array<Record<string, any>>} [grounds] - Polígonos/paths de patios abiertos o circuitos de barro.
 * @property {Array<Record<string, any>>} [ledges] - Plataformas elevadas o balcones de salto.
 * @property {Array<Record<string, any>>} [structures] - Polígonos arquitectónicos (salas techadas y muros).
 * @property {Array<Record<string, any>>} [stairs] - Líneas de escaleras o compuertas.
 * @property {Array<Record<string, any>>} [footprints] - Huellas o placas con `highlightOnCategory` opcional.
 * @property {Array<Record<string, any>>} [labels] - Etiquetas topográficas de salas.
 * @property {Record<string, Array<Record<string, any>>>} [categoryVectors] - Vectores dinámicos por categoría.
 */

/**
 * @typedef {Object} TacticalMapConfig
 * @property {string} mapId - Slug del mapa propietario.
 * @property {string} title - Título del plano arquitectónico.
 * @property {string} subtitle - Subtítulo explicativo de orientación/sectores.
 * @property {number} canvasWidth - Ancho lógico del SVG base (ej. 1000).
 * @property {number} canvasHeight - Alto lógico del SVG base (ej. 580 o 600).
 * @property {string} [backgroundImage] - Ruta opcional a imagen base (ej. 'maps/origins.webp').
 * @property {MapLevel[]} levels - Lista de niveles o encuadres disponibles.
 * @property {MapCategory[]} categories - Botones de capas interactivas.
 * @property {Record<string, MapGeometryLayer>} geometry - Diccionario de capas geométricas SVG.
 * @property {MapMarker[]} markers - Lista de pines en coordenadas porcentuales (0–100).
 */

/**
 * @typedef {Object} SquadPlayer
 * @property {'p1'|'p2'|'p3'|'p4'} id - Identificador de ranura de jugador.
 * @property {string} name - Nombre personalizado del jugador (máx. 16 caracteres).
 * @property {string} [hex] - Color hexadecimal asignado a la ranura.
 */

/**
 * @typedef {Object} MapProgressState
 * @property {number} playerCount - Cantidad de jugadores activos en la partida (1..4).
 * @property {SquadPlayer[]} players - Arreglo de los 4 perfiles de jugador.
 * @property {Record<string, boolean>} checks - Mapa booleano de objetivos completados.
 * @property {Record<string, string>} assignments - Asignación de tareas por clave ('p1'..'p4'|'all').
 * @property {Record<string, any>} extra - Estado reactivo específico de puzzles y herramientas del mapa.
 * @property {number|null} updatedAt - Timestamp epoch ms de última modificación.
 * @property {number} savePulse - Señal reactiva de último guardado.
 */

/**
 * @typedef {Object} SyncPayload
 * @property {1} v - Versión del esquema de sincronización.
 * @property {string} m - Identificador `mapId` al que pertenece el progreso.
 * @property {number} pc - Número de jugadores activos (`1..4`).
 * @property {string[]} pl - Lista de nombres de jugadores.
 * @property {string[]} c - Arreglo compacto de claves marcadas como completadas.
 * @property {Record<string, string>} a - Mapa de asignaciones de jugador.
 * @property {Record<string, any>} x - Objeto `extra` con estado de herramientas y puzzles.
 */

/**
 * @typedef {Object} SyncPreviewResult
 * @property {boolean} valid - Indica si el código superó todas las validaciones defensivas.
 * @property {string} [error] - Mensaje de error en español cuando `valid` es `false`.
 * @property {string} [mapId] - Identificador del mapa validado.
 * @property {number} checkedCount - Cantidad de pasos globales marcados en el código entrante.
 * @property {number} totalSteps - Total de pasos globales registrados en el mapa.
 * @property {number} pct - Porcentaje global completado (`0..100`).
 * @property {number} playerCount - Cantidad de jugadores activos (`1..4`).
 * @property {string[]} players - Nombres sanitizados de la escuadra activa.
 * @property {string} rawCode - Cadena original inspeccionada.
 */

/**
 * @typedef {Object} LoadoutEntry
 * @property {string} name - Nombre del GobbleGum, Perk o consejo táctico.
 * @property {string} desc - Explicación práctica y concisa para lectura rápida en ronda.
 * @property {'Solo'|'Dúo'|'Solo / Dúo'|'Escuadra'} [mode] - Etiqueta opcional de modalidad recomendada.
 * @property {string} [badge] - Etiqueta corta opcional (ej. 'Slot 1', 'Ronda 8').
 */

/**
 * @typedef {Object} MapLoadoutConfig
 * @property {string} [title] - Título opcional del modal de equipamiento táctico.
 * @property {string} [subtitle] - Subtítulo opcional contextualizado al mapa.
 * @property {LoadoutEntry[]} classicGums - Selección de GobbleGums Clásicos recomendados.
 * @property {LoadoutEntry[]} megaGums - Selección de GobbleGums Mega opcionales de alto impacto.
 * @property {LoadoutEntry[]} priorityPerks - Orden sugerido de ventajas (Perks) prioritarias.
 * @property {LoadoutEntry[]} tacticalTips - Consejos clave de supervivencia con etiquetas Solo/Dúo.
 */

export {}
