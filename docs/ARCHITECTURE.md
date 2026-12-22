# Aether Tactical Hub — Documento Maestro de Arquitectura (Vista 360°)

> **Estado del documento:** Fuente de verdad viva (*Living Architecture Document*)  
> **Versión actual documentada:** `v1.3.0` (Fase 3 del Roadmap — Loadout/GobbleGums Compartido, Sync por URL con Vista Previa y Atajos de Teclado)  
> **Última actualización:** `2026-12-22`  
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
  - `@lucide/vue`: `^1.94.0` (iconografía oficial modular y *tree-shakeable*).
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
  - **Desglose de Chunks en Producción (`v1.3.0`):** Todos los nuevos módulos de Calidad de Vida (modales de Loadout, Sync URL entrante, Atajos de teclado y sus composables) quedan encapsulados en el chunk compartido diferido, preservando el arranque ligero logrado en `v1.2.0` (`151.70 kB` frente a `149.58 kB` en `v1.2.0` y `360.08 kB` en `v1.1.0`):
    - `index-*.js`: `151.70 kB` (`gzip: 55.57 kB`) — Core Vue/Router, Dashboard (`HomeView`), store `useMapProgress` (con `previewProgressCode` + `buildSyncUrl`) y manifiestos `*Meta.js`.
    - `TacticalMapViewer-*.js`: `76.48 kB` (`gzip: 20.12 kB`) — Chunk compartido bajo demanda entre mapas (visor 2D + `StickyMapHeader` + `GobbleGumLoadoutModal` + `IncomingSyncModal` + `KeyboardShortcutsModal` + `SyncProgressModal` + `ResetMapModal` + `useUrlSyncImport` + `useMapShortcuts`).
    - `DerEisendracheMapView-*.js`: `74.90 kB` (`gzip: 22.13 kB`) — Datos (`DE_LOADOUT`), geometría SVG y herramientas exclusivas de *Der Eisendrache* (reducido respecto a `76.81 kB` en `v1.2.0` al deduplicar su modal de chicles).
    - `OriginsMapView-*.js`: `101.55 kB` (`gzip: 28.43 kB`) — Datos (`ORIGINS_LOADOUT`), geometría SVG y 4 solucionadores exclusivos de *Origins*.
    - `index-*.css`: `43.37 kB` (`gzip: 8.06 kB`).
- **Tailwind y CSS ([`tailwind.config.js`](../tailwind.config.js), [`postcss.config.js`](../postcss.config.js), [`src/assets/main.css`](../src/assets/main.css)):**
  - `darkMode: 'class'` activado permanentemente en `<html lang="es" class="dark">`.
  - Extiende `fontFamily` (`display`: *Chakra Petch* / *Cinzel*, `kronorium`: *Cinzel*, `sans`: *Inter*, `mono`: *JetBrains Mono*, cargadas desde Google Fonts) y colores semánticos basados en variables RGB (`bo3`, `bo3.hover`, `bo3.light`, `accent`, `accentSec`, `mapSub`) junto con superficies (`obsidian`, `bunker`, `bunkerHover`).
- **Vue Router ([`src/router/index.js`](../src/router/index.js)):**
  - Usa **`createWebHashHistory()`** (`#/`, `#/map/:id`, `#/map/:id?sync=ATH1:...`) para evitar errores `404` al recargar rutas o compartir enlaces directos en GitHub Pages. Incluye ruta comodín `/:pathMatch(.*)*` con redirección a `/` y `scrollBehavior` suave al tope.
- **GitHub Actions ([`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml)):**
  - Se dispara en `push` a `main` y `workflow_dispatch`.
  - Permisos mínimos (`contents: read`, `pages: write`, `id-token: write`) y control de concurrencia (`group: 'pages'`).
  - Pipeline en 2 jobs sobre `ubuntu-latest` y Node 20 (`actions/checkout@v4` → `actions/setup-node@v4` con caché npm → `actions/configure-pages@v5` → `npm ci` → `NODE_ENV=production npm run build` → `actions/upload-pages-artifact@v3` sobre `./dist` → `actions/deploy-pages@v4`). Requiere que en GitHub Settings → Pages la fuente sea **GitHub Actions**.

---

## 2. Qué se ha hecho hasta ahora (Historial y estado funcional)

### Historial de Git y evolución reciente
- **`e621bfe` (`v1.0.0` — Línea base en producción):** Scaffolding Vue 3 + Vite + Tailwind + Hash Router, store `useMapProgress`, migración 100% de *Origins* y *Der Eisendrache*, re-tematización Naranja BO3, visor topográfico 2D y pipeline de GitHub Pages.
- **`2378f38` (`v1.1.0` — Fase 1 del Roadmap):** Descomposición modular de `TacticalMapViewer.vue` en 3 subcomponentes + `useSvgPanZoom.js` (Pointer Events unificados, matemática 1:1 de paneo, zoom con rueda al cursor, pinch-to-zoom táctil y umbral anti-click de 5 px), desacoplamiento declarativo de geometría (`highlightOnCategory`), eliminación definitiva de `reference/` y constantes huérfanas en `originsData.js`, y armonización completa de tokens semánticos CSS/Tailwind.
- **`e778fc5` (`v1.2.0` — Fase 2 del Roadmap):** Code-splitting por mapa (`originsMeta.js`, `deMeta.js` y `defineAsyncComponent` con estados HUD de carga/error en `MapDetailView.vue`), migración completa a `@lucide/vue` con desacoplamiento de iconos en `StickyMapHeader.vue`, contratos JSDoc centralizados en `src/types/hub.js`, validación defensiva atómica anti-prototype-pollution en `importProgressCode()`, modo desarrollador `DEV: Coords` (`import.meta.env.DEV`) y resolución segura de planos en `public/maps/` con `BASE_URL`.
- **`v1.3.0` (Fase 3 del Roadmap):** Modal compartido de Loadout/GobbleGums/Perks (`GobbleGumLoadoutModal.vue` alimentado por `ORIGINS_LOADOUT` y `DE_LOADOUT`), sincronización instantánea por enlace URL (`#/map/:id?sync=ATH1:...`) separando inspección pura (`previewProgressCode`, `buildSyncUrl`) y transporte (`useUrlSyncImport.js` + `IncomingSyncModal.vue` con limpieza automática de URL), y atajos de teclado para segundo monitor (`useMapShortcuts.js`: `1`–`5`, `R`, `Esc`, `?` + `KeyboardShortcutsModal.vue`).

### Estado funcional por mapa y módulo

| Módulo / Mapa | Estado | Alcance implementado |
| :--- | :--- | :--- |
| **Hub Principal (`/`)** | **100% Activo** | Hero con métricas globales desde `localStorage` sin descargar chunks de mapas, reanudación rápida de última partida, filtros y grid de 6 mapas. |
| **Escuadra, Sync URL & QoL** | **100% Activo** | Selector 1–4J, guardado auto en `localStorage`, enlace compartible en 1 clic (`?sync=ATH1:...`) con comparativa previa segura (`IncomingSyncModal`), modal compartido de Loadout/GobbleGums y atajos de teclado de segundo monitor (`1`–`5`, `R`, `Esc`, `?`). |
| **Origins (`/map/origins`)** | **100% Activo (Chunk Async)** | 5 pestañas, 58 checks globales + 15 checks de ruta + sub-checks de puzzles, 4 solucionadores gráficos/Web Audio, 8 pasos EE, plano 2D de 2 niveles (68 pines, 6 capas), 4 guías y modal `ORIGINS_LOADOUT`. |
| **Der Eisendrache (`/map/der-eisendrache`)** | **100% Activo (Chunk Async)** | 5 pestañas, 54 pasos en 7 fases con filtro *Solo pendientes*, guía dedicada del Arco Eléctrico, 3 herramientas rápidas (Caja Fuerte, Simón Dice, 8 Wisps), plano 2D de 4 vistas (47 pines, 7 capas), 5 guías y modal unificado `DE_LOADOUT`. |
| **Zetsubou No Shima** | **Placeholder (`coming-soon`)** | Metadatos ligeros en registro (DLC 2, dificultad, highlights) + tarjeta bloqueada en Hub + vista fallback de expediente clasificado si se navega a `/map/zetsubou-no-shima`. |
| **Gorod Krovi** | **Placeholder (`coming-soon`)** | Igual que arriba (DLC 3). |
| **Revelations** | **Placeholder (`coming-soon`)** | Igual que arriba (DLC 4). |
| **Moon** | **Placeholder (`coming-soon`)** | Igual que arriba (Zombies Chronicles). |

---

## 3. Organización de archivos y tamaño

Árbol completo del repositorio en `v1.3.0` (excluyendo `node_modules`, `dist` y `.git`) con conteo físico exacto de líneas:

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
│   │   │   ├── IncomingSyncModal.vue          (197 líneas — Modal comparativo local vs enlace ?sync= entrante)
│   │   │   ├── KeyboardShortcutsModal.vue     (114 líneas — Guía rápida de atajos 1-5, R, Esc y ? para 2º monitor)
│   │   │   ├── ResetMapModal.vue              (70 líneas — Modal confirmación de reinicio por mapa)
│   │   │   ├── StickyMapHeader.vue            (405 líneas — ⚠️ >400L: Barra fija, 1-4J, Loadout, Sync URL, Atajos y tabs)
│   │   │   └── SyncProgressModal.vue          (200 líneas — Modal compartir enlace 1 clic + exportar/importar ATH1)
│   │   ├── maps/
│   │   │   ├── derEisendrache/
│   │   │   │   ├── DeBossTipsTab.vue          (159 líneas — Tab 4 DE: checklist Fase 7 + reglas Boss + chicles)
│   │   │   │   ├── DeMapGuidesTab.vue         (90 líneas — Tab 5 DE: TacticalMapViewer sync Wisps + 5 guías)
│   │   │   │   ├── DeQuickToolsTab.vue        (40 líneas — Tab 3 DE: contenedor Caja Fuerte, Simón y Wisps)
│   │   │   │   ├── DerEisendracheMapView.vue  (66 líneas — Orquestador async DE limpio con DE_LOADOUT y deep-links)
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
│   │   │   │   ├── OriginsMapView.vue         (69 líneas — Orquestador async Origins con ORIGINS_LOADOUT y deep-links)
│   │   │   │   ├── OriginsRouteTab.vue        (164 líneas — Tab 1 Origins: ruta 5 fases en paralelo J1/J2)
│   │   │   │   ├── OriginsSetupTab.vue        (296 líneas — Tab 2 Origins: Gens 1-6, armables, cajas, G-Strikes)
│   │   │   │   ├── OriginsStavesTab.vue       (126 líneas — Tab 3 Origins: selector 4 bastones + anillos excav.)
│   │   │   │   ├── OriginsTacticalMap.vue     (19 líneas — Wrapper de TacticalMapViewer para Origins)
│   │   │   │   └── OriginsWindSolver.vue      (115 líneas — Solucionador Viento: SVG 4 anillos + 3 bolas humo)
│   │   │   └── shared/
│   │   │       ├── mapViewer/
│   │   │       │   ├── MapFilterBar.vue       (182 líneas — Niveles, filtros, Mostrar Todo, subgrupos y botón DEV: Coords)
│   │   │       │   ├── MapMarkerPanel.vue     (125 líneas — Ficha del pin activo, estado deseleccionado e índice)
│   │   │       │   └── MapSvgStage.vue        (631 líneas — ⚠️ >400L: Lienzo CAD SVG de 10 capas + HUD DEV: Coords)
│   │   │       ├── GobbleGumLoadoutModal.vue  (240 líneas — Modal compartido: Chicles Clásicos/Mega, Perks y Tips)
│   │   │       └── TacticalMapViewer.vue      (234 líneas — Orquestador del visor 2D + registro de atajos R/Esc)
│   │   └── ui/
│   │       ├── DotSymbolSvg.vue               (65 líneas — SVG dinámico puntos/círculos ternarios y cuaternarios)
│   │       └── PlayerAssignBadge.vue          (48 líneas — Botón para rotar asignación entre jugadores activos)
│   ├── composables/
│   │   ├── useMapProgress.js                  (806 líneas — ⚠️ >400L: Store reactivo, preview pura, buildSyncUrl y sync)
│   │   ├── useMapShortcuts.js                 (122 líneas — Atajos de teclado 1-5, R, Esc y ? + pila de visores 2D)
│   │   ├── useSvgPanZoom.js                   (295 líneas — Pointer Events 1:1, wheel zoom al cursor y pinch táctil)
│   │   └── useUrlSyncImport.js                (89 líneas — Transporte ?sync=ATH1:..., snapshot local y limpieza de URL)
│   ├── data/
│   │   ├── maps/
│   │   │   ├── derEisendrache/
│   │   │   │   ├── deData.js                  (385 líneas — Fases, 54 pasos, DE_LOADOUT y guías de DE)
│   │   │   │   ├── deMapConfig.js             (432 líneas — ⚠️ >400L: Geometría SVG 3 sectores y 47 pines DE)
│   │   │   │   └── deMeta.js                  (66 líneas — Manifiesto ligero DE: tabs, iconos markRaw y claves)
│   │   │   └── origins/
│   │   │       ├── originsData.js             (442 líneas — ⚠️ >400L: Fases, piezas, puzzles, ORIGINS_LOADOUT y guías)
│   │   │       ├── originsMapConfig.js        (456 líneas — ⚠️ >400L: Geometría SVG 2 niveles y 68 pines Origins)
│   │   │       └── originsMeta.js             (86 líneas — Manifiesto ligero Origins: tabs, iconos y asignaciones)
│   │   └── mapsRegistry.js                    (181 líneas — Catálogo ligero de 6 mapas sin imports pesados)
│   ├── router/
│   │   └── index.js                           (29 líneas — Configuración Vue Router Hash mode)
│   ├── types/
│   │   └── hub.js                             (186 líneas — Contratos JSDoc de mapas, visor 2D, Loadout y SyncPreview)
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
- [`DerEisendracheMapView.vue`](../src/components/maps/derEisendrache/DerEisendracheMapView.vue) se redujo de 137L a **66 líneas** al extraer el modal compartido de Loadout. Los archivos >400L corresponden a catálogos de datos/geometría ([`originsMapConfig.js`](../src/data/maps/origins/originsMapConfig.js) 456L, [`originsData.js`](../src/data/maps/origins/originsData.js) 442L con `ORIGINS_LOADOUT`, [`deMapConfig.js`](../src/data/maps/derEisendrache/deMapConfig.js) 432L), el lienzo declarativo SVG de 10 capas ([`MapSvgStage.vue`](../src/components/maps/shared/mapViewer/MapSvgStage.vue) 631L), el store central + validador/previsualizador `ATH1:` ([`useMapProgress.js`](../src/composables/useMapProgress.js) 806L) y la barra superior unificada ([`StickyMapHeader.vue`](../src/components/layout/StickyMapHeader.vue) 405L).

---

## 4. Referencias utilizadas y convención de planos (`public/maps/`)

- **Carpeta `reference/`:** **Eliminada en `v1.1.0`**. Ningún módulo referencia archivos legacy.
- **En `public/`:**
  1. [`public/favicon.svg`](../public/favicon.svg) (0.5 KB, emblema vectorial con rayo en `#ff6a00` / `#ffb347`).
  2. [`public/maps/.gitkeep`](../public/maps/.gitkeep): Directorio estándar para alojar planos cenitales estáticos (`*.webp`, `*.svg`, `*.png`) de nuevos mapas.
- **Resolución segura de `backgroundImage` con `BASE_URL`:** `TacticalMapViewer.vue` incluye `resolvePublicAssetUrl(rawPath)`, que respeta URLs absolutas (`https://`, `data:`, `blob:`) y antepone automáticamente `import.meta.env.BASE_URL` a rutas relativas (ej. `backgroundImage: 'maps/zetsubou.webp'`), garantizando carga correcta tanto en `npm run dev` (`/maps/...`) como en GitHub Pages (`/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/maps/...`).

---

## 5. Arquitectura de datos, Lazy Loading, contratos JSDoc y Sincronización URL

### Contratos Tipados Centrales ([`src/types/hub.js`](../src/types/hub.js))
Archivo JSDoc (`@typedef`) con cero costo en runtime que tipa todas las estructuras del Hub:
- **Núcleo y Cartografía (`v1.2.0`):** `MapTabConfig`, `MapDescriptor`, `MapCameraBox`, `MapLevel`, `MapCategoryGroup`, `MapCategory`, `MapShotTarget`, `MapMarker`, `MapGeometryLayer`, `TacticalMapConfig`, `SquadPlayer`, `MapProgressState` y `SyncPayload`.
- **Calidad de Vida y Transporte (`v1.3.0`):**
  - `LoadoutEntry` (`{ name, desc, mode?: 'Solo'|'Dúo'|'Solo / Dúo'|'Escuadra', badge? }`) y `MapLoadoutConfig` (`{ title?, subtitle?, classicGums, megaGums, priorityPerks, tacticalTips }`).
  - `SyncPreviewResult` (`{ valid, error?, mapId?, checkedCount, totalSteps, pct, playerCount, players, rawCode }`).

### Catálogo Ligero y División en 3 Módulos de Datos por Mapa
- **[`src/data/mapsRegistry.js`](../src/data/mapsRegistry.js):** Importa **únicamente** los manifiestos ligeros `*Meta.js` (`originsMeta.js`, `deMeta.js`) para mantener el Dashboard libre de chunks pesados.
- **Por cada mapa (`src/data/maps/<mapa>/`):**
  1. **`*Meta.js`**: Pestañas con iconos `markRaw(Icon)` de `@lucide/vue`, claves rastreadas, asignaciones y `defaultExtra`.
  2. **`*Data.js`**: Fases, pasos, solucionadores, guías y objeto tipado **`*_LOADOUT`** (`ORIGINS_LOADOUT`, `DE_LOADOUT`) para `GobbleGumLoadoutModal.vue`.
  3. **`*MapConfig.js`**: Geometría SVG 2D y marcadores porcentuales `0–100`.
- **Carga Asíncrona ([`src/views/MapDetailView.vue`](../src/views/MapDetailView.vue)):** `createAsyncMapView` (`defineAsyncComponent`) con paneles `MapChunkLoading` y `MapChunkError`.

### Gestión de Estado, Inspección Pura y Transporte URL (`useMapProgress.js` + `useUrlSyncImport.js`)
- **Persistencia intacta:** Claves `aether_hub_progress_<mapId>` y `aether_hub_last_map` en `localStorage`, con total retrocompatibilidad para códigos `ATH1:<mapId>:<base64>` y JSON crudo.
- **Validador puro compartido (`validateSyncCodePayload` en [`useMapProgress.js`](../src/composables/useMapProgress.js)):**
  - Verifica formato `ATH1:`/JSON, objeto plano, `v === 1`, coincidencia exacta de mapa (`m === expectedMapId`), entero `pc` (`1..4`), arreglo `pl` recortado (`<= 16` chars), arreglo `c` (`<= 64` chars), asignaciones `a` (`'p1'..'p4'|'all'`) y clonado recursivo `sanitizeSafeJsonNode(parsed.x)` contra *prototype pollution* (`__proto__`, `constructor`, `prototype`).
  - Alimenta tanto a **`previewProgressCode(rawCode)`** (100% libre de efectos secundarios; calcula `{ valid, error, mapId, checkedCount, totalSteps, pct, playerCount, players, rawCode }` sin tocar el estado ni `localStorage`) como a **`importProgressCode(rawInput)`** (mutación atómica).
  - **`buildSyncUrl(mapId, code)`:** Genera enlaces completos compatibles con Hash Router y subdirectorios de GitHub Pages (`${window.location.origin}${window.location.pathname}#/map/${mapId}?sync=${encodeURIComponent(code)}`).
- **Capa de Transporte Desacoplada ([`src/composables/useUrlSyncImport.js`](../src/composables/useUrlSyncImport.js) + [`IncomingSyncModal.vue`](../src/components/layout/IncomingSyncModal.vue)):**
  - Separada del store para permitir evolucionar en el futuro a salas sincronizadas en tiempo real sin reescribir componentes visuales.
  - Detecta `?sync=...` al abrir `/map/:id`, evalúa `previewProgressCode()` y despliega `IncomingSyncModal.vue` comparando cara a cara **Tu progreso local actual** vs. **Partida recibida en enlace** (o mostrando un aviso de error en español sin alterar datos locales si el enlace está truncado o pertenece a otro mapa).
  - **Limpieza obligatoria de URL:** Tanto al confirmar (`Sobrescribir y cargar partida`) como al descartar o cerrar un error, elimina `sync` mediante `router.replace({ path: route.path, query: cleanQuery })` para evitar re-aperturas al recargar la página.

### Pasos exactos requeridos hoy para agregar un mapa nuevo
1. Crear `src/data/maps/<nuevoMapa>/<mapa>Meta.js`, `<mapa>Data.js` (incluyendo `<MAPA>_LOADOUT`) y `<mapa>MapConfig.js` (usando `public/maps/` y `DEV: Coords` si aplica).
2. Crear `src/components/maps/<nuevoMapa>/<NuevoMapa>MapView.vue` pasando `:loadout="<MAPA>_LOADOUT"` a `<StickyMapHeader />` (lo que activa automáticamente Loadout, Sync por URL y Atajos `1`–`5`/`R`/`Esc`/`?`).
3. En [`src/data/mapsRegistry.js`](../src/data/mapsRegistry.js), importar solo `<mapa>Meta.js` y cambiar `status` a `'available'`.
4. En [`src/views/MapDetailView.vue`](../src/views/MapDetailView.vue), registrar la vista con `createAsyncMapView(() => import(...))`.

---

## 6. Dashboard (Home), Cabecera Táctica, Loadout y Atajos de Segundo Monitor

- **Dashboard Principal ([`src/views/HomeView.vue`](../src/views/HomeView.vue)):** Top HUD Strip BO3, Hero con 3 métricas reactivas, tarjeta de Despliegue Rápido (`lastSessionMap`), filtros por estado y grid de 6 mapas.
- **Cabecera Fija Unificada ([`src/components/layout/StickyMapHeader.vue`](../src/components/layout/StickyMapHeader.vue)):**
  - Integra navegación al Hub, barra global BO3, escuadra `1J–4J`, botón unificado **`Loadout / Chicles`** (`v-if="loadout"`), botón **`Sync`** (con enlace en 1 clic en [`SyncProgressModal.vue`](../src/components/layout/SyncProgressModal.vue)), botón discreto de escritorio **`Keyboard (?)`** (`hidden lg:inline-flex`), botón **`Reiniciar`** e indicadores numéricos sutiles `<kbd>1</kbd>..<kbd>5</kbd>` en las pestañas solo en escritorio (`hidden lg:inline-flex`).
- **Modal Compartido de Equipamiento ([`src/components/maps/shared/GobbleGumLoadoutModal.vue`](../src/components/maps/shared/GobbleGumLoadoutModal.vue)):**
  - Renderiza en grid 2x2 escaneable con tokens semánticos BO3: **Chicles Clásicos**, **Chicles Mega recomendados**, **Perks prioritarios (numerados 1–4)** y **Consejos tácticos** con píldoras diferenciadas para `Solo`, `Dúo` y `Solo / Dúo`.
- **Atajos de Teclado para Segundo Monitor ([`src/composables/useMapShortcuts.js`](../src/composables/useMapShortcuts.js) + [`KeyboardShortcutsModal.vue`](../src/components/layout/KeyboardShortcutsModal.vue)):**
  - Listener `keydown` con ciclo de vida limpio (`onMounted` / `onUnmounted`) que se inhibe automáticamente ante teclas modificadoras (`ctrlKey`, `metaKey`, `altKey`) o foco en campos editables (`INPUT`, `TEXTAREA`, `SELECT`, `isContentEditable`).
  - `1`–`5`: Cambia a la pestaña correspondiente del mapa activo (si no hay modales bloqueantes abiertos).
  - `R`: Ejecuta `resetView()` sobre la instancia activa de `TacticalMapViewer` registrada mediante `registerActiveMapViewer()`.
  - `Escape`: Cierra en orden de prioridad el modal o cajón abierto (`IncomingSync` → `Shortcuts` → `Loadout` → `Sync` → `Reset` → `PlayersDrawer`) y, si no hay ninguno abierto, ejecuta `clearSelection()` en el visor 2D para limpiar el pin seleccionado y el tooltip.
  - `?`: Alterna `KeyboardShortcutsModal.vue`.

---

## 7. Inventario de vistas, mapas tácticos y Modo Cartografía (`DEV: Coords`)

### Arquitectura Modular del Visor Topográfico 2D (`TacticalMapViewer` + `useSvgPanZoom`)
1. **[`src/composables/useSvgPanZoom.js`](../src/composables/useSvgPanZoom.js) (295 líneas):** Pointer Events unificados, matemática 1:1 de paneo, `onWheel` centrado en el cursor, *pinch-to-zoom* táctil (`100%`–`260%`), umbral anti-click de 5 px y exposición reactiva de `currentBox`.
2. **[`src/components/maps/shared/mapViewer/MapFilterBar.vue`](../src/components/maps/shared/mapViewer/MapFilterBar.vue) (182 líneas):** Selector de niveles, filtros de capa, `Mostrar Todo`, subgrupos cromáticos y botón **`DEV: Coords`** (`v-if="isDev"`).
3. **[`src/components/maps/shared/mapViewer/MapSvgStage.vue`](../src/components/maps/shared/mapViewer/MapSvgStage.vue) (631 líneas):** 10 capas SVG ordenadas, controles flotantes de zoom/reset, `clearHover()`, resaltado declarativo `isGeoHighlighted(item)` y HUD `DEV: Coords` (`import.meta.env.DEV`).
4. **[`src/components/maps/shared/mapViewer/MapMarkerPanel.vue`](../src/components/maps/shared/mapViewer/MapMarkerPanel.vue) (125 líneas):** Ficha del marcador activo, estado limpio de pin deseleccionado (`Escape`), check bidireccional e índice clicable de puntos en vista.
5. **[`src/components/maps/shared/TacticalMapViewer.vue`](../src/components/maps/shared/TacticalMapViewer.vue) (234 líneas):** Orquestador liviano con resolución `BASE_URL`, auto-salto de nivel y exposición/registro de `{ resetView, clearSelection }` para atajos de teclado.

### Mapas Activos (Chunks Asíncronos)
- **Origins ([`OriginsMapView.vue`](../src/components/maps/origins/OriginsMapView.vue)):** 5 pestañas (`Ruta Guiada`, `Setup & Armables`, `Bastones` con 4 solucionadores gráficos/Web Audio, `Pasos EE`, `Mapa & Guías` con 68 pines y 4 guías) + `ORIGINS_LOADOUT`.
- **Der Eisendrache ([`DerEisendracheMapView.vue`](../src/components/maps/derEisendrache/DerEisendracheMapView.vue)):** 5 pestañas (`Ruta & Pasos` 54 checks, `Arco Eléctrico`, `Herramientas Rápidas` con Caja Fuerte/Simón Dice/8 Wisps, `Jefe Final & Tips`, `Mapa & Guías` con 47 pines y 5 guías) + `DE_LOADOUT`.

---

## 8. Autodiagnóstico técnico y puntos de mejora detectados (Backlog Arquitectónico)

### Resueltos en `v1.1.0` (Fase 1 — Puntos 2, 4 y 5)
- ~~**Punto 2 — Tamaño monolítico de `TacticalMapViewer.vue` (880L), limitaciones táctiles/escala en el Pan y acoplamiento `robotsTank`:**~~ **[RESUELTO en `v1.1.0`]**
- ~~**Punto 4 — Archivos y constantes residuales (`reference/` y exports v1 en `originsData.js`):**~~ **[RESUELTO en `v1.1.0`]**
- ~~**Punto 5 — Valores hexadecimales arbitrarios del tema BO3 y duplicación en `[data-theme]`:**~~ **[RESUELTO en `v1.1.0`]**

### Resueltos en `v1.2.0` (Fase 2 — Puntos 1, 3 y 6)
- ~~**Punto 1 — Ausencia de Code-Splitting / Lazy Loading por mapa:**~~ **[RESUELTO en `v1.2.0`]**
- ~~**Punto 3 — Escalabilidad de autoría de mapas 2D (herramienta de coordenadas y planos base):**~~ **[RESUELTO en `v1.2.0`]**
- ~~**Punto 6 — Acoplamiento de iconos en cabecera, paquete `lucide-vue-next` deprecado y contratos/validación Sync:**~~ **[RESUELTO en `v1.2.0`]**

### Pendientes / Evolución Futura (Fase 4+)
- **Expansión de contenido (Nuevos Mapas BO3):** Implementar sobre la arquitectura lazy-loaded los módulos completos de *Zetsubou No Shima*, *Gorod Krovi*, *Revelations* y *Moon* (incluyendo sus `*_LOADOUT`, planos en `public/maps/` y solucionadores específicos).
- **Salas de escuadra en tiempo real (Opcional):** Aprovechar la separación entre `useUrlSyncImport.js` (transporte) y `useMapProgress.js` (store) para conectar un canal WebRTC/WebSocket opcional sin alterar los componentes de UI.
- **Tests unitarios automatizados (Vitest):** Añadir suite ligera sobre `previewProgressCode` / `importProgressCode`, `useMapShortcuts` y `useSvgPanZoom`.

---

## 9. Historial de Cambios Arquitectónicos (Changelog)

| Fecha | Versión / Commit | Resumen de cambios arquitectónicos |
| :--- | :--- | :--- |
| `2026-12-18` | `v1.0.0` (`e621bfe`) | **Línea base inicial desplegada en GitHub Pages:** Arquitectura Vue 3 + Vite + Tailwind CSS + Hash Router; store reactivo `useMapProgress` (1–4J, `localStorage`, sync `ATH1` Base64); estética HUD Black Ops 3 Naranja Táctico; visor `TacticalMapViewer.vue` con planos 2D multi-nivel; mapas completos **Origins** y **Der Eisendrache** + 4 mapas `coming-soon`. |
| `2026-12-18` | `v1.0.1` (Docs) | Creación de [`docs/ARCHITECTURE.md`](./ARCHITECTURE.md) como fuente de verdad viva (Vista 360°) del repositorio. |
| `2026-12-18` | `v1.1.0` (`2378f38`) | **Fase 1 — Refactorización del Visor 2D, Saneamiento y Tokens Semánticos:** (1) Creación de `useSvgPanZoom.js` con Pointer Events, paneo normalizado 1:1, wheel zoom al cursor, pinch-to-zoom a 2 dedos y umbral de arrastre de 5 px; (2) descomposición de `TacticalMapViewer.vue` (880L → 188L) en `MapFilterBar.vue`, `MapSvgStage.vue` y `MapMarkerPanel.vue`; (3) reemplazo del hardcode `robotsTank` por resaltado declarativo `highlightOnCategory` en `originsMapConfig.js`; (4) eliminación de la carpeta legacy `reference/` (~148 KB) y constantes huérfanas v1 en `originsData.js`; (5) armonización de variables CSS RGB (`--bo3-*`, `--map-subaccent-rgb`) y migración de templates `.vue` a tokens semánticos de Tailwind (`bo3`, `bo3-hover`, `bo3-light`). |
| `2026-12-19` | `v1.2.0` (`e778fc5`) | **Fase 2 — Lazy Loading por Mapa, `@lucide/vue`, Contratos JSDoc y `DEV: Coords`:** (1) Extracción de manifiestos ligeros `originsMeta.js` y `deMeta.js` para `mapsRegistry.js` + carga diferida `defineAsyncComponent` en `MapDetailView.vue` con estados HUD BO3 (reducción del chunk JS principal de `360.08 kB` a `149.58 kB`, -58.5%); (2) migración de `lucide-vue-next` a `@lucide/vue` (`^1.94.0`) y desacoplamiento de iconos tree-shakeable (`markRaw`) en `StickyMapHeader.vue`; (3) creación de contratos JSDoc en `src/types/hub.js` y blindaje atómico de `importProgressCode()` contra versiones/mapas incompatibles, tipos inválidos y *prototype pollution*; (4) modo desarrollador `DEV: Coords` (`import.meta.env.DEV`, eliminado en producción) con cálculo porcentual exacto bajo pan/zoom y copiado al portapapeles, más directorio `public/maps/` con resolución `import.meta.env.BASE_URL`. |
| `2026-12-22` | `v1.3.0` (Fase 3) | **Fase 3 — Loadout Compartido, Sincronización por URL y Atajos de Segundo Monitor:** (1) Creación de `GobbleGumLoadoutModal.vue` y contrato `MapLoadoutConfig` en `src/types/hub.js`, alimentado por `ORIGINS_LOADOUT` y `DE_LOADOUT` desde la cabecera unificada; (2) adición de `previewProgressCode()` (inspección pura sin efectos secundarios) y `buildSyncUrl()` en `useMapProgress.js`, botón de enlace en 1 clic en `SyncProgressModal.vue`, y capa de transporte desacoplada `useUrlSyncImport.js` + `IncomingSyncModal.vue` para enlaces `#/map/:id?sync=ATH1:...` con comparativa local vs. entrante y limpieza automática de query param; (3) implementación de `useMapShortcuts.js` (`1`–`5`, `R`, `Esc`, `?` con guardas de modificadores e inputs), `KeyboardShortcutsModal.vue` e indicadores `<kbd>` de escritorio en `StickyMapHeader.vue`, manteniendo el chunk inicial en `151.70 kB`. |
