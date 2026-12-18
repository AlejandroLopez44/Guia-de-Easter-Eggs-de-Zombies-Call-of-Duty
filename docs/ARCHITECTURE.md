# Aether Tactical Hub — Documento Maestro de Arquitectura (Vista 360°)

> **Estado del documento:** Fuente de verdad viva (*Living Architecture Document*)  
> **Versión actual documentada:** `v1.1.0` (Fase 1 del Roadmap — Refactorización de Visor 2D, Saneamiento y Tokens CSS)  
> **Última actualización:** `2026-12-18`  
> **Repositorio:** `AlejandroLopez44/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty`  
> **Producción:** `https://alejandrolopez44.github.io/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/`

> [!IMPORTANT]
> **Protocolo de Mantenimiento Continuo:** Este archivo registra la radiografía técnica real del proyecto. Cada vez que se agregue un mapa, se refactorice un componente, cambie el esquema de `localStorage`, se limpie código legacy o se modifique el pipeline de despliegue, **se debe actualizar la sección correspondiente de este documento y registrar el cambio en la Sección 9 (Historial de Cambios Arquitectónicos)**.

---

## 1. Identidad del proyecto, stack y despliegue

**Aether Tactical Hub** es una SPA (*Single-Page Application*) *client-side* sin backend, diseñada como terminal táctica de segundo monitor en PC (y *responsive* para móvil/tablet) para rastrear pasos, coordinar escuadras de 1 a 4 jugadores y resolver puzzles de Easter Eggs de *Call of Duty: Black Ops 3 Zombies* en tiempo real.

### Dependencias y scripts ([`package.json`](../package.json))
- **Runtime (`dependencies`):**
  - `vue`: `^3.5.13` (Composition API con `<script setup>`).
  - `vue-router`: `^4.5.0`.
  - `lucide-vue-next`: `^0.468.0` (iconografía de interfaz).
- **Build & Estilos (`devDependencies`):**
  - `vite`: `^6.0.5` + `@vitejs/plugin-vue`: `^5.2.1`.
  - `tailwindcss`: `^3.4.17` + `postcss`: `^8.4.49` + `autoprefixer`: `^10.4.20`.
- **Scripts:**
  - `npm run dev` → `vite`
  - `npm run build` → `vite build`
  - `npm run preview` → `vite preview`

### Configuración de Build, Estilos, Router y CI/CD
- **Vite ([`vite.config.js`](../vite.config.js)):**
  - Define alias `@` apuntando a `./src`.
  - Usa función de configuración `defineConfig(({ mode }) => ...)` para evaluar:
    `base: process.env.NODE_ENV === 'production' || mode === 'production' ? '/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/' : '/'`.
  - *Particularidad técnica:* evaluar `mode === 'production'` garantiza que `npm run build` inyecte el subdirectorio de GitHub Pages incluso en entornos locales Windows/PowerShell donde `NODE_ENV` no esté exportado previamente, mientras que `npm run dev` sirve en `/`. En [`index.html`](../index.html) el favicon usa `%BASE_URL%favicon.svg`.
- **Tailwind y CSS ([`tailwind.config.js`](../tailwind.config.js), [`postcss.config.js`](../postcss.config.js), [`src/assets/main.css`](../src/assets/main.css)):**
  - `darkMode: 'class'` activado permanentemente en `<html lang="es" class="dark">`.
  - Extiende `fontFamily` (`display`: *Chakra Petch* / *Cinzel*, `kronorium`: *Cinzel*, `sans`: *Inter*, `mono`: *JetBrains Mono*, cargadas desde Google Fonts) y colores semánticos basados en variables RGB (`bo3`, `bo3.hover`, `bo3.light`, `accent`, `accentSec`, `mapSub`) junto con superficies (`obsidian`, `bunker`, `bunkerHover`).
- **Vue Router ([`src/router/index.js`](../src/router/index.js)):**
  - Usa **`createWebHashHistory()`** (`#/`, `#/map/:id`) para evitar errores `404` al recargar rutas directamente en GitHub Pages. Incluye ruta comodín `/:pathMatch(.*)*` con redirección a `/` y `scrollBehavior` suave al tope.
- **GitHub Actions ([`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)):**
  - Se dispara en `push` a `main` y `workflow_dispatch`.
  - Permisos mínimos (`contents: read`, `pages: write`, `id-token: write`) y control de concurrencia (`group: 'pages'`).
  - Pipeline en 2 jobs sobre `ubuntu-latest` y Node 20 (`actions/checkout@v4` → `actions/setup-node@v4` con caché npm → `actions/configure-pages@v5` → `npm ci` → `NODE_ENV=production npm run build` → `actions/upload-pages-artifact@v3` sobre `./dist` → `actions/deploy-pages@v4`). Requiere que en GitHub Settings → Pages la fuente sea **GitHub Actions**.

---

## 2. Qué se ha hecho hasta ahora (Historial y estado funcional)

### Historial de Git y evolución reciente
- **`e621bfe` (`v1.0.0` — Línea base en producción):** Scaffolding Vue 3 + Vite + Tailwind + Hash Router, store `useMapProgress`, migración 100% de *Origins* y *Der Eisendrache*, re-tematización Naranja BO3, visor topográfico 2D y pipeline de GitHub Pages.
- **`v1.1.0` (Fase 1 del Roadmap):** Descomposición modular de `TacticalMapViewer.vue` en 3 subcomponentes + `useSvgPanZoom.js` (Pointer Events unificados, matemática 1:1 de paneo, zoom con rueda al cursor, pinch-to-zoom táctil y umbral anti-click de 5 px), desacoplamiento declarativo de geometría (`highlightOnCategory`), eliminación definitiva de `reference/` y constantes huérfanas en `originsData.js`, y armonización completa de tokens semánticos CSS/Tailwind.

### Estado funcional por mapa y módulo

| Módulo / Mapa | Estado | Alcance implementado |
| :--- | :--- | :--- |
| **Hub Principal (`/`)** | **100% Activo** | Hero con métricas globales, tarjeta de reanudación rápida de última partida, filtros por disponibilidad y grid de 6 mapas. |
| **Gestión Escuadra & Sync** | **100% Activo** | Selector 1–4 jugadores, nombres editables, rotación de asignaciones, guardado auto en `localStorage`, reset aislado por mapa y Export/Import en código Base64 (`ATH1:...`) o JSON. |
| **Origins (`/map/origins`)** | **100% Activo** | 5 pestañas, 58 checks globales + 15 checks de ruta + sub-checks de puzzles, 4 solucionadores gráficos/Web Audio, 8 pasos EE, plano 2D de 2 niveles (68 pines, 6 capas) y 4 guías. |
| **Der Eisendrache (`/map/der-eisendrache`)** | **100% Activo** | 5 pestañas, 54 pasos en 7 fases con filtro *Solo pendientes*, guía dedicada del Arco Eléctrico, 3 herramientas rápidas (Caja Fuerte, Simón Dice, 8 Wisps), plano 2D de 4 vistas (47 pines, 7 capas) y 5 guías + modal de chicles. |
| **Zetsubou No Shima** | **Placeholder (`coming-soon`)** | Metadatos en registro (DLC 2, dificultad, highlights) + tarjeta bloqueada en Hub + vista fallback de expediente clasificado si se navega a `/map/zetsubou-no-shima`. |
| **Gorod Krovi** | **Placeholder (`coming-soon`)** | Igual que arriba (DLC 3). |
| **Revelations** | **Placeholder (`coming-soon`)** | Igual que arriba (DLC 4). |
| **Moon** | **Placeholder (`coming-soon`)** | Igual que arriba (Zombies Chronicles). |

---

## 3. Organización de archivos y tamaño

Árbol completo del repositorio en `v1.1.0` (excluyendo `node_modules`, `dist` y `.git`) con conteo físico exacto de líneas:

```text
Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/
├── .github/
│   └── workflows/
│       └── deploy.yml                         (57 líneas — Pipeline CI/CD a GitHub Pages)
├── docs/
│   └── ARCHITECTURE.md                        (Documento maestro de arquitectura y evolución 360°)
├── public/
│   └── favicon.svg                            (7 líneas — Icono SVG naranja BO3)
├── src/
│   ├── assets/
│   │   └── main.css                           (147 líneas — Tokens RGB BO3, sub-acentos por mapa y utilidades HUD)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── ResetMapModal.vue              (71 líneas — Modal confirmación de reinicio por mapa)
│   │   │   ├── StickyMapHeader.vue            (289 líneas — Barra superior fija: progreso, 1-4J, sync y tabs)
│   │   │   └── SyncProgressModal.vue          (170 líneas — Modal exportar/importar código ATH1 Base64/JSON)
│   │   ├── maps/
│   │   │   ├── derEisendrache/
│   │   │   │   ├── DeBossTipsTab.vue          (160 líneas — Tab 4 DE: checklist Fase 7 + reglas Boss + chicles)
│   │   │   │   ├── DeMapGuidesTab.vue         (91 líneas — Tab 5 DE: TacticalMapViewer sync Wisps + 5 guías)
│   │   │   │   ├── DeQuickToolsTab.vue        (41 líneas — Tab 3 DE: contenedor Caja Fuerte, Simón y Wisps)
│   │   │   │   ├── DerEisendracheMapView.vue  (138 líneas — Orquestador DE: tabs, deep-links y modal chicles)
│   │   │   │   ├── DeRouteStepsTab.vue        (292 líneas — Tab 1 DE: acordeón 7 fases, filtros y saltos)
│   │   │   │   ├── DeSafeCodeTool.vue         (94 líneas — Herramienta código de 3 símbolos Caja Fuerte)
│   │   │   │   ├── DeSimonSaysTool.vue        (99 líneas — Anotador interactivo 4 pantallas Simón Dice)
│   │   │   │   ├── DeStormBowTab.vue          (153 líneas — Tab 2 DE: forja Arco Eléctrico, hogueras y urnas)
│   │   │   │   ├── DeSymbolIcon.vue           (39 líneas — Renderizador SVG de 4 símbolos DE)
│   │   │   │   └── DeWispsTracker.vue         (95 líneas — Checklist 8 ubicaciones Wisps + contador 0/4)
│   │   │   ├── origins/
│   │   │   │   ├── OriginsEasterEggTab.vue    (215 líneas — Tab 4 Origins: 8 pasos Little Lost Girl + Rain Fire)
│   │   │   │   ├── OriginsFireSolver.vue      (155 líneas — Solucionador Fuego: 4 calderos + plano SVG Iglesia)
│   │   │   │   ├── OriginsIceSolver.vue       (135 líneas — Solucionador Hielo: Base 3→4 + contador + 3 tumbas)
│   │   │   │   ├── OriginsLightningSolver.vue (235 líneas — Solucionador Rayo: Piano Web Audio + 7 brújulas)
│   │   │   │   ├── OriginsMapGuidesTab.vue    (57 líneas — Tab 5 Origins: plano 2D + 4 guías colapsables)
│   │   │   │   ├── OriginsMapView.vue         (68 líneas — Orquestador Origins: 5 pestañas y deep-links)
│   │   │   │   ├── OriginsRouteTab.vue        (165 líneas — Tab 1 Origins: ruta 5 fases en paralelo J1/J2)
│   │   │   │   ├── OriginsSetupTab.vue        (297 líneas — Tab 2 Origins: Gens 1-6, armables, cajas, G-Strikes)
│   │   │   │   ├── OriginsStavesTab.vue       (127 líneas — Tab 3 Origins: selector 4 bastones + anillos excav.)
│   │   │   │   ├── OriginsTacticalMap.vue     (20 líneas — Wrapper de TacticalMapViewer para Origins)
│   │   │   │   └── OriginsWindSolver.vue      (116 líneas — Solucionador Viento: SVG 4 anillos + 3 bolas humo)
│   │   │   └── shared/
│   │   │       ├── mapViewer/
│   │   │       │   ├── MapFilterBar.vue       (161 líneas — Niveles, filtros de capa, Mostrar Todo y subgrupos)
│   │   │       │   ├── MapMarkerPanel.vue     (119 líneas — Ficha del pin activo, check sync e índice de puntos)
│   │   │       │   └── MapSvgStage.vue        (520 líneas — ⚠️ >400L: Lienzo CAD SVG de 10 capas + controles zoom)
│   │   │       └── TacticalMapViewer.vue      (188 líneas — Orquestador liviano del visor 2D)
│   │   └── ui/
│   │       ├── DotSymbolSvg.vue               (66 líneas — SVG dinámico puntos/círculos ternarios y cuaternarios)
│   │       └── PlayerAssignBadge.vue          (49 líneas — Botón para rotar asignación entre jugadores activos)
│   ├── composables/
│   │   ├── useMapProgress.js                  (445 líneas — ⚠️ >400L: Store reactivo, localStorage, 1-4J y sync)
│   │   └── useSvgPanZoom.js                   (295 líneas — Pointer Events 1:1, wheel zoom al cursor y pinch táctil)
│   ├── data/
│   │   ├── maps/
│   │   │   ├── derEisendrache/
│   │   │   │   ├── deData.js                  (366 líneas — Fases, 54 pasos, símbolos, wisps y guías de DE)
│   │   │   │   └── deMapConfig.js             (430 líneas — ⚠️ >400L: Geometría SVG 3 sectores y 47 pines DE)
│   │   │   └── origins/
│   │   │       ├── originsData.js             (423 líneas — ⚠️ >400L: Fases, piezas, tablas puzzles y guías Origins)
│   │   │       └── originsMapConfig.js        (454 líneas — ⚠️ >400L: Geometría SVG 2 niveles y 68 pines Origins)
│   │   └── mapsRegistry.js                    (166 líneas — Catálogo central de 6 mapas del Hub)
│   ├── router/
│   │   └── index.js                           (30 líneas — Configuración Vue Router Hash mode)
│   ├── views/
│   │   ├── HomeView.vue                       (322 líneas — Dashboard principal del Hub)
│   │   └── MapDetailView.vue                  (68 líneas — Cargador dinámico /map/:id y fallback clasificado)
│   ├── App.vue                                (22 líneas — Shell raíz e inyección de data-theme)
│   └── main.js                                (9 líneas — Punto de montaje de la app)
├── .gitignore                                 (8 líneas)
├── index.html                                 (17 líneas — Entrada HTML y carga de Google Fonts)
├── package.json                               (25 líneas)
├── package-lock.json                          (2472 líneas)
├── postcss.config.js                          (7 líneas)
├── README.md                                  (66 líneas — Documentación local, Pages y extensión de mapas)
├── tailwind.config.js                         (33 líneas)
└── vite.config.js                             (16 líneas)
```

**Resumen de archivos >400 líneas:**
- Tras descomponer `TacticalMapViewer.vue` (reducido de 880 a **188 líneas**), el único template declarativo >400L es [`MapSvgStage.vue`](../src/components/maps/shared/mapViewer/MapSvgStage.vue) (**520 líneas**, dedicado exclusivamente al marcado puro de las 10 capas SVG y `<defs>`). Los otros cuatro archivos >400L son catálogos de datos o estado: [`originsMapConfig.js`](../src/data/maps/origins/originsMapConfig.js) (454L), [`useMapProgress.js`](../src/composables/useMapProgress.js) (445L), [`deMapConfig.js`](../src/data/maps/derEisendrache/deMapConfig.js) (430L) y [`originsData.js`](../src/data/maps/origins/originsData.js) (423L, reducido en 50 líneas al depurar constantes legacy).

---

## 4. Referencias utilizadas y activos estáticos (`public/`)

- **Carpeta `reference/`:** **Eliminada en `v1.1.0`**. Los dos prototipos HTML originales (`origins_centro_t_ctico_d_o_bo3_zombies.html` y `der_eisendrache_tracker_easter_egg_solo.html`, ~148 KB) fueron retirados tras completar y validar el 100% de su migración a componentes modulares y archivos de datos. Ningún módulo del proyecto referencia `reference/`.
- **En `public/`:**
  1. [`public/favicon.svg`](../public/favicon.svg) (0.5 KB, emblema vectorial con rayo en `#ff6a00` / `#ffb347`). No existen imágenes rasterizadas en `public/`.
- **Origen de los planos 2D:** Los planos topográficos de ambos mapas están implementados como **vectores SVG puros** en `originsMapConfig.js` y `deMapConfig.js` (trazados a partir de planos arquitectónicos de referencia), manteniendo en `MapSvgStage.vue` el nodo `<image v-if="resolvedBgImage">` listo para superponer capturas cenitales WebP/SVG en futuros mapas.

---

## 5. Arquitectura de datos, estado y escalabilidad

### Esquema del Registro Central ([`src/data/mapsRegistry.js`](../src/data/mapsRegistry.js))
`MAPS_REGISTRY` es un arreglo de descriptores de mapas que alimenta el Dashboard, la cabecera, las barras de progreso y la inicialización del store:

```js
// Esquema y ejemplo resumido de una entrada en MAPS_REGISTRY
{
  id: 'origins',                              // Slug de ruta (/map/:id) y sufijo en localStorage
  name: 'Origins',
  subtitle: 'Sitio de Excavación 64 • Norte de Francia (1918)',
  easterEggName: 'Little Lost Girl',
  dlc: 'Zombies Chronicles',
  dossierCode: 'BO3-ZC // FR-1918-64',
  difficultySolo: 'Extrema',
  difficultyDuo: 'Alta',
  recommendedPlayers: '2 Jugadores (Dúo Táctico)',
  supportedPlayers: '1–4 Jugadores',
  defaultPlayers: 2,                          // Jugadores iniciales al crear el store (1..4)
  theme: 'origins',                           // Valor inyectado en [data-theme="..."] en App.vue
  accentPreview: '#ff6a00',
  secondaryPreview: '#ffb347',
  status: 'available',                        // 'available' | 'coming-soon'
  summary: '...',
  highlights: ['4 Solucionadores Bastones', '...'],
  tabs: [{ id: 'tab-ruta', label: 'Ruta Guiada', shortLabel: 'Ruta', icon: 'Compass' }],
  trackedKeys: { 'tab-setup': ['gen1', '...'], 'tab-bastones': ['up_ice', '...'] },
  globalKeys: ['gen1', '...', 'ee_8'],        // Lista plana de IDs que calculan el % global del mapa
  defaultAssignments: { staff_ice: 'p1', ee_p3: 'all' },
  defaultExtra: { activeTab: 'tab-ruta', puzzles: { ... }, mapCategory: 'shield', mapLevel: 'surface' }
}
```

### Esquema de Datos por Mapa (`src/data/maps/<mapa>/`)
Cada mapa activo separa sus datos en **dos archivos**:
1. **`*Data.js`** (`originsData.js`, `deData.js`): Constantes de negocio para pestañas, checklists cronológicos (con metadatos opcionales `jump: { tab, el, staff, mapCategory, mapLevel, guide, label }`), tablas de puzzles y textos de guías.
2. **`*MapConfig.js`** (`originsMapConfig.js`, `deMapConfig.js`): Configuración declarativa consumida por `TacticalMapViewer.vue`:

```js
// Esquema resumido de *MapConfig.js
{
  mapId: 'origins',
  title: '...',
  subtitle: '...',
  canvasWidth: 1000,
  canvasHeight: 580,
  backgroundImage: '',
  levels: [
    { id: 'surface', label: 'Superficie / Trincheras', geometryLayer: 'surface', camera: { x: 0, y: 0, w: 1000, h: 580 } }
  ],
  categories: [
    { id: 'shield', label: 'Escudo', color: '#ff6a00', groups: [{ id: 'p1', label: 'Pieza 1...', color: '#ff6a00' }] }
  ],
  geometry: {
    surface: {
      sectorFrames: [], grounds: [...], ledges: [...], structures: [...], stairs: [...],
      // Soporte declarativo genérico de resaltado al activar una categoría (sin hardcode en el visor):
      footprints: [{ x: 682, y: 284, w: 34, h: 66, highlightOnCategory: 'robotsTank' }],
      labels: [...], categoryVectors: { robotsTank: [...] }
    }
  },
  markers: [
    {
      id: 'ort_seal', geometryLayer: 'surface',
      category: 'robotsTank', group: 'odin', groupLabel: 'Paso 3 • Rain Fire',
      short: 'RF', x: 48, y: 7.5, color: '#ef4444', zone: 'Exterior Gen 5',
      title: '...', desc: '...', checkKey: 'ee_3',
      shotTarget: { x: 56.5, y: 4.5, label: 'SELLO', color: '#ef4444' }
    }
  ]
}
```

### Gestión de Estado y Persistencia ([`src/composables/useMapProgress.js`](../src/composables/useMapProgress.js))
- **Singleton reactivo en memoria:** Objeto `const mapStores = reactive({})` indexado por `mapId`, con hidratación perezosa (`ensureStore(mapId)`) y `watch(..., { deep: true })` hacia `localStorage`.
- **Claves en `localStorage`:** `aether_hub_progress_<mapId>` y `aether_hub_last_map`. `mergeExtra()` conserva total retrocompatibilidad con estados previos almacenados en navegadores de usuarios.
- **Manejo de 1 a 4 jugadores y asignaciones:** `PLAYER_PALETTE` de 4 slots (`p1` Cian `#22d3ee`, `p2` Naranja `#fb923c`, `p3` Esmeralda `#34d399`, `p4` Púrpura `#c084fc`) + `all` (`#d4a359`). Degradación limpia sin pérdida de datos al reducir `playerCount`.
- **Reset aislado y Sync:** `resetMapProgress(keepPlayers = true)` reinicia solo el mapa activo; `exportProgressCode()` / `importProgressCode()` operan con cadenas compactas `ATH1:<mapId>:<base64>` (o JSON crudo) validadas por mapa.

### Pasos exactos requeridos hoy para agregar un mapa nuevo
1. Crear `src/data/maps/<nuevoMapa>/<mapa>Data.js` y `<mapa>MapConfig.js`.
2. Crear `src/components/maps/<nuevoMapa>/<NuevoMapa>MapView.vue` (montando `<StickyMapHeader :map-id="..." />`) y sus pestañas/solucionadores.
3. En [`src/data/mapsRegistry.js`](../src/data/mapsRegistry.js), cambiar `status: 'coming-soon'` a `'available'` y enlazar `tabs`, `trackedKeys`, `globalKeys` y `defaultExtra`.
4. En [`src/views/MapDetailView.vue`](../src/views/MapDetailView.vue), registrar `<NuevoMapa>MapView` en `mapViewComponents`.

---

## 6. Dashboard (Home), Layout y Sistema de Diseño

### Dashboard Principal ([`src/views/HomeView.vue`](../src/views/HomeView.vue))
- **Top HUD Strip:** Barra superior `CALL OF DUTY: BLACK OPS III // ZOMBIES TACTICAL HUD` (`HUD v2.1`).
- **Hero Táctico:** 3 métricas reactivas (`EE Completados`, `Pasos Marcados`, `Operaciones`) + tarjeta de **Operación en Curso / Despliegue Rápido** apuntando a `lastSessionMap`.
- **Filtros y Grid:** Filtros `Todos (6)`, `Disponibles (2)`, `Próximamente (4)` y tarjetas con expediente, DLC, nombre del EE, dificultad `Solo`/`Dúo`, jugadores recomendados, highlights y progreso en vivo.

### Cabecera Fija (`sticky`) y Comportamiento Responsive ([`src/components/layout/StickyMapHeader.vue`](../src/components/layout/StickyMapHeader.vue))
- Fija en `sticky top-0 z-40` con retorno al Hub, progreso global, controles de escuadra `1J–4J` (en línea en `≥1280px / xl`; colapsados en cajón desplegable `showPlayersDrawer` en `< xl`), slot `#extra-actions`, `Sync`, `Reiniciar` y barra horizontal deslizable con las 5 pestañas y sus contadores `done/total`.

### Sistema de Diseño y Tokens Armonizados ([`tailwind.config.js`](../tailwind.config.js), [`src/assets/main.css`](../src/assets/main.css))
- **Superficies oscuras:** `obsidian` (`#08090c`), `bunker` (`#101217`), `bunkerHover` (`#171b22`), paneles `.tactical-panel` y `.tactical-panel-accent`.
- **Tokens Semánticos RGB Naranja BO3 (con soporte nativo de opacidad en Tailwind, ej. `bg-bo3/20`, `border-bo3/55`, `text-bo3-light`):**
  - `--bo3-rgb: 255 106 0` → `bo3` / `accent` (`#ff6a00`)
  - `--bo3-hover-rgb: 255 140 26` → `bo3-hover` / `accentSec` (`#ff8c1a`)
  - `--bo3-light-rgb: 255 179 71` → `bo3-light` (`#ffb347`)
- **Sub-acento contextual por mapa (`--map-subaccent-rgb` → `mapSub`):** Configurado sin duplicar las variables principales en `:root` (`hub`: `34 211 238` Cian 115; `origins`: `212 163 89` Latón 1918; `der-eisendrache`: `56 189 248` Azul Tormenta).
- **Colores funcionales reservados a gameplay:** Esmeralda `#10b981` (completado), Hielo/Eléctrico `#38bdf8`, Rayo/Guardián `#a855f7`, Fuego/Dragón `#ef4444`, Viento `#eab308`, piezas de armables (`#ff6a00`, `#22d3ee`, `#22c55e`) y colores de jugador.

---

## 7. Inventario de vistas, mapas tácticos y herramientas interactivas

### Arquitectura Modular del Visor Topográfico 2D (`TacticalMapViewer` + `useSvgPanZoom`)
Descompuesto en `v1.1.0` en 4 piezas desacopladas y 100% agnósticas del mapa:
1. **[`src/composables/useSvgPanZoom.js`](../src/composables/useSvgPanZoom.js) (295 líneas):**
   - **Pointer Events unificados:** `pointerdown`, `pointermove`, `pointerup`, `pointercancel` con `touch-action: none` en el SVG y `setPointerCapture` diferido hasta superar el umbral de arrastre.
   - **Matemática 1:1 de Paneo:** Normaliza `deltaX` y `deltaY` multiplicando por `currentViewBox.w / svgRect.width` y `currentViewBox.h / svgRect.height`, aplicando *clamping* exacto a los bordes de `baseCamera`.
   - **Zoom con rueda al cursor + Pinch-to-Zoom:** `onWheel` (`@wheel.prevent`) ancla bajo el cursor la coordenada SVG exacta durante el escalado (`100%`–`260%`), y el rastreo de 2 punteros permite *pinch-to-zoom* + paneo simultáneo en pantallas táctiles.
   - **Umbral anti-click (~5 px):** `shouldSuppressClick()` evita seleccionar pines accidentalmente al arrastrar el mapa.
2. **[`src/components/maps/shared/mapViewer/MapFilterBar.vue`](../src/components/maps/shared/mapViewer/MapFilterBar.vue) (161 líneas):** Selector de niveles con contador de pines, barra de categorías en modo limpio + `Mostrar Todo` y sub-barra cromática de grupos (`groups`).
3. **[`src/components/maps/shared/mapViewer/MapSvgStage.vue`](../src/components/maps/shared/mapViewer/MapSvgStage.vue) (520 líneas):** Renderiza las 10 capas SVG ordenadas, controles flotantes de zoom/reset, tooltip de hover en escritorio y evaluación declarativa `isGeoHighlighted(item)` (`highlightOnCategory` / `highlightOnCategories`).
4. **[`src/components/maps/shared/mapViewer/MapMarkerPanel.vue`](../src/components/maps/shared/mapViewer/MapMarkerPanel.vue) (119 líneas):** Ficha detallada del marcador activo, botón bidireccional *Marcar como Completado* (`checkKey`) e índice clicable de puntos en vista.
5. **[`src/components/maps/shared/TacticalMapViewer.vue`](../src/components/maps/shared/TacticalMapViewer.vue) (188 líneas):** Orquestador liviano que mantiene intacto el contrato externo de props/emits (incluyendo auto-salto de nivel cuando una categoría solo tiene pines en otra vista).

### Mapa 1: Origins ([`OriginsMapView.vue`](../src/components/maps/origins/OriginsMapView.vue)) — 5 Pestañas Fijas
- `Ruta Guiada` (5 fases, 15 checks, 15 deep-links), `Setup & Armables` (44 checks), `Bastones` (4 solucionadores aislados: Hielo Base 3→4, Rayo Piano Web Audio + 7 brújulas, Fuego calderos + plano SVG Iglesia, Viento 4 anillos + 3 bolas, más Anillos de Excavación), `Pasos EE` (8 pasos *Little Lost Girl* + *Rain Fire*) y `Mapa & Guías` (2 niveles, 68 pines en 6 capas con resaltado declarativo de huellas + 4 guías).

### Mapa 2: Der Eisendrache ([`DerEisendracheMapView.vue`](../src/components/maps/derEisendrache/DerEisendracheMapView.vue)) — 5 Pestañas Fijas + Modal Rápido
- `Ruta & Pasos` (7 fases, 54 pasos, filtro *Solo pendientes*, saltos rápidos), `Arco Eléctrico` (3 hogueras/urnas, wall-run y deep-link a líneas de tiro 2D), `Herramientas Rápidas` (Caja Fuerte, Simón Dice 4 pantallas y 8 Wisps), `Jefe Final & Tips` (Fase 7 + reglas de arena + Chicles) y `Mapa & Guías` (4 vistas, 47 pines en 7 capas con sincronización bidireccional de Wisps `wisp:w1..w8` + 5 guías).

---

## 8. Autodiagnóstico técnico y puntos de mejora detectados (Backlog Arquitectónico)

### Resueltos en `v1.1.0`
- ~~**Tamaño monolítico de `TacticalMapViewer.vue` (880L), limitaciones táctiles/escala en el Pan y acoplamiento `robotsTank`:**~~ **[RESUELTO en `v1.1.0`]** — Dividido en `useSvgPanZoom.js` + 3 subcomponentes (`MapFilterBar`, `MapSvgStage`, `MapMarkerPanel`) + orquestador de 188 líneas, con Pointer Events, paneo 1:1, wheel zoom al cursor, pinch-to-zoom táctil y resaltado declarativo `highlightOnCategory`.
- ~~**Archivos y constantes residuales (`reference/` y exports v1 en `originsData.js`):**~~ **[RESUELTO en `v1.1.0`]** — Eliminada la carpeta `reference/` (~148 KB) y depurados `ORIGINS_MAP_LAYERS`, `ORIGINS_MAP_POINTS`, `mapLayers` y `selectedMapPoint`.
- ~~**Valores hexadecimales arbitrarios del tema BO3 y duplicación en `[data-theme]`:**~~ **[RESUELTO en `v1.1.0`]** — Migrados todos los templates `.vue` a tokens semánticos (`bo3`, `bo3-hover`, `bo3-light`) sobre variables RGB únicas en `:root` + `--map-subaccent-rgb` por mapa.

### Pendientes para siguientes fases (Fase 2+)
1. **Ausencia de Code-Splitting / Lazy Loading por mapa:**
   - [`mapsRegistry.js`](../src/data/mapsRegistry.js) y [`MapDetailView.vue`](../src/views/MapDetailView.vue) aún importan estáticamente los módulos de cada mapa activo. Conviene separar los metadatos ligeros del catálogo para el Hub y cargar vistas/datos pesados bajo demanda (`defineAsyncComponent` / dynamic `import()`) antes de incorporar *Zetsubou No Shima*, *Gorod Krovi*, *Revelations* y *Moon*.
2. **Escalabilidad de autoría de mapas 2D (Polígonos hechos a mano):**
   - Para escalar a 10+ mapas rápidamente, aprovechar `backgroundImage` con planos SVG/WebP estáticos en `public/maps/` y añadir una utilidad `import.meta.env.DEV` en `MapSvgStage.vue` que al hacer clic copie coordenadas porcentuales `{ x, y }` al portapapeles.
3. **Acoplamientos menores de iconos, paquete Lucide y contratos/tipado:**
   - `StickyMapHeader.vue` usa un mapa cerrado de 7 iconos y `lucide-vue-next@0.468.0` está deprecado en npm en favor de `@lucide/vue`.
   - Evaluar validación de esquemas (JSDoc tipado / TypeScript / Zod) para `mapsRegistry`, `*MapConfig` y payloads de `importProgressCode()`.

---

## 9. Historial de Cambios Arquitectónicos (Changelog)

| Fecha | Versión / Commit | Resumen de cambios arquitectónicos |
| :--- | :--- | :--- |
| `2026-12-18` | `v1.0.0` (`e621bfe`) | **Línea base inicial desplegada en GitHub Pages:** Arquitectura Vue 3 + Vite + Tailwind CSS + Hash Router; store reactivo `useMapProgress` (1–4J, `localStorage`, sync `ATH1` Base64); estética HUD Black Ops 3 Naranja Táctico; visor `TacticalMapViewer.vue` con planos 2D multi-nivel; mapas completos **Origins** y **Der Eisendrache** + 4 mapas `coming-soon`. |
| `2026-12-18` | `v1.0.1` (Docs) | Creación de [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md) como fuente de verdad viva (Vista 360°) del repositorio. |
| `2026-12-18` | `v1.1.0` (Fase 1) | **Refactorización del Visor 2D, Saneamiento y Tokens Semánticos:** (1) Creación de `useSvgPanZoom.js` con Pointer Events, paneo normalizado 1:1, wheel zoom al cursor, pinch-to-zoom a 2 dedos y umbral de arrastre de 5 px; (2) descomposición de `TacticalMapViewer.vue` (880L → 188L) en `MapFilterBar.vue`, `MapSvgStage.vue` y `MapMarkerPanel.vue`; (3) reemplazo del hardcode `robotsTank` por resaltado declarativo `highlightOnCategory` en `originsMapConfig.js`; (4) eliminación de la carpeta legacy `reference/` (~148 KB) y constantes huérfanas v1 en `originsData.js`; (5) armonización de variables CSS RGB (`--bo3-*`, `--map-subaccent-rgb`) y migración de templates `.vue` a tokens semánticos de Tailwind (`bo3`, `bo3-hover`, `bo3-light`). |
