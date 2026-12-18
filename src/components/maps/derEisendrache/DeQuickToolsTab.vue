<script setup>
import DeSafeCodeTool from './DeSafeCodeTool.vue'
import DeSimonSaysTool from './DeSimonSaysTool.vue'
import DeWispsTracker from './DeWispsTracker.vue'
</script>

<template>
  <div class="space-y-5">
    <!-- Banner recordatorio crítico del Rayo de la Muerte -->
    <div class="rounded-2xl tactical-panel-accent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="text-[11px] font-mono uppercase tracking-widest text-accent">TERMINAL EN PARTIDA • CASTILLO GRIFFIN</div>
        <h2 class="text-lg sm:text-xl font-display font-bold uppercase text-white mt-0.5">
          Herramientas Rápidas (Caja Fuerte, Simón Dice y Wisps)
        </h2>
        <p class="text-xs text-slate-300 mt-0.5">
          Todo lo que marques aquí se guarda al instante mientras juegas.
        </p>
      </div>

      <div class="flex flex-wrap gap-2 text-xs font-mono">
        <span class="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/35 font-bold">
          Caja Fuerte = PROTECT
        </span>
        <span class="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/35 font-bold">
          Simón Dice = DESTROY
        </span>
      </div>
    </div>

    <!-- Caja Fuerte + Simón Dice lado a lado -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <DeSafeCodeTool />
      <DeSimonSaysTool />
    </div>

    <!-- Tablero completo de los 8 puntos de Wisps -->
    <DeWispsTracker :expanded="true" />
  </div>
</template>
