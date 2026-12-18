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

La arquitectura está orientada a datos para que incorporar un nuevo mapa (por ejemplo, `zetsubou-no-shima`) tome solo 4 pasos:

1. **Crear los datos del mapa:**
   Añade `src/data/maps/zetsubou/znsData.js` definiendo sus pestañas (`ZNS_TABS`), claves rastreadas (`ZNS_TRACKED_KEYS`), pasos, armables y estado inicial (`ZNS_DEFAULT_EXTRA_STATE`).
2. **Crear sus componentes modulares:**
   Crea la carpeta `src/components/maps/zetsubou/` con su vista orquestadora `ZetsubouMapView.vue` (usando `<StickyMapHeader map-id="zetsubou-no-shima" />` y `useMapProgress('zetsubou-no-shima')`) junto a sus herramientas específicas.
3. **Activar el mapa en el registro central:**
   En `src/data/mapsRegistry.js`, cambia `status: 'coming-soon'` a `status: 'available'` en la entrada del mapa y conecta `tabs`, `trackedKeys`, `globalKeys` y `defaultExtra` (puedes añadir también su bloque `[data-theme="zetsubou"]` en `src/assets/main.css`).
4. **Conectar la vista en el cargador dinámico:**
   Registra `ZetsubouMapView` en el diccionario `mapViewComponents` dentro de `src/views/MapDetailView.vue`. ¡El Hub, las barras de progreso, el selector de 1–4 jugadores, el guardado en `localStorage` y la sincronización Base64 funcionarán automáticamente!
