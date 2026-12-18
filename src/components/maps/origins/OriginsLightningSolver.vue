<script setup>
import { computed, ref } from 'vue'
import { Volume2, VolumeX } from 'lucide-vue-next'
import {
  LIGHTNING_CHORDS,
  PIANO_KEY_FREQS,
  PIANO_BLACK_KEY_X,
  LIGHTNING_PANELS
} from '@/data/maps/origins/originsData'
import { useMapProgress } from '@/composables/useMapProgress'
import PlayerAssignBadge from '@/components/ui/PlayerAssignBadge.vue'

const { state, isChecked, toggleCheck } = useMapProgress('origins')

const manualFlashKey = ref(null)
let audioCtx = null

function ensureAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return null
  if (!audioCtx) audioCtx = new Ctx()
  if (audioCtx.state === 'suspended') audioCtx.resume()
  return audioCtx
}

function playFreqSequence(freqs) {
  if (state.extra.puzzles.lightningMuted) return
  try {
    const ctx = ensureAudioContext()
    if (!ctx) return
    const now = ctx.currentTime
    freqs.forEach((f, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(f, now + i * 0.14)
      gain.gain.setValueAtTime(0.001, now + i * 0.14)
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.14 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.75)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + i * 0.14)
      osc.stop(now + i * 0.14 + 0.8)
    })
  } catch {
    // ignore Web Audio block errors
  }
}

const activeChordKeys = computed(() => {
  const idx = state.extra.puzzles.lightningChord
  if (idx === null || idx === undefined) return []
  return LIGHTNING_CHORDS[idx]?.keys || []
})

function selectChord(chord) {
  state.extra.puzzles.lightningChord = chord.idx
  playFreqSequence(chord.freqs)
}

function tapSingleKey(keyNum) {
  manualFlashKey.value = keyNum
  setTimeout(() => {
    if (manualFlashKey.value === keyNum) manualFlashKey.value = null
  }, 320)
  const freq = PIANO_KEY_FREQS[keyNum]
  if (freq) playFreqSequence([freq])
}

function toggleMute() {
  state.extra.puzzles.lightningMuted = !state.extra.puzzles.lightningMuted
}
</script>

<template>
  <div class="rounded-2xl tactical-panel p-4 sm:p-5 space-y-5" style="border-color: rgba(168, 85, 247, 0.42)">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="text-base sm:text-lg font-display font-bold uppercase text-[#a855f7]">
          ⚡ Piano Interactivo & 7 Paneles Eléctricos
        </h3>
        <p class="text-xs text-slate-300 mt-0.5">
          Espera a que desaparezca el brillo morado entre cada acorde; el orden dentro del trío no importa.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-obsidian border border-slate-700 text-slate-300 hover:text-white transition"
          @click="toggleMute"
        >
          <VolumeX v-if="state.extra.puzzles.lightningMuted" class="w-3.5 h-3.5 text-rose-400" />
          <Volume2 v-else class="w-3.5 h-3.5 text-[#c084fc]" />
          <span>{{ state.extra.puzzles.lightningMuted ? 'Audio Off' : 'Audio On' }}</span>
        </button>
        <PlayerAssignBadge map-id="origins" assign-key="staff_lightning" />
      </div>
    </div>

    <!-- Piano SVG + Botones de Acorde -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
      <div class="lg:col-span-5 space-y-2.5">
        <button
          v-for="chord in LIGHTNING_CHORDS"
          :key="chord.idx"
          type="button"
          class="w-full p-3.5 rounded-xl border text-left flex items-center justify-between transition active:scale-98"
          :class="state.extra.puzzles.lightningChord === chord.idx
            ? 'bg-[#a855f7]/20 border-[#a855f7] text-white shadow-lg shadow-[#a855f7]/20'
            : 'bg-obsidian/80 border-slate-800 hover:border-[#a855f7]/50 text-slate-300'"
          @click="selectChord(chord)"
        >
          <div>
            <div class="text-sm font-bold">{{ chord.name }}</div>
            <div class="text-[11px] font-mono text-slate-400">{{ chord.notes }}</div>
          </div>
          <span class="px-2.5 py-1 rounded-lg text-xs font-mono font-extrabold bg-[#a855f7]/20 text-[#d8b4fe] border border-[#a855f7]/45">
            Teclas {{ chord.keys.join(' - ') }}
          </span>
        </button>
      </div>

      <!-- SVG Piano Realista (7 teclas blancas interactivas + 5 negras) -->
      <div class="lg:col-span-7 rounded-2xl bg-obsidian/95 border border-slate-800 p-4 flex flex-col items-center">
        <svg viewBox="0 0 350 152" class="w-full max-w-md select-none">
          <g
            v-for="(k, i) in [1, 2, 3, 4, 5, 6, 7]"
            :key="k"
            class="cursor-pointer"
            @click="tapSingleKey(k)"
          >
            <rect
              :x="i * 50 + 2"
              y="4"
              width="46"
              height="144"
              rx="6"
              :fill="activeChordKeys.includes(k) || manualFlashKey === k ? '#a855f7' : '#e2e8f0'"
              :stroke="activeChordKeys.includes(k) || manualFlashKey === k ? '#f3e8ff' : '#475569'"
              stroke-width="2"
            />
            <text
              :x="i * 50 + 25"
              y="132"
              text-anchor="middle"
              font-size="16"
              font-weight="800"
              class="font-mono"
              :fill="activeChordKeys.includes(k) || manualFlashKey === k ? '#ffffff' : '#0f172a'"
            >
              {{ k }}
            </text>
          </g>

          <!-- 5 Teclas Negras decorativas (posiciones reales: entre 1-2, 2-3, 4-5, 5-6, 6-7) -->
          <rect
            v-for="bx in PIANO_BLACK_KEY_X"
            :key="bx"
            :x="bx"
            y="4"
            width="30"
            height="84"
            rx="4"
            fill="#090b0f"
            stroke="#334155"
            stroke-width="1.5"
            class="pointer-events-none"
          />
        </svg>
        <span class="text-[11px] font-mono text-slate-500 mt-2">
          Toca un acorde a la izquierda o cualquier tecla blanca (1–7) para escucharla
        </span>
      </div>
    </div>

    <!-- 7 Paneles Eléctricos -->
    <div class="pt-3 border-t border-slate-800/90">
      <h4 class="text-xs font-display font-bold uppercase tracking-wider text-[#a855f7] mb-3">
        Paso Exterior: Girar los 7 Paneles Eléctricos hasta que dejen de echar chispas
      </h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <button
          v-for="panel in LIGHTNING_PANELS"
          :key="panel.id"
          type="button"
          class="p-3 rounded-xl border text-left flex items-center gap-3 transition active:scale-95"
          :class="isChecked(panel.id)
            ? 'bg-emerald-500/10 border-emerald-500/40 opacity-80'
            : 'bg-obsidian/80 border-slate-800 hover:border-[#a855f7]/50'"
          @click="toggleCheck(panel.id)"
        >
          <!-- Brújula SVG -->
          <svg viewBox="0 0 40 40" class="w-10 h-10 shrink-0">
            <circle
              cx="20"
              cy="20"
              r="18"
              fill="#090b0f"
              :stroke="isChecked(panel.id) ? '#10b981' : '#a855f7'"
              stroke-width="2"
            />
            <g :transform="`rotate(${panel.angle} 20 20)`">
              <line
                x1="20"
                y1="28"
                x2="20"
                y2="9"
                :stroke="isChecked(panel.id) ? '#10b981' : '#e9d5ff'"
                stroke-width="3"
                stroke-linecap="round"
              />
              <polygon
                points="20,5 15,13 25,13"
                :fill="isChecked(panel.id) ? '#10b981' : '#a855f7'"
              />
            </g>
          </svg>

          <div class="min-w-0">
            <div
              class="text-xs font-bold truncate"
              :class="isChecked(panel.id) ? 'step-done-text' : 'text-white'"
            >
              {{ panel.name }}
            </div>
            <div class="text-[11px] font-mono font-extrabold text-[#c084fc] mt-0.5">
              {{ panel.arrow }} {{ panel.dir }} ({{ panel.clock }})
            </div>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>
