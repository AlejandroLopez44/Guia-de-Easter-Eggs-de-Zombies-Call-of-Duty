<script setup>
import { computed } from 'vue'
import { useMapProgress } from '@/composables/useMapProgress'

const props = defineProps({
  mapId: {
    type: String,
    required: true
  },
  assignKey: {
    type: String,
    required: true
  },
  fallback: {
    type: String,
    default: 'all'
  },
  hideWhenSolo: {
    type: Boolean,
    default: false
  }
})

const { state, getAssignment, cycleAssignment } = useMapProgress(props.mapId)

const info = computed(() => getAssignment(props.assignKey, props.fallback))
const canCycle = computed(() => state.playerCount > 1)
</script>

<template>
  <button
    v-if="!hideWhenSolo || state.playerCount > 1"
    type="button"
    :disabled="!canCycle"
    :title="canCycle ? 'Clic para rotar jugador asignado' : 'Modo 1 jugador activo'"
    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide border transition shrink-0 select-none"
    :class="canCycle ? 'cursor-pointer hover:brightness-125 active:scale-95' : 'cursor-default opacity-85'"
    :style="{
      color: info.hex,
      borderColor: `${info.hex}55`,
      backgroundColor: `${info.hex}18`
    }"
    @click.stop="cycleAssignment(assignKey, fallback)"
  >
    <span class="w-1.5 h-1.5 rounded-full shrink-0" :style="{ backgroundColor: info.hex }" />
    <span class="truncate max-w-[105px]">{{ info.label }}</span>
  </button>
</template>
