<script setup>
import { computed } from 'vue'
import { DE_SYMBOLS } from '@/data/maps/derEisendrache/deData'

const props = defineProps({
  symbolId: {
    type: String,
    required: true
  },
  sizeClass: {
    type: String,
    default: 'w-6 h-6'
  }
})

const symbol = computed(() => DE_SYMBOLS.find(s => s.id === props.symbolId) || null)
</script>

<template>
  <svg
    v-if="symbol"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-for="(item, idx) in symbol.paths" :key="idx">
      <polygon v-if="item.tag === 'polygon'" v-bind="item.attrs" />
      <circle v-else-if="item.tag === 'circle'" v-bind="item.attrs" />
      <path v-else-if="item.tag === 'path'" v-bind="item.attrs" />
      <line v-else-if="item.tag === 'line'" v-bind="item.attrs" />
    </template>
  </svg>
</template>
