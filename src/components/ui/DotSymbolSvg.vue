<script setup>
import { computed } from 'vue'

const props = defineProps({
  tokens: {
    type: Array,
    required: true
  },
  color: {
    type: String,
    default: '#38bdf8'
  },
  size: {
    type: Number,
    default: 44
  }
})

const colWidth = 18

const totalW = computed(() => Math.max(28, props.tokens.length * colWidth + 8))
const startX = computed(() => (totalW.value - (props.tokens.length - 1) * colWidth) / 2)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    :viewBox="`0 0 ${totalW} 44`"
    class="mx-auto overflow-visible select-none"
    aria-hidden="true"
  >
    <template v-for="(t, idx) in tokens" :key="idx">
      <!-- 0: Círculo vacío ○ -->
      <circle
        v-if="t === 0"
        :cx="startX + idx * colWidth"
        cy="22"
        r="5.5"
        fill="none"
        :stroke="color"
        stroke-width="2.4"
      />
      <!-- 1: Punto sólido ● -->
      <circle
        v-else-if="t === 1"
        :cx="startX + idx * colWidth"
        cy="22"
        r="5"
        :fill="color"
      />
      <!-- 2: Dos puntos verticales : -->
      <g v-else-if="t === 2">
        <circle :cx="startX + idx * colWidth" cy="15" r="4" :fill="color" />
        <circle :cx="startX + idx * colWidth" cy="29" r="4" :fill="color" />
      </g>
      <!-- 3: Tres puntos verticales ⋮ -->
      <g v-else-if="t === 3">
        <circle :cx="startX + idx * colWidth" cy="10" r="3.6" :fill="color" />
        <circle :cx="startX + idx * colWidth" cy="22" r="3.6" :fill="color" />
        <circle :cx="startX + idx * colWidth" cy="34" r="3.6" :fill="color" />
      </g>
    </template>
  </svg>
</template>
