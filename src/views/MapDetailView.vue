<script setup>
import { computed, watch, defineAsyncComponent, defineComponent, h } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, Lock, AlertTriangle, RotateCcw, Radio } from '@lucide/vue'
import { getMapById } from '@/data/mapsRegistry'
import { setLastActiveMap } from '@/composables/useMapProgress'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const mapMeta = computed(() => getMapById(props.id))

watch(
  () => props.id,
  newId => {
    setLastActiveMap(newId)
  },
  { immediate: true }
)

const MapChunkLoading = defineComponent({
  name: 'MapChunkLoading',
  setup() {
    return () =>
      h('div', { class: 'min-h-screen flex items-center justify-center p-6' }, [
        h('div', { class: 'max-w-sm w-full rounded-2xl tactical-panel-accent p-6 text-center space-y-3' }, [
          h('div', { class: 'w-11 h-11 rounded-2xl bg-bo3/15 border border-bo3/50 flex items-center justify-center text-bo3-hover mx-auto animate-pulse' }, [
            h(Radio, { class: 'w-5 h-5' })
          ]),
          h('div', { class: 'text-[11px] font-mono uppercase tracking-widest text-bo3-light' }, 'DESENCRIPTANDO EXPEDIENTE 935...'),
          h('p', { class: 'text-xs text-neutral-400' }, 'Cargando módulo táctico, solucionadores y cartografía 2D.')
        ])
      ])
  }
})

const MapChunkError = defineComponent({
  name: 'MapChunkError',
  props: {
    error: { type: Object, default: null },
    retry: { type: Function, default: null }
  },
  setup(errProps) {
    return () =>
      h('div', { class: 'min-h-screen flex items-center justify-center p-6' }, [
        h('div', { class: 'max-w-md w-full rounded-2xl tactical-panel-accent p-6 text-center space-y-4' }, [
          h('div', { class: 'w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-300 mx-auto' }, [
            h(AlertTriangle, { class: 'w-6 h-6' })
          ]),
          h('div', [
            h('div', { class: 'text-xs font-mono uppercase tracking-widest text-rose-300' }, 'ERROR DE TRANSMISIÓN TÁCTICA'),
            h('h2', { class: 'text-lg font-display font-bold text-white uppercase mt-1' }, 'No se pudo cargar el módulo del mapa'),
            h('p', { class: 'text-xs text-neutral-400 mt-1.5 leading-relaxed' }, errProps.error?.message || 'Verifica tu conexión o recarga el expediente táctico.')
          ]),
          h('div', { class: 'flex flex-wrap items-center justify-center gap-2' }, [
            errProps.retry
              ? h(
                  'button',
                  {
                    type: 'button',
                    onClick: () => errProps.retry(),
                    class: 'bo3-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-display uppercase tracking-wider transition'
                  },
                  [h(RotateCcw, { class: 'w-3.5 h-3.5' }), h('span', 'Reintentar')]
                )
              : null,
            h(
              RouterLink,
              {
                to: '/',
                class: 'inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-display uppercase tracking-wider bg-bunker hover:bg-bunkerHover text-neutral-300 border border-white/10 transition'
              },
              () => [h(ArrowLeft, { class: 'w-3.5 h-3.5 text-bo3-hover' }), h('span', 'Volver al Hub')]
            )
          ])
        ])
      ])
  }
})

function createAsyncMapView(loader) {
  return defineAsyncComponent({
    loader,
    loadingComponent: MapChunkLoading,
    errorComponent: MapChunkError,
    delay: 80,
    timeout: 20000
  })
}

const mapViewComponents = {
  origins: createAsyncMapView(() => import('@/components/maps/origins/OriginsMapView.vue')),
  'der-eisendrache': createAsyncMapView(() => import('@/components/maps/derEisendrache/DerEisendracheMapView.vue'))
}

const activeMapComponent = computed(() => mapViewComponents[props.id] || null)
</script>

<template>
  <component
    :is="activeMapComponent"
    v-if="mapMeta && mapMeta.status === 'available' && activeMapComponent"
    :key="id"
  />

  <!-- Fallback para mapas Próximamente o IDs no disponibles -->
  <div v-else class="min-h-screen flex items-center justify-center p-6">
    <div class="max-w-md w-full rounded-2xl tactical-panel-accent p-6 text-center space-y-4">
      <div class="w-12 h-12 rounded-2xl bg-bunker border border-bo3/40 flex items-center justify-center text-bo3-hover mx-auto">
        <Lock class="w-6 h-6" />
      </div>
      <div>
        <div class="text-xs font-mono uppercase tracking-widest text-bo3-light">ARCHIVO 935 CLASIFICADO</div>
        <h1 class="text-xl font-display font-bold text-white uppercase mt-1">
          {{ mapMeta ? mapMeta.name : 'Mapa no encontrado' }}
        </h1>
        <p class="text-xs sm:text-sm text-neutral-400 mt-1.5 leading-relaxed">
          {{ mapMeta
            ? 'Este expediente táctico está registrado en la arquitectura del Hub y estará operativo en una próxima actualización.'
            : 'El identificador de mapa solicitado no existe en el registro central.' }}
        </p>
      </div>
      <RouterLink
        to="/"
        class="bo3-btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-display uppercase tracking-wider transition"
      >
        <ArrowLeft class="w-4 h-4" />
        <span>Volver al Hub de Mapas</span>
      </RouterLink>
    </div>
  </div>
</template>
