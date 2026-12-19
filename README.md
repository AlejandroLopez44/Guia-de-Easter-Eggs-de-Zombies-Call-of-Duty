# ⚡ Aether Tactical Hub — BO3 Zombies Easter Egg Terminal

**Aether Tactical Hub** es una aplicación web táctica construida en **Vue 3 + Vite + Tailwind CSS** para rastrear pasos, coordinar escuadras de **1 a 4 jugadores** y resolver puzzles de Easter Eggs de *Call of Duty: Black Ops 3 Zombies* en tiempo real (optimizada para leerse de un vistazo en un segundo monitor en PC y 100% responsive en móvil).

---

## ✨ Características Principales

- **Estética Grupo 935 & Kronorium:** Alto contraste sobre fondos carbón/obsidiana (`#090b0f`, `#11151d`), tipografía táctica (*Chakra Petch* + *Inter* + *JetBrains Mono*) y **temas dinámicos mediante variables CSS** que cambian automáticamente según el mapa activo.
- **Cabecera Fija (Sticky Command Bar):** Siempre visible al hacer scroll con botón de retorno al Hub, progreso global en vivo, configuración de **1 a 4 jugadores con nombres editables**, pestañas con contadores por sección, **sincronización Dúo/PC (Exportar / Importar código Base64/JSON)** y reinicio aislado por mapa.
- **Mapas Operativos al 100%:**
  - **Origins (*Little Lost Girl*):** Ruta cronológica optimizada con deep-links, generadores 1–6, armables, cajas de almas, G-Strikes, conversor gráfico Base 3 → Base 4 (Hielo), Piano interactivo con síntesis **Web Audio API** + 7 brújulas de paneles (Rayo), plano SVG animado de antorchas en la Iglesia (Fuego), diagramas de Viento, anillos de Excavación y **Mapa Táctico SVG interactivo con 5 capas y 23 puntos**.
  - **Der Eisendrache (*My Brother's Keeper*):** Ruta completa de 7 fases (54 pasos) con filtro *Solo pendientes*, guía visual de hogueras y urnas del **Arco del Relámpago**, **Anotador de Caja Fuerte**, **Simón Dice interactivo (4 pantallas)**, **Tablero de 8 puntos de Wisps** con reinicio para el Viaje #2 y guía de Arena del Guardián + GobbleGums.
- **Arquitectura Escalable:** Registro centralizado preparado con tarjetas *Próximamente* (*Zetsubou No Shima*, *Gorod Krovi*, *Revelations* y *Moon*).

---

## 🚀 Desarrollo en Local

Requisitos: **Node.js 20+** y **npm**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo en http://localhost:5173/
npm run dev

# 3. Generar compilación de producción en ./dist
npm run build

# 4. Previsualizar el build de producción
npm run preview
```

---

## 🌐 Cómo Activar el Despliegue Automático en GitHub Pages

El repositorio ya incluye:
- `createWebHashHistory()` en Vue Router para evitar errores `404` al recargar rutas en GitHub Pages.
- `base: '/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/'` configurado automáticamente para producción en `vite.config.js`.
- Workflow oficial en `.github/workflows/deploy.yml`.

Pasos para publicarlo en GitHub:
1. Sube tus cambios a la rama `main` en GitHub (`git push origin main`).
2. En tu repositorio de GitHub, entra en **Settings → Pages**.
3. En la sección **Build and deployment → Source**, selecciona **GitHub Actions**.
4. Cada `push` a `main` compilará y desplegará automáticamente la aplicación en:
   `https://<tu-usuario>.github.io/Guia-de-Easter-Eggs-de-Zombies-Call-of-Duty/`

---

## 🧩 Guía Rápida: Cómo Agregar un Nuevo Mapa al Hub

La arquitectura modular con **Code-Splitting por mapa** (`v1.2.0`) permite incorporar un mapa nuevo (por ejemplo, `zetsubou-no-shima`) en 4 pasos sin inflar el bundle inicial del Hub:

1. **Crear el manifiesto ligero y los datos del mapa (`src/data/maps/zetsubou/`):**
   - `znsMeta.js`: Define únicamente metadatos ligeros para el Hub y la cabecera (`ZNS_TABS` con iconos tree-shakeable `markRaw(Icon)` de `@lucide/vue`, `ZNS_TRACKED_KEYS`, `ZNS_GLOBAL_KEYS`, `ZNS_DEFAULT_ASSIGNMENTS` y `ZNS_DEFAULT_EXTRA_STATE`).
   - `znsData.js` y `znsMapConfig.js`: Define fases, pasos, solucionadores y el plano 2D tipado con JSDoc (`@type {import('@/types/hub').TacticalMapConfig}`).
   - **Cartografía rápida (`public/maps/` + `DEV: Coords`):** Si usas un plano base cenital, colócalo en `public/maps/zetsubou.webp` y declara `backgroundImage: 'maps/zetsubou.webp'` (resuelto automáticamente con `import.meta.env.BASE_URL` en local y GitHub Pages). Ejecuta `npm run dev` y activa el botón **`DEV: Coords`** en la barra del mapa para ver coordenadas `(x%, y%)` en vivo (incluso con zoom/pan) y copiar `{ x: XX.X, y: YY.Y }` al portapapeles con un clic.
2. **Crear sus componentes modulares (`src/components/maps/zetsubou/`):**
   Construye `ZetsubouMapView.vue` (montando `<StickyMapHeader map-id="zetsubou-no-shima" />` y `useMapProgress('zetsubou-no-shima')`) junto a sus herramientas interactivas y `<TacticalMapViewer />`.
3. **Activar el manifiesto ligero en el registro central:**
   En `src/data/mapsRegistry.js`, importa solo `znsMeta.js` (nunca `*Data.js` ni `*MapConfig.js`), cambia `status: 'coming-soon'` a `'available'` y enlaza `tabs`, `totalSteps`, `trackedKeys`, `globalKeys` y `defaultExtra`.
4. **Registrar la vista con Lazy Loading (`defineAsyncComponent`):**
   En `src/views/MapDetailView.vue`, añade la entrada en `mapViewComponents` usando `createAsyncMapView(() => import('@/components/maps/zetsubou/ZetsubouMapView.vue'))`. Vite generará un chunk independiente bajo demanda, mientras el Hub, el progreso en `localStorage`, la escuadra de 1–4 jugadores y la sincronización `ATH1:` funcionarán de inmediato.
