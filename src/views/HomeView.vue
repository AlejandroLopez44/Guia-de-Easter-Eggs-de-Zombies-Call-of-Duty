<script setup>
import { ref, computed } from 'vue'
import {
  Zap,
  Trophy,
  Play,
  Users,
  Shield,
  Lock,
  ChevronRight,
  Radio,
  Crosshair
} from 'lucide-vue-next'
import { useHubOverview } from '@/composables/useMapProgress'

const { mapCardsSummary, stats, lastSessionMap } = useHubOverview()

const activeFilter = ref('all')

const filterOptions = computed(() => [
  { id: 'all', label: 'Todos', count: mapCardsSummary.value.length },
  { id: 'available', label: 'Disponibles', count: mapCardsSummary.value.filter(m => m.status === 'available').length },
  { id: 'coming-soon', label: 'Próximamente', count: mapCardsSummary.value.filter(m => m.status === 'coming-soon').length }
])

const filteredMaps = computed(() => {
  if (activeFilter.value === 'all') return mapCardsSummary.value
  return mapCardsSummary.value.filter(m => m.status === activeFilter.value)
})

function difficultyColor(level) {
  if (level.includes('Extrema') || level.includes('Muy Alta')) {
    return 'bg-rose-500/15 text-rose-300 border-rose-500/35'
  }
  if (level.includes('Alta')) {
    return 'bg-[#ff6a00]/15 text-[#ffb347] border-[#ff6a00]/40'
  }
  return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Barra superior HUD oficial estilo Black Ops 3 -->
    <div class="border-b border-white/10 bg-[#050608]/95 backdrop-blur-md">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div class="flex items-center gap-2 text-[#ffb347]">
          <Radio class="w-3.5 h-3.5 animate-pulse text-[#ff6a00]" />
          <span class="tracking-widest uppercase font-bold">CALL OF DUTY: BLACK OPS III // ZOMBIES TACTICAL HUD</span>
        </div>
        <div class="flex items-center gap-3 text-neutral-400">
          <span class="hidden sm:inline">GRUPO 935 • ARCHIVO KRONORIUM</span>
          <span class="px-2 py-0.5 rounded bg-[#ff6a00]/15 text-[#ffb347] border border-[#ff6a00]/45 font-bold">
            HUD v2.0
          </span>
        </div>
      </div>
    </div>

    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 space-y-8">
      <!-- HERO TÁCTICO COMPACTO ESTILO MENÚ BO3 -->
      <section class="rounded-2xl tactical-panel-accent p-5 sm:p-7 relative overflow-hidden">
        <!-- Franja naranja superior estilo menú BO3 -->
        <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#ff6a00] via-[#ff8c1a] to-transparent" />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <!-- Identidad y Resumen Global -->
          <div class="lg:col-span-7 space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#ff6a00]/15 border border-[#ff6a00]/45 text-[#ffb347] text-xs font-mono font-semibold uppercase tracking-wider">
              <Crosshair class="w-3.5 h-3.5 text-[#ff6a00]" />
              <span>SEGUNDO MONITOR • TIEMPO REAL • PLANOS 2D INTERACTIVOS</span>
            </div>

            <div>
              <h1 class="text-2xl sm:text-4xl font-display font-bold tracking-wider text-white uppercase leading-tight">
                Aether <span class="text-[#ff6a00]">Tactical</span> <span class="text-[#ffb347]">Hub</span>
              </h1>
              <p class="text-sm sm:text-base text-neutral-300 mt-1.5 max-w-2xl leading-relaxed">
                Terminal táctica para rastrear pasos, coordinar escuadras de 1 a 4 jugadores, explorar planos topográficos 2D y resolver puzzles en <strong class="text-white">Black Ops 3 Zombies</strong> sin pausar la ronda.
              </p>
            </div>

            <!-- Métricas HUD -->
            <div class="grid grid-cols-3 gap-2.5 sm:gap-3 pt-1 max-w-xl">
              <div class="rounded-xl bg-obsidian/90 border border-white/10 p-3">
                <div class="text-[10px] font-mono uppercase tracking-wider text-neutral-400">EE Completados</div>
                <div class="flex items-baseline gap-1.5 mt-1">
                  <Trophy class="w-4 h-4 text-[#ff8c1a] shrink-0 self-center" />
                  <span class="text-lg sm:text-xl font-mono font-bold text-white">
                    {{ stats.completedCount }}<span class="text-neutral-500 text-sm">/{{ stats.availableCount }}</span>
                  </span>
                </div>
              </div>

              <div class="rounded-xl bg-obsidian/90 border border-white/10 p-3">
                <div class="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Pasos Marcados</div>
                <div class="text-lg sm:text-xl font-mono font-bold text-[#ffb347] mt-1">
                  {{ stats.totalDoneSteps }}<span class="text-neutral-500 text-sm">/{{ stats.totalSteps }}</span>
                </div>
              </div>

              <div class="rounded-xl bg-obsidian/90 border border-white/10 p-3">
                <div class="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Operaciones</div>
                <div class="text-lg sm:text-xl font-mono font-bold text-neutral-200 mt-1">
                  {{ stats.availableCount }} <span class="text-xs font-sans font-medium text-neutral-400">Activas</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Acceso Rápido: Última Partida en Curso -->
          <div v-if="lastSessionMap" class="lg:col-span-5">
            <div class="rounded-2xl bg-obsidian/95 border border-[#ff6a00]/45 p-4 sm:p-5 space-y-3.5 shadow-2xl">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-mono font-bold uppercase tracking-widest text-[#ff8c1a]">
                  {{ lastSessionMap.done > 0 ? '● OPERACIÓN EN CURSO' : '● DESPLIEGUE RÁPIDO' }}
                </span>
                <span class="text-[11px] font-mono text-neutral-400">{{ lastSessionMap.dossierCode }}</span>
              </div>

              <div>
                <div class="flex items-center justify-between">
                  <h2 class="text-xl font-display font-bold text-white uppercase">{{ lastSessionMap.name }}</h2>
                  <span class="text-sm font-mono font-bold text-[#ffb347]">
                    {{ lastSessionMap.pct }}%
                  </span>
                </div>
                <p class="text-xs text-neutral-400 mt-0.5">
                  Quest: <strong class="text-neutral-200">{{ lastSessionMap.easterEggName }}</strong> • Escuadra: <strong class="text-[#ffb347]">{{ lastSessionMap.playerCount }}J</strong>
                </p>
              </div>

              <div class="w-full h-2.5 bg-[#14171f] rounded-full overflow-hidden border border-white/10">
                <div
                  class="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-[#ff6a00] via-[#ff8c1a] to-[#ffb347]"
                  :style="{ width: `${lastSessionMap.pct}%` }"
                />
              </div>

              <div class="flex items-center justify-between gap-3 pt-1">
                <span class="text-xs font-mono text-neutral-400">
                  {{ lastSessionMap.done }} / {{ lastSessionMap.total }} objetivos
                </span>
                <RouterLink
                  :to="`/map/${lastSessionMap.id}`"
                  class="bo3-btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-display uppercase tracking-wider transition active:scale-95"
                >
                  <Play class="w-4 h-4 fill-current" />
                  <span>{{ lastSessionMap.done > 0 ? 'Continuar Partida' : 'Iniciar Operación' }}</span>
                </RouterLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BARRA DE FILTROS RÁPIDOS -->
      <section class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="text-lg sm:text-xl font-display font-bold uppercase tracking-wide text-white flex items-center gap-2">
            <Zap class="w-5 h-5 text-[#ff6a00]" />
            <span>Selección de Misión (Mapas)</span>
          </h2>
          <p class="text-xs text-neutral-400 mt-0.5">
            Selecciona un mapa para abrir sus solucionadores interactivos, lista de pasos y plano topográfico 2D.
          </p>
        </div>

        <div class="inline-flex items-center gap-1 p-1 rounded-xl bg-bunker border border-white/10">
          <button
            v-for="f in filterOptions"
            :key="f.id"
            type="button"
            class="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
            :class="activeFilter === f.id
              ? 'bg-[#ff6a00]/20 text-[#ffb347] border border-[#ff6a00]/55 shadow-sm'
              : 'text-neutral-400 hover:text-white'"
            @click="activeFilter = f.id"
          >
            <span>{{ f.label }}</span>
            <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-obsidian text-neutral-300">{{ f.count }}</span>
          </button>
        </div>
      </section>

      <!-- GRID DE TARJETAS DE MAPAS -->
      <section class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        <article
          v-for="map in filteredMaps"
          :key="map.id"
          class="rounded-2xl tactical-panel overflow-hidden flex flex-col justify-between transition duration-200"
          :class="map.status === 'available'
            ? 'hover:-translate-y-0.5 hover:border-[#ff6a00]/55'
            : 'opacity-75'"
        >
          <div>
            <div
              class="h-1 w-full"
              :class="map.status === 'available'
                ? 'bg-gradient-to-r from-[#ff6a00] via-[#ff8c1a] to-[#ffb347]'
                : 'bg-neutral-800'"
            />

            <div class="p-5 space-y-4">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-mono text-neutral-400 tracking-wider">{{ map.dossierCode }}</span>
                <span
                  v-if="map.status === 'available'"
                  class="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-[#ff6a00]/15 text-[#ffb347] border border-[#ff6a00]/45"
                >
                  Operativo
                </span>
                <span
                  v-else
                  class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-neutral-900 text-neutral-400 border border-white/10"
                >
                  <Lock class="w-3 h-3" />
                  Próximamente
                </span>
              </div>

              <div>
                <div class="flex items-center justify-between gap-2">
                  <h3 class="text-xl font-display font-bold text-white uppercase tracking-wide">
                    {{ map.name }}
                  </h3>
                  <span class="text-[11px] font-semibold px-2 py-0.5 rounded bg-obsidian text-neutral-300 border border-white/10">
                    {{ map.dlc }}
                  </span>
                </div>
                <p class="text-xs text-neutral-400 mt-0.5">{{ map.subtitle }}</p>
                <div class="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-[#ffb347]">
                  <span class="text-[#ff6a00]">EE:</span>
                  <strong class="font-bold">"{{ map.easterEggName }}"</strong>
                </div>
              </div>

              <p class="text-xs text-neutral-300 leading-relaxed">
                {{ map.summary }}
              </p>

              <!-- Badges de Dificultad y Jugadores -->
              <div class="flex flex-wrap items-center gap-1.5">
                <span
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border"
                  :class="difficultyColor(map.difficultySolo)"
                >
                  <Shield class="w-3 h-3" />
                  Solo: {{ map.difficultySolo }}
                </span>
                <span
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold border"
                  :class="difficultyColor(map.difficultyDuo)"
                >
                  Dúo: {{ map.difficultyDuo }}
                </span>
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-neutral-900 text-neutral-300 border border-white/10">
                  <Users class="w-3 h-3 text-neutral-400" />
                  {{ map.recommendedPlayers }}
                </span>
              </div>

              <!-- Highlights -->
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                <span
                  v-for="hl in map.highlights"
                  :key="hl"
                  class="px-2 py-0.5 rounded text-[10px] font-mono bg-obsidian text-neutral-300 border border-white/10"
                >
                  {{ hl }}
                </span>
              </div>
            </div>
          </div>

          <!-- Pie de tarjeta -->
          <div class="px-5 pb-5 pt-3 border-t border-white/10 space-y-3 bg-obsidian/50">
            <div v-if="map.status === 'available'" class="space-y-1.5">
              <div class="flex items-center justify-between text-xs font-mono">
                <span class="text-neutral-400">Progreso actual</span>
                <span class="font-bold" :class="map.isCompleted ? 'text-emerald-400' : 'text-[#ffb347]'">
                  {{ map.pct }}% ({{ map.done }}/{{ map.total }})
                </span>
              </div>
              <div class="w-full h-2 bg-[#14171f] rounded-full overflow-hidden border border-white/10">
                <div
                  class="h-full rounded-full transition-all duration-300"
                  :class="map.isCompleted
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-[#ff6a00] via-[#ff8c1a] to-[#ffb347]'"
                  :style="{ width: `${map.pct}%` }"
                />
              </div>
            </div>

            <RouterLink
              v-if="map.status === 'available'"
              :to="`/map/${map.id}`"
              class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-display font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-[#ff6a00]/18 hover:bg-[#ff6a00]/28 text-[#ffb347] border border-[#ff6a00]/55 hover:border-[#ff8c1a] transition active:scale-98"
            >
              <span>{{ map.done > 0 ? 'Continuar Terminal Táctica' : 'Desplegar Terminal Táctica' }}</span>
              <ChevronRight class="w-4 h-4 text-[#ff8c1a]" />
            </RouterLink>

            <div
              v-else
              class="w-full py-2.5 px-4 rounded-xl text-xs font-mono font-semibold uppercase tracking-wider flex items-center justify-center gap-2 bg-neutral-900/70 text-neutral-500 border border-white/10 select-none"
            >
              <Lock class="w-3.5 h-3.5" />
              <span>Clasificado • En Preparación</span>
            </div>
          </div>
        </article>
      </section>
    </main>

    <footer class="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 text-center text-xs text-neutral-500 border-t border-white/10 mt-8">
      Aether Tactical Hub • Call of Duty: Black Ops 3 Zombies • Guardado local por mapa y sincronización para escuadras.
    </footer>
  </div>
</template>
