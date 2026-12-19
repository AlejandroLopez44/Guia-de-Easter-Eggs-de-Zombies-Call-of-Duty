# Aether Tactical Hub — Documento Maestro de Arquitectura (Vista 360°)

> **Estado del documento:** Fuente de verdad viva (*Living Architecture Document*)  
> **Versión actual documentada:** `v1.2.0` (Fase 2 del Roadmap — Lazy Loading por Mapa, `@lucide/vue`, Contratos JSDoc y Cartografía `DEV: Coords`)  
> **Última actualización:** `2026-12-19`  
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
  - `@lucide/vue`: `^1.94.0` (iconografía oficial modular y *tree-shakeable*, migrada desde `lucide-vue-next`).
- **Build & Estilos (`devDependencies`):**
  - `vite`: `^6.0.5` + `@vitejs/plugin-vue`: `^5.2.1`.
  - `tailwindcss`: `^3.4.17` + `postcss`: `^8.4.49` + `autoprefixer`: `^10.4.20`.
- **Scripts:**
  - `npm run dev` → `vite`
  - `npm run build` → `vite build`
  - `npm run preview` → `vite preview`

### Configuración de Build, Code-Splitting, Estilos, Router y CI/CD
- **Vite y Code-Splitting ([`vite.config.js`](../vite.config.js)):**
  - Define alias `@` apuntando a `./src`.
  - Usa `defineConfig(({ mode }) => ...)` para evaluar:
    `base: process.env.NODE_ENV === 'production' || mode === 'production' ? '/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/' : '/'`.
  - *Particularidad técnica:* evaluar `mode === 'production'` garantiza que `npm run build` inyecte el subdirectorio de GitHub Pages incluso en entornos locales Windows/PowerShell donde `NODE_ENV` no esté exportado previamente, mientras que `npm run dev` sirve en `/`. En [`index.html`](../index.html) el favicon usa `%BASE_URL%favicon.svg`.
  - **Desglose de Chunks en Producción (`v1.2.0`):** Gracias a los manifiestos ligeros (`*Meta.js`) y `defineAsyncComponent`, el bundle JS inicial bajó de **`360.08 kB`** (`110.95 kB` gzip en `v1.1.0`) a **`149.58 kB`** (`55.06 kB` gzip, **-58.5%**), dividiendo los mapas y el visor compartido en chunks asíncronos bajo demanda:
    - `index-*.js`: `149.58 kB` (`gzip: 55.06 kB`) — Core Vue/Router, Dashboard (`HomeView`), store `useMapProgress` y catálogo ligero.
    - `TacticalMapViewer-*.js`: `51.43 kB` (`gzip: 14.73 kB`) — Chunk compartido entre mapas (visor 2D + `StickyMapHeader` + modales).
    - `DerEisendracheMapView-*.js`: `76.81 kB` (`gzip: 22.43 kB`) — Datos, geometría SVG y herramientas exclusivas de *Der Eisendrache*.
    - `OriginsMapView-*.js`: `98.33 kB` (`gzip: 27.27 kB`) — Datos, geometría SVG y 4 solucionadores exclusivos de *Origins*.
    - `index-*.css`: `42.14 kB` (`gzip: 7.93 kB`).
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
- **`2378f38` (`v1.1.0` — Fase 1 del Roadmap):** Descomposición modular de `TacticalMapViewer.vue` en 3 subcomponentes + `useSvgPanZoom.js` (Pointer Events unificados, matemática 1:1 de paneo, zoom con rueda al cursor, pinch-to-zoom táctil y umbral anti-click de 5 px), desacoplamiento declarativo de geometría (`highlightOnCategory`), eliminación definitiva de `reference/` y constantes huérfanas en `originsData.js`, y armonización completa de tokens semánticos CSS/Tailwind.
- **`v1.2.0` (Fase 2 del Roadmap):** Code-splitting por mapa (`originsMeta.js`, `deMeta.js` y `defineAsyncComponent` con estados HUD de carga/error en `MapDetailView.vue`), migración completa a `@lucide/vue` con desacoplamiento de iconos en `StickyMapHeader.vue`, contratos JSDoc centralizados en `src/types/hub.js`, validación defensiva atómica anti-prototype-pollution en `importProgressCode()`, modo desarrollador `DEV: Coords` (`import.meta.env.DEV`) y resolución segura de planos en `public/maps/` con `BASE_URL`.

### Estado funcional por mapa y módulo

| Módulo / Mapa | Estado | Alcance implementado |
| :--- | :--- | :--- |
| **Hub Principal (`/`)** | **100% Activo** | Hero con métricas globales desde `localStorage` sin descargar chunks de mapas, reanudación rápida de última partida, filtros y grid de 6 mapas. |
| **Gestión Escuadra & Sync** | **100% Activo** | Selector 1–4 jugadores, nombres editables, rotación de asignaciones, guardado auto en `localStorage`, reset aislado por mapa y Export/Import blindado en código Base64 (`ATH1:...`) o JSON. |
| **Origins (`/map/origins`)** | **100% Activo (Chunk Async)** | 5 pestañas, 58 checks globales + 15 checks de ruta + sub-checks de puzzles, 4 solucionadores gráficos/Web Audio, 8 pasos EE, plano 2D de 2 niveles (68 pines, 6 capas) y 4 guías. |
| **Der Eisendrache (`/map/der-eisendrache`)** | **100% Activo (Chunk Async)** | 5 pestañas, 54 pasos en 7 fases con filtro *Solo pendientes*, guía dedicada del Arco Eléctrico, 3 herramientas rápidas (Caja Fuerte, Simón Dice, 8 Wisps), plano 2D de 4 vistas (47 pines, 7 capas) y 5 guías + modal de chicles. |
| **Zetsubou No Shima** | **Placeholder (`coming-soon`)** | Metadatos ligeros en registro (DLC 2, dificultad, highlights) + tarjeta bloqueada en Hub + vista fallback de expediente clasificado si se navega a `/map/zetsubou-no-shima`. |
| **Gorod Krovi** | **Placeholder (`coming-soon`)** | Igual que arriba (DLC 3). |
| **Revelations** | **Placeholder (`coming-soon`)** | Igual que arriba (DLC 4). |
| **Moon** | **Placeholder (`coming-soon`)** | Igual que arriba (Zombies Chronicles). |

---

## 3. Organización de archivos y tamaño

Árbol completo del repositorio en `v1.2.0` (excluyendo `node_modules`, `dist` y `.git`) con conteo físico de líneas:

```text
Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/
├── .github/
│   └── workflows/
│       └── deploy.yml                         (56 líneas — Pipeline CI/CD a GitHub Pages)
├── docs/
│   └── ARCHITECTURE.md                        (Documento maestro de arquitectura y evolución 360°)
├── public/
│   ├── maps/
│   │   └── .gitkeep                           (Directorio reservado para planos cenitales WebP/SVG)
│   └── favicon.svg                            (6 líneas — Icono SVG naranja BO3)
├── src/
│   ├── assets/
│   │   └── main.css                           (146 líneas — Tokens RGB BO3, sub-acentos por mapa y utilidades HUD)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── ResetMapModal.vue              (70 líneas — Modal confirmación de reinicio por mapa)
│   │   │   ├── StickyMapHeader.vue            (279 líneas — Barra superior fija con iconos desacoplados, 1-4J y sync)
│   │   │   └── SyncProgressModal.vue          (169 líneas — Modal exportar/importar código ATH1 Base64/JSON)
│   │   ├── maps/
│   │   │   ├── derEisendrache/
│   │   │   │   ├── DeBossTipsTab.vue          (159 líneas — Tab 4 DE: checklist Fase 7 + reglas Boss + chicles)
│   │   │   │   ├── DeMapGuidesTab.vue         (90 líneas — Tab 5 DE: TacticalMapViewer sync Wisps + 5 guías)
│   │   │   │   ├── DeQuickToolsTab.vue        (40 líneas — Tab 3 DE: contenedor Caja Fuerte, Simón y Wisps)
│   │   │   │   ├── DerEisendracheMapView.vue  (137 líneas — Orquestador async DE: tabs, deep-links y modal chicles)
│   │   │   │   ├── DeRouteStepsTab.vue        (291 líneas — Tab 1 DE: acordeón 7 fases, filtros y saltos)
│   │   │   │   ├── DeSafeCodeTool.vue         (93 líneas — Herramienta código de 3 símbolos Caja Fuerte)
│   │   │   │   ├── DeSimonSaysTool.vue        (98 líneas — Anotador interactivo 4 pantallas Simón Dice)
│   │   │   │   ├── DeStormBowTab.vue          (152 líneas — Tab 2 DE: forja Arco Eléctrico, hogueras y urnas)
│   │   │   │   ├── DeSymbolIcon.vue           (38 líneas — Renderizador SVG de 4 símbolos DE)
│   │   │   │   └── DeWispsTracker.vue         (94 líneas — Checklist 8 ubicaciones Wisps + contador 0/4)
│   │   │   ├── origins/
│   │   │   │   ├── OriginsEasterEggTab.vue    (214 líneas — Tab 4 Origins: 8 pasos Little Lost Girl + Rain Fire)
│   │   │   │   ├── OriginsFireSolver.vue      (154 líneas — Solucionador Fuego: 4 calderos + plano SVG Iglesia)
│   │   │   │   ├── OriginsIceSolver.vue       (134 líneas — Solucionador Hielo: Base 3→4 + contador + 3 tumbas)
│   │   │   │   ├── OriginsLightningSolver.vue (234 líneas — Solucionador Rayo: Piano Web Audio + 7 brújulas)
│   │   │   │   ├── OriginsMapGuidesTab.vue    (56 líneas — Tab 5 Origins: plano 2D + 4 guías colapsables)
│   │   │   │   ├── OriginsMapView.vue         (67 líneas — Orquestador async Origins: 5 pestañas y deep-links)
│   │   │   │   ├── OriginsRouteTab.vue        (164 líneas — Tab 1 Origins: ruta 5 fases en paralelo J1/J2)
│   │   │   │   ├── OriginsSetupTab.vue        (296 líneas — Tab 2 Origins: Gens 1-6, armables, cajas, G-Strikes)
│   │   │   │   ├── OriginsStavesTab.vue       (126 líneas — Tab 3 Origins: selector 4 bastones + anillos excav.)
│   │   │   │   ├── OriginsTacticalMap.vue     (19 líneas — Wrapper de TacticalMapViewer para Origins)
│   │   │   │   └── OriginsWindSolver.vue      (115 líneas — Solucionador Viento: SVG 4 anillos + 3 bolas humo)
│   │   │   └── shared/
│   │   │       ├── mapViewer/
│   │   │       │   ├── MapFilterBar.vue       (182 líneas — Niveles, filtros, Mostrar Todo, subgrupos y botón DEV: Coords)
│   │   │       │   ├── MapMarkerPanel.vue     (118 líneas — Ficha del pin activo, check sync e índice de puntos)
│   │   │       │   └── MapSvgStage.vue        (627 líneas — ⚠️ >400L: Lienzo CAD SVG de 10 capas + HUD DEV: Coords)
│   │   │       └── TacticalMapViewer.vue      (211 líneas — Orquestador liviano del visor 2D + resolución BASE_URL)
│   │   └── ui/
│   │       ├── DotSymbolSvg.vue               (65 líneas — SVG dinámico puntos/círculos ternarios y cuaternarios)
│   │       └── PlayerAssignBadge.vue          (48 líneas — Botón para rotar asignación entre jugadores activos)
│   ├── composables/
│   │   ├── useMapProgress.js                  (596 líneas — ⚠️ >400L: Store reactivo, localStorage, 1-4J y sync blindado)
│   │   └── useSvgPanZoom.js                   (295 líneas — Pointer Events 1:1, wheel zoom al cursor y pinch táctil)
│   ├── data/
│   │   ├── maps/
│   │   │   ├── derEisendrache/
│   │   │   │   ├── deData.js                  (329 líneas — Fases, 54 pasos, símbolos, wisps y guías de DE)
│   │   │   │   ├── deMapConfig.js             (432 líneas — ⚠️ >400L: Geometría SVG 3 sectores y 47 pines DE)
│   │   │   │   └── deMeta.js                  (66 líneas — Manifiesto ligero DE: tabs, iconos markRaw y claves)
│   │   │   └── origins/
│   │   │       ├── originsData.js             (352 líneas — Fases, piezas, tablas puzzles y guías Origins)
│   │   │       ├── originsMapConfig.js        (456 líneas — ⚠️ >400L: Geometría SVG 2 niveles y 68 pines Origins)
│   │   │       └── originsMeta.js             (86 líneas — Manifiesto ligero Origins: tabs, iconos y asignaciones)
│   │   └── mapsRegistry.js                    (181 líneas — Catálogo ligero de 6 mapas sin imports pesados)
│   ├── router/
│   │   └── index.js                           (29 líneas — Configuración Vue Router Hash mode)
│   ├── types/
│   │   └── hub.js                             (155 líneas — Contratos JSDoc centrales de mapas, visor 2D y Sync)
│   ├── views/
│   │   ├── HomeView.vue                       (321 líneas — Dashboard principal del Hub)
│   │   └── MapDetailView.vue                  (136 líneas — Cargador asíncrono defineAsyncComponent + HUD loading/error)
│   ├── App.vue                                (21 líneas — Shell raíz e inyección de data-theme)
│   └── main.js                                (8 líneas — Punto de montaje de la app)
├── .gitignore                                 (7 líneas)
├── index.html                                 (16 líneas — Entrada HTML y carga de Google Fonts)
├── package.json                               (24 líneas)
├── package-lock.json                          (2470 líneas)
├── postcss.config.js                          (6 líneas)
├── README.md                                  (67 líneas — Documentación local, Pages y extensión lazy-loaded)
├── tailwind.config.js                         (32 líneas)
└── vite.config.js                             (15 líneas)
```

**Resumen de archivos >400 líneas:**
- Al extraer `originsMeta.js` y `deMeta.js`, [`originsData.js`](../src/data/maps/origins/originsData.js) bajó a **352 líneas** (<400L). Solo quedan 4 archivos >400L con responsabilidades cohesivas: [`MapSvgStage.vue`](../src/components/maps/shared/mapViewer/MapSvgStage.vue) (**627L**, marcado declarativo de las 10 capas SVG + HUD `DEV: Coords` eliminado en producción), [`useMapProgress.js`](../src/composables/useMapProgress.js) (**596L**, store multi-mapa + validador defensivo `ATH1:`), [`originsMapConfig.js`](../src/data/maps/origins/originsMapConfig.js) (**456L**) y [`deMapConfig.js`](../src/data/maps/derEisendrache/deMapConfig.js) (**432L**).

---

## 4. Referencias utilizadas y convención de planos (`public/maps/`)

- **Carpeta `reference/`:** **Eliminada en `v1.1.0`**. Ningún módulo referencia archivos legacy.
- **En `public/`:**
  1. [`public/favicon.svg`](../public/favicon.svg) (0.5 KB, emblema vectorial con rayo en `#ff6a00` / `#ffb347`).
  2. [`public/maps/.gitkeep`](../public/maps/.gitkeep): Directorio estándar para alojar planos cenitales estáticos (`*.webp`, `*.svg`, `*.png`) de nuevos mapas.
- **Resolución segura de `backgroundImage` con `BASE_URL`:** `TacticalMapViewer.vue` incluye `resolvePublicAssetUrl(rawPath)`, que respeta URLs absolutas (`https://`, `data:`, `blob:`) y antepone automáticamente `import.meta.env.BASE_URL` a rutas relativas (ej. `backgroundImage: 'maps/zetsubou.webp'`), garantizando carga correcta tanto en `npm run dev` (`/maps/...`) como en GitHub Pages (`/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/maps/...`).

---

## 5. Arquitectura de datos, Lazy Loading, contratos JSDoc y estado

### Contratos Tipados Centrales ([`src/types/hub.js`](../src/types/hub.js))
Archivo de definiciones JSDoc (`@typedef`) con cero costo en runtime que documenta y tipa en el IDE las 10 estructuras nucleares del Hub: `MapTabConfig`, `MapDescriptor`, `MapCameraBox`, `MapLevel`, `MapCategoryGroup`, `MapCategory`, `MapShotTarget`, `MapMarker`, `MapGeometryLayer`, `TacticalMapConfig`, `SquadPlayer`, `MapProgressState` y `SyncPayload`. Referenciado en `mapsRegistry.js`, `useMapProgress.js`, `TacticalMapViewer.vue`, `originsMapConfig.js` y `deMapConfig.js`.

### Catálogo Ligero y Desacoplado ([`src/data/mapsRegistry.js`](../src/data/mapsRegistry.js))
Para evitar empaquetar textos de guías, puzzles o geometrías SVG en el arranque del Hub, `mapsRegistry.js` importa **únicamente** los manifiestos ligeros (`originsMeta.js`, `deMeta.js`):

```js
// Esquema resumido de MapDescriptor en MAPS_REGISTRY (v1.2.0)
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
  status: 'available',                        // 'available' | 'coming-soon'
  summary: '...',
  highlights: ['4 Solucionadores Bastones', '...'],
  tabs: [{ id: 'tab-ruta', label: 'Ruta Guiada', shortLabel: 'Ruta', icon: markRaw(Compass) }],
  totalSteps: 58,
  trackedKeys: { 'tab-setup': ['gen1', '...'], 'tab-bastones': ['up_ice', '...'] },
  globalKeys: ['gen1', '...', 'ee_8'],
  defaultAssignments: { staff_ice: 'p1', ee_p3: 'all' },
  defaultExtra: { activeTab: 'tab-ruta', puzzles: { ... }, mapCategory: 'shield', mapLevel: 'surface' }
}
```

### División en 3 Módulos de Datos por Mapa (`src/data/maps/<mapa>/`)
1. **`*Meta.js`** (`originsMeta.js`, `deMeta.js`): Manifiesto ultraligero (~2 KB) con `*_TABS` (pasando componentes de `@lucide/vue` envueltos en `markRaw()` para tree-shaking limpio), `*_TRACKED_KEYS`, `*_GLOBAL_KEYS`, `*_DEFAULT_ASSIGNMENTS` y `*_DEFAULT_EXTRA_STATE`.
2. **`*Data.js`** (`originsData.js`, `deData.js`): Fases cronológicas, pasos detallados, deep-links, tablas de puzzles y guías tácticas (empaquetado solo en el chunk asíncrono del mapa).
3. **`*MapConfig.js`** (`originsMapConfig.js`, `deMapConfig.js`): Geometría SVG 2D, niveles, categorías y marcadores porcentuales `0–100` (empaquetado solo en el chunk asíncrono del mapa).

### Carga Asíncrona de Vistas ([`src/views/MapDetailView.vue`](../src/views/MapDetailView.vue))
`MapDetailView.vue` envuelve cada mapa activo con `createAsyncMapView(loader)` basado en `defineAsyncComponent`:
- Muestra `MapChunkLoading` (panel HUD BO3 con indicador pulsante `DESENCRIPTANDO EXPEDIENTE 935...` tras `delay: 80ms`).
- En caso de fallo de red, renderiza `MapChunkError` con botón `Reintentar` (`retry()`) y enlace de retorno al Hub.

### Gestión de Estado, Persistencia y Validación Defensiva Sync ([`src/composables/useMapProgress.js`](../src/composables/useMapProgress.js))
- **Singleton reactivo y claves intactas:** `aether_hub_progress_<mapId>` y `aether_hub_last_map` en `localStorage`. `useHubOverview()` calcula en el Dashboard `EE Completados`, `Pasos Marcados` y `%` de cada tarjeta leyendo únicamente `localStorage` + `*Meta.js`.
- **Validación defensiva atómica en `importProgressCode(rawInput)`:**
  1. Decodifica `ATH1:<mapId>:<base64>` o JSON crudo y verifica que el resultado sea un objeto plano (`isPlainObject`).
  2. Exige versión exacta `v === 1` y coincidencia estricta de mapa (`m === mapId`), devolviendo errores descriptivos en español si difieren.
  3. Valida y acota `pc` (entero finito `1..4`), sanitiza `pl` (arreglo de strings recortados a `<= 16` caracteres), valida `c` (arreglo de strings no vacíos `<= 64` caracteres) y verifica `a` (objeto plano con valores exclusivos `'p1'|'p2'|'p3'|'p4'|'all'`, normalizando `'both'` legacy a `'all'`).
  4. Escanea y clona recursivamente `x` mediante `sanitizeSafeJsonNode()` rechazando cualquier propiedad propia `__proto__`, `constructor` o `prototype` (protección contra *prototype pollution*) y limitando profundidad/tamaño.
  5. **Mutación atómica:** Si cualquier regla falla, **no muta ninguna propiedad del estado activo**.

### Pasos exactos requeridos hoy para agregar un mapa nuevo
1. Crear `src/data/maps/<nuevoMapa>/<mapa>Meta.js` (tabs con `markRaw(Icon)` de `@lucide/vue` + claves), `<mapa>Data.js` y `<mapa>MapConfig.js` (usando `public/maps/<mapa>.webp` y `DEV: Coords` si aplica).
2. Crear `src/components/maps/<nuevoMapa>/<NuevoMapa>MapView.vue` y sus herramientas.
3. En [`src/data/mapsRegistry.js`](../src/data/mapsRegistry.js), importar solo `<mapa>Meta.js`, cambiar `status` a `'available'` y conectar sus metadatos ligeros.
4. En [`src/views/MapDetailView.vue`](../src/views/MapDetailView.vue), registrar `createAsyncMapView(() => import('@/components/maps/<nuevoMapa>/<NuevoMapa>MapView.vue'))`.

---

## 6. Dashboard (Home), Layout y Sistema de Diseño

- **Dashboard Principal ([`src/views/HomeView.vue`](../src/views/HomeView.vue)):** Top HUD Strip BO3, Hero con 3 métricas reactivas, tarjeta de Despliegue Rápido (`lastSessionMap`), filtros por estado y grid de 6 mapas.
- **Cabecera Fija Desacoplada ([`src/components/layout/StickyMapHeader.vue`](../src/components/layout/StickyMapHeader.vue)):** En `v1.2.0` se eliminó el diccionario cerrado de 7 iconos; `resolveTabIcon(tab.icon)` renderiza directamente el componente `@lucide/vue` provisto por cada `*Meta.js` (con `Compass` como fallback seguro), permitiendo que futuros mapas usen cualquier icono sin editar `StickyMapHeader.vue` ni romper el tree-shaking.
- **Tokens Semánticos BO3 ([`tailwind.config.js`](../tailwind.config.js), [`src/assets/main.css`](../src/assets/main.css)):** Superficies `obsidian` (`#08090c`), `bunker` (`#101217`), `bunkerHover` (`#171b22`), tokens RGB `bo3` (`255 106 0`), `bo3-hover` (`255 140 26`), `bo3-light` (`255 179 71`) y sub-acento `--map-subaccent-rgb` por mapa.

---

## 7. Inventario de vistas, mapas tácticos y Modo Cartografía (`DEV: Coords`)

### Arquitectura Modular del Visor Topográfico 2D (`TacticalMapViewer` + `useSvgPanZoom`)
1. **[`src/composables/useSvgPanZoom.js`](../src/composables/useSvgPanZoom.js) (295 líneas):** Pointer Events unificados, matemática 1:1 de paneo, `onWheel` centrado en el cursor, *pinch-to-zoom* táctil (`100%`–`260%`), umbral anti-click de 5 px y exposición reactiva de `currentBox` (`{ vx, vy, vw, vh }`).
2. **[`src/components/maps/shared/mapViewer/MapFilterBar.vue`](../src/components/maps/shared/mapViewer/MapFilterBar.vue) (182 líneas):** Selector de niveles, filtros de capa, `Mostrar Todo`, subgrupos cromáticos y botón discreto **`DEV: Coords`** (`v-if="isDev"`).
3. **[`src/components/maps/shared/mapViewer/MapSvgStage.vue`](../src/components/maps/shared/mapViewer/MapSvgStage.vue) (627 líneas):**
   - Renderiza las 10 capas SVG ordenadas, controles flotantes de zoom/reset, tooltip de hover y resaltado declarativo `isGeoHighlighted(item)`.
   - **Modo Desarrollador de Cartografía (`import.meta.env.DEV`):** Al activar `DEV: Coords`, cambia el cursor a `crosshair`, proyecta la posición del puntero mediante `svgEl.getScreenCTM().inverse()` (con fallback a `currentBox`) hacia coordenadas porcentuales exactas `(0.0% – 100.0%)` respetando cualquier nivel de zoom, pan o cámara de subzona, muestra un HUD flotante con `X% • Y% | layer | zone`, y al hacer clic intercepta eventos de pines para copiar `{ x: XX.X, y: YY.Y }` al portapapeles con confirmación visual `"✓ Copiado"`. Todo el bloque queda eliminado (*dead-code eliminated*) en el bundle de producción.
4. **[`src/components/maps/shared/mapViewer/MapMarkerPanel.vue`](../src/components/maps/shared/mapViewer/MapMarkerPanel.vue) (118 líneas):** Ficha del marcador activo, botón bidireccional *Marcar como Completado* e índice clicable de puntos visibles.
5. **[`src/components/maps/shared/TacticalMapViewer.vue`](../src/components/maps/shared/TacticalMapViewer.vue) (211 líneas):** Orquestador liviano con resolución `BASE_URL` para `backgroundImage` y auto-salto de nivel.

### Mapas Activos (Chunks Asíncronos)
- **Origins ([`OriginsMapView.vue`](../src/components/maps/origins/OriginsMapView.vue)):** 5 pestañas (`Ruta Guiada`, `Setup & Armables`, `Bastones` con 4 solucionadores gráficos/Web Audio, `Pasos EE`, `Mapa & Guías` con 68 pines y 4 guías).
- **Der Eisendrache ([`DerEisendracheMapView.vue`](../src/components/maps/derEisendrache/DerEisendracheMapView.vue)):** 5 pestañas (`Ruta & Pasos` 54 checks, `Arco Eléctrico`, `Herramientas Rápidas` con Caja Fuerte/Simón Dice/8 Wisps, `Jefe Final & Tips`, `Mapa & Guías` con 47 pines y 5 guías + modal de chicles).

---

## 8. Autodiagnóstico técnico y puntos de mejora detectados (Backlog Arquitectónico)

### Resueltos en `v1.1.0` (Fase 1 — Puntos 2, 4 y 5)
- ~~**Punto 2 — Tamaño monolítico de `TacticalMapViewer.vue` (880L), limitaciones táctiles/escala en el Pan y acoplamiento `robotsTank`:**~~ **[RESUELTO en `v1.1.0`]** — Dividido en `useSvgPanZoom.js` + 3 subcomponentes + orquestador liviano, con Pointer Events, paneo 1:1, wheel zoom al cursor, pinch-to-zoom táctil y resaltado declarativo `highlightOnCategory`.
- ~~**Punto 4 — Archivos y constantes residuales (`reference/` y exports v1 en `originsData.js`):**~~ **[RESUELTO en `v1.1.0`]** — Eliminada la carpeta `reference/` (~148 KB) y depuradas las constantes huérfanas de Origins.
- ~~**Punto 5 — Valores hexadecimales arbitrarios del tema BO3 y duplicación en `[data-theme]`:**~~ **[RESUELTO en `v1.1.0`]** — Migrados todos los templates `.vue` a tokens semánticos (`bo3`, `bo3-hover`, `bo3-light`) sobre variables RGB únicas en `:root` + `--map-subaccent-rgb`.

### Resueltos en `v1.2.0` (Fase 2 — Puntos 1, 3 y 6)
- ~~**Punto 1 — Ausencia de Code-Splitting / Lazy Loading por mapa:**~~ **[RESUELTO en `v1.2.0`]** — Extraídos manifiestos ligeros (`originsMeta.js`, `deMeta.js`) para `mapsRegistry.js` y configurada carga asíncrona con `defineAsyncComponent` en `MapDetailView.vue`, reduciendo el bundle JS inicial de `360.08 kB` a `149.58 kB` (-58.5%) y aislando cada mapa en su propio chunk.
- ~~**Punto 3 — Escalabilidad de autoría de mapas 2D (herramienta de coordenadas y planos base):**~~ **[RESUELTO en `v1.2.0`]** — Implementado el modo `DEV: Coords` (`import.meta.env.DEV`) en `MapFilterBar.vue` / `MapSvgStage.vue` con cálculo exacto bajo zoom/pan y copiado `{ x, y }` al portapapeles, junto con `public/maps/` y resolución automática de `import.meta.env.BASE_URL`.
- ~~**Punto 6 — Acoplamiento de iconos en cabecera, paquete `lucide-vue-next` deprecado y contratos/validación Sync:**~~ **[RESUELTO en `v1.2.0`]** — Migrado todo el proyecto a `@lucide/vue`, eliminado el diccionario cerrado de iconos en `StickyMapHeader.vue`, creados los contratos JSDoc en `src/types/hub.js` y blindado `importProgressCode()` con validación atómica de esquema y protección contra contaminación de prototipo.

### Pendientes / Evolución Futura (Fase 3+)
- **Expansión de contenido (Nuevos Mapas BO3):** Implementar sobre la nueva arquitectura lazy-loaded los módulos completos de *Zetsubou No Shima*, *Gorod Krovi*, *Revelations* y *Moon* usando `public/maps/` + `DEV: Coords`.
- **Tests unitarios automatizados (Vitest):** Añadir suite ligera de pruebas sobre `useMapProgress.js` (migraciones, `exportProgressCode` / `importProgressCode` defensivo) y `useSvgPanZoom.js`.

---

## 9. Historial de Cambios Arquitectónicos (Changelog)

| Fecha | Versión / Commit | Resumen de cambios arquitectónicos |
| :--- | :--- | :--- |
| `2026-12-18` | `v1.0.0` (`e621bfe`) | **Línea base inicial desplegada en GitHub Pages:** Arquitectura Vue 3 + Vite + Tailwind CSS + Hash Router; store reactivo `useMapProgress` (1–4J, `localStorage`, sync `ATH1` Base64); estética HUD Black Ops 3 Naranja Táctico; visor `TacticalMapViewer.vue` con planos 2D multi-nivel; mapas completos **Origins** y **Der Eisendrache** + 4 mapas `coming-soon`. |
| `2026-12-18` | `v1.0.1` (Docs) | Creación de [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md) como fuente de verdad viva (Vista 360°) del repositorio. |
| `2026-12-18` | `v1.1.0` (`2378f38`) | **Fase 1 — Refactorización del Visor 2D, Saneamiento y Tokens Semánticos:** (1) Creación de `useSvgPanZoom.js` con Pointer Events, paneo normalizado 1:1, wheel zoom al cursor, pinch-to-zoom a 2 dedos y umbral de arrastre de 5 px; (2) descomposición de `TacticalMapViewer.vue` (880L → 188L) en `MapFilterBar.vue`, `MapSvgStage.vue` y `MapMarkerPanel.vue`; (3) reemplazo del hardcode `robotsTank` por resaltado declarativo `highlightOnCategory` en `originsMapConfig.js`; (4) eliminación de la carpeta legacy `reference/` (~148 KB) y constantes huérfanas v1 en `originsData.js`; (5) armonización de variables CSS RGB (`--bo3-*`, `--map-subaccent-rgb`) y migración de templates `.vue` a tokens semánticos de Tailwind (`bo3`, `bo3-hover`, `bo3-light`). |
| `2026-12-19` | `v1.2.0` (Fase 2) | **Fase 2 — Lazy Loading por Mapa, `@lucide/vue`, Contratos JSDoc y `DEV: Coords`:** (1) Extracción de manifiestos ligeros `originsMeta.js` y `deMeta.js` para `mapsRegistry.js` + carga diferida `defineAsyncComponent` en `MapDetailView.vue` con estados HUD BO3 (reducción del chunk JS principal de `360.08 kB` a `149.58 kB`, -58.5%); (2) migración de `lucide-vue-next` a `@lucide/vue` (`^1.94.0`) y desacoplamiento de iconos tree-shakeable (`markRaw`) en `StickyMapHeader.vue`; (3) creación de contratos JSDoc en `src/types/hub.js` y blindaje atómico de `importProgressCode()` contra versiones/mapas incompatibles, tipos inválidos y *prototype pollution*; (4) modo desarrollador `DEV: Coords` (`import.meta.env.DEV`, eliminado en producción) con cálculo porcentual exacto bajo pan/zoom y copiado al portapapeles, más directorio `public/maps/` con resolución `import.meta.env.BASE_URL`. |
