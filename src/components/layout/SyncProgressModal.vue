<script setup>
import { ref, watch } from 'vue'
import { X, Copy, Check, Download, Upload, Share2 } from 'lucide-vue-next'
import { useMapProgress } from '@/composables/useMapProgress'

const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  mapId: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['close'])

const { mapMeta, exportProgressCode, importProgressCode } = useMapProgress(props.mapId)

const exportCode = ref('')
const importInput = ref('')
const copied = ref(false)
const feedback = ref(null)

watch(
  () => props.open,
  isOpen => {
    if (isOpen) {
      exportCode.value = exportProgressCode()
      importInput.value = ''
      copied.value = false
      feedback.value = null
    }
  }
)

async function handleCopy() {
  exportCode.value = exportProgressCode()
  try {
    await navigator.clipboard.writeText(exportCode.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch {
    feedback.value = { ok: false, text: 'Selecciona el código manualmente y pulsa Ctrl+C.' }
  }
}

function handleImport() {
  const res = importProgressCode(importInput.value)
  if (res.ok) {
    exportCode.value = exportProgressCode()
    feedback.value = { ok: true, text: 'Progreso sincronizado correctamente en esta terminal.' }
    setTimeout(() => {
      emit('close')
    }, 900)
  } else {
    feedback.value = { ok: false, text: res.error }
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-lg rounded-2xl tactical-panel-accent p-5 sm:p-6 space-y-5">
        <!-- Cabecera -->
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-slate-800">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent">
              <Share2 class="w-4 h-4" />
            </div>
            <div>
              <div class="text-[10px] font-mono uppercase tracking-widest text-accent">ENLACE TÁCTICO DÚO / PC</div>
              <h3 class="text-base font-display font-bold text-white">
                Sincronizar Progreso — {{ mapMeta?.name }}
              </h3>
            </div>
          </div>
          <button
            type="button"
            class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            @click="emit('close')"
          >
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Exportar -->
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <label class="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Upload class="w-3.5 h-3.5 text-accent" />
              1. Exportar tu estado actual
            </label>
            <span class="text-[11px] font-mono text-slate-400">Base64 / JSON compacto</span>
          </div>
          <p class="text-xs text-slate-400">
            Copia este código y envíaselo a tu compañero por Discord/WhatsApp o úsalo para continuar en otro navegador:
          </p>
          <div class="flex gap-2">
            <input
              type="text"
              readonly
              :value="exportCode"
              class="flex-1 px-3 py-2.5 rounded-xl bg-obsidian border border-slate-700/90 text-xs font-mono text-slate-200 focus:outline-none focus:border-accent"
              @focus="$event.target.select()"
            />
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition active:scale-95 shrink-0"
              :class="copied
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-accent/15 hover:bg-accent/25 border-accent/45 text-accent'"
              @click="handleCopy"
            >
              <Check v-if="copied" class="w-4 h-4" />
              <Copy v-else class="w-4 h-4" />
              <span>{{ copied ? '¡Copiado!' : 'Copiar' }}</span>
            </button>
          </div>
        </div>

        <!-- Importar -->
        <div class="space-y-2 pt-3 border-t border-slate-800/80">
          <label class="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Download class="w-3.5 h-3.5 text-accent" />
            2. Importar código de compañero
          </label>
          <textarea
            v-model="importInput"
            rows="3"
            placeholder="Pega aquí un código ATH1:... para cargar sus pasos, puzzles y jugadores"
            class="w-full px-3 py-2.5 rounded-xl bg-obsidian border border-slate-700/90 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent resize-none"
          />
          <div
            v-if="feedback"
            class="p-2.5 rounded-xl text-xs font-medium border"
            :class="feedback.ok
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-300'"
          >
            {{ feedback.text }}
          </div>
          <div class="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
              @click="emit('close')"
            >
              Cerrar
            </button>
            <button
              type="button"
              class="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition active:scale-95"
              @click="handleImport"
            >
              Importar y Aplicar
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
