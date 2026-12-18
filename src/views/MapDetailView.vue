<script setup>
import { computed, watch } from 'vue'
import { ArrowLeft, Lock } from 'lucide-vue-next'
import { getMapById } from '@/data/mapsRegistry'
import { setLastActiveMap } from '@/composables/useMapProgress'
import OriginsMapView from '@/components/maps/origins/OriginsMapView.vue'
import DerEisendracheMapView from '@/components/maps/derEisendrache/DerEisendracheMapView.vue'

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

const mapViewComponents = {
  origins: OriginsMapView,
  'der-eisendrache': DerEisendracheMapView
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
      <div class="w-12 h-12 rounded-2xl bg-bunker border border-[#ff6a00]/40 flex items-center justify-center text-[#ff8c1a] mx-auto">
        <Lock class="w-6 h-6" />
      </div>
      <div>
        <div class="text-xs font-mono uppercase tracking-widest text-[#ffb347]">ARCHIVO 935 CLASIFICADO</div>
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
