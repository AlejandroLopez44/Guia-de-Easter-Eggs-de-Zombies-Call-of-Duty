<script setup>
import { X, Keyboard } from '@lucide/vue'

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

const emit = defineEmits(['close'])

const SHORTCUT_ITEMS = [
  {
    keys: ['1', '–', '5'],
    title: 'Cambiar de pestaña al instante',
    desc: 'Salta directamente entre las pestañas principales del mapa activo.'
  },
  {
    keys: ['R'],
    title: 'Restablecer vista del Mapa Táctico 2D',
    desc: 'Centra el plano y devuelve el zoom al 100% cuando estás en la pestaña del visor 2D.'
  },
  {
    keys: ['Esc'],
    title: 'Cerrar ventana o deseleccionar pin',
    desc: 'Cierra cualquier modal/panel abierto o limpia el pin y tooltip activos del mapa.'
  },
  {
    keys: ['?'],
    title: 'Alternar guía de atajos',
    desc: 'Abre o cierra este panel rápido en cualquier momento.'
  }
]
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-md rounded-2xl tactical-panel-accent p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-bo3/15 border border-bo3/50 flex items-center justify-center text-bo3-hover">
              <Keyboard class="w-4 h-4" />
            </div>
            <div>
              <div class="text-[10px] font-mono uppercase tracking-widest text-bo3-light">
                SEGUNDO MONITOR // {{ mapName || 'TERMINAL BO3' }}
              </div>
              <h3 class="text-base font-display font-bold uppercase text-white">
                Atajos de Teclado
              </h3>
            </div>
          </div>

          <button
            type="button"
            title="Cerrar (Esc)"
            class="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition"
            @click="emit('close')"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <ul class="space-y-2.5">
          <li
            v-for="item in SHORTCUT_ITEMS"
            :key="item.title"
            class="rounded-xl bg-obsidian/90 border border-white/10 p-3 flex items-start justify-between gap-3"
          >
            <div class="min-w-0 space-y-0.5">
              <div class="text-xs sm:text-sm font-bold text-white">{{ item.title }}</div>
              <p class="text-xs text-neutral-400 leading-relaxed">{{ item.desc }}</p>
            </div>

            <div class="flex items-center gap-1 shrink-0 pt-0.5">
              <template v-for="(k, idx) in item.keys" :key="`${item.title}-${idx}`">
                <span v-if="k === '–'" class="text-xs font-mono text-neutral-500">–</span>
                <kbd
                  v-else
                  class="px-2 py-1 rounded-lg bg-bunker border border-bo3/45 text-[11px] font-mono font-bold text-bo3-light shadow-inner"
                >
                  {{ k }}
                </kbd>
              </template>
            </div>
          </li>
        </ul>

        <div class="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
          <span class="text-[11px] text-neutral-500">
            Se desactivan automáticamente al escribir nombres o códigos.
          </span>
          <button
            type="button"
            class="px-3.5 py-1.5 rounded-xl text-xs font-display font-bold uppercase tracking-wider bg-bunker hover:bg-bunkerHover text-neutral-200 border border-white/10 hover:border-bo3/45 transition"
            @click="emit('close')"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
