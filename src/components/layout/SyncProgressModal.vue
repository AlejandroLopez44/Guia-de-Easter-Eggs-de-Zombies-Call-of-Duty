<script setup>
import { ref, watch } from 'vue'
import { X, Copy, Check, Download, Upload, Share2, Link2 } from '@lucide/vue'
import { useMapProgress, buildSyncUrl } from '@/composables/useMapProgress'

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
const linkCopied = ref(false)
const feedback = ref(null)

watch(
  () => props.open,
  isOpen => {
    if (isOpen) {
      exportCode.value = exportProgressCode()
      importInput.value = ''
      copied.value = false
      linkCopied.value = false
      feedback.value = null
    }
  }
)

async function handleCopyCode() {
  exportCode.value = exportProgressCode()
  try {
    await navigator.clipboard.writeText(exportCode.value)
    copied.value = true
    setTimeout(() => { copied.value = false }, 2200)
  } catch {
    feedback.value = { ok: false, text: 'Selecciona el código manualmente y pulsa Ctrl+C.' }
  }
}

async function handleCopySyncLink() {
  exportCode.value = exportProgressCode()
  const url = buildSyncUrl(props.mapId, exportCode.value)
  try {
    await navigator.clipboard.writeText(url)
    linkCopied.value = true
    setTimeout(() => { linkCopied.value = false }, 2400)
  } catch {
    feedback.value = { ok: false, text: 'No se pudo copiar el enlace automáticamente en este navegador.' }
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
        <div class="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div class="flex items-center gap-2.5">
            <div class="w-9 h-9 rounded-xl bg-bo3/15 border border-bo3/45 flex items-center justify-center text-bo3-hover">
              <Share2 class="w-4 h-4" />
            </div>
            <div>
              <div class="text-[10px] font-mono uppercase tracking-widest text-bo3-light">ENLACE TÁCTICO DÚO / PC</div>
              <h3 class="text-base font-display font-bold text-white uppercase">
                Sincronizar Progreso — {{ mapMeta?.name }}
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

        <!-- Exportar (Enlace 1 clic + Código ATH1) -->
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <label class="text-xs font-bold uppercase tracking-wider text-neutral-200 flex items-center gap-1.5">
              <Upload class="w-3.5 h-3.5 text-bo3-hover" />
              <span>1. Compartir tu partida actual</span>
            </label>
            <span class="text-[11px] font-mono text-neutral-400">URL directa o ATH1</span>
          </div>

          <!-- Botón destacado: Copiar enlace directo con ?sync= -->
          <button
            type="button"
            class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-display font-bold uppercase tracking-wider border flex items-center justify-center gap-2 transition active:scale-[0.99]"
            :class="linkCopied
              ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
              : 'bo3-btn-primary'"
            @click="handleCopySyncLink"
          >
            <Check v-if="linkCopied" class="w-4 h-4" />
            <Link2 v-else class="w-4 h-4" />
            <span>{{ linkCopied ? '¡Enlace copiado al portapapeles!' : 'Copiar enlace de partida (1 clic)' }}</span>
          </button>

          <p class="text-xs text-neutral-400">
            Al abrir el enlace en Discord/WhatsApp se mostrará una vista previa antes de sobrescribir. También puedes copiar el código corto <code class="text-bo3-light">ATH1:</code>:
          </p>

          <div class="flex gap-2">
            <input
              type="text"
              readonly
              :value="exportCode"
              class="flex-1 px-3 py-2.5 rounded-xl bg-obsidian border border-white/15 text-xs font-mono text-neutral-200 focus:outline-none focus:border-bo3"
              @focus="$event.target.select()"
            />
            <button
              type="button"
              class="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition active:scale-95 shrink-0"
              :class="copied
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                : 'bg-bo3/15 hover:bg-bo3/25 border-bo3/45 text-bo3-light'"
              @click="handleCopyCode"
            >
              <Check v-if="copied" class="w-4 h-4" />
              <Copy v-else class="w-4 h-4" />
              <span>{{ copied ? '¡Copiado!' : 'Copiar' }}</span>
            </button>
          </div>
        </div>

        <!-- Importar Manualmente -->
        <div class="space-y-2 pt-3 border-t border-white/10">
          <label class="text-xs font-bold uppercase tracking-wider text-neutral-200 flex items-center gap-1.5">
            <Download class="w-3.5 h-3.5 text-bo3-hover" />
            <span>2. Pegar código ATH1 o JSON manualmente</span>
          </label>
          <textarea
            v-model="importInput"
            rows="3"
            placeholder="Pega aquí un código ATH1:... para cargar sus pasos, puzzles y jugadores"
            class="w-full px-3 py-2.5 rounded-xl bg-obsidian border border-white/15 text-xs font-mono text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:border-bo3 resize-none"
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
              class="px-4 py-2 rounded-xl text-xs font-semibold bg-bunker hover:bg-bunkerHover text-neutral-200 border border-white/10 transition"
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
