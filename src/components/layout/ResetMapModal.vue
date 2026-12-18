<script setup>
import { ref } from 'vue'
import { AlertTriangle } from 'lucide-vue-next'

defineProps({
  open: {
    type: Boolean,
    default: false
  },
  mapName: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['close', 'confirm'])
const keepPlayers = ref(true)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-md rounded-2xl tactical-panel border-rose-500/35 p-5 sm:p-6 space-y-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center text-rose-400 shrink-0">
            <AlertTriangle class="w-5 h-5" />
          </div>
          <div>
            <h3 class="text-base font-display font-bold text-white">
              ¿Reiniciar partida de {{ mapName }}?
            </h3>
            <p class="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
              Se desmarcarán todos los pasos, herramientas interactivas y puzzles de <strong>{{ mapName }}</strong>. El progreso de los demás mapas del Hub no se verá afectado.
            </p>
          </div>
        </div>

        <label class="flex items-center gap-2.5 p-2.5 rounded-xl bg-obsidian/80 border border-slate-800 cursor-pointer">
          <input
            v-model="keepPlayers"
            type="checkbox"
            class="w-4 h-4 rounded accent-emerald-500 cursor-pointer"
          />
          <span class="text-xs font-medium text-slate-300">Mantener configuración y nombres de jugadores</span>
        </label>

        <div class="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            @click="emit('close')"
          >
            Cancelar
          </button>
          <button
            type="button"
            class="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition active:scale-95"
            @click="emit('confirm', keepPlayers)"
          >
            Sí, reiniciar mapa
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
