<template>
  <div class="flex min-h-[60vh] items-center justify-center px-4">
    <div class="max-w-md text-center">
      <p class="text-[11px] font-black uppercase tracking-[0.3em] text-accent">Erreur 404</p>
      <h1 class="mt-3 text-4xl font-black tracking-tight">Page introuvable</h1>
      <p class="mt-3 text-sm text-txt-2">
        Le lien suivi n’existe pas ou a été déplacé.
      </p>
      <div class="mt-6 flex justify-center gap-2">
        <Btn :to="{ name: 'dashboard' }" variant="primary" size="sm">
          Retour au dashboard
        </Btn>
        <Btn :to="{ name: 'events' }" variant="secondary" size="sm">
          Voir les événements
        </Btn>
      </div>
    </div>
  </div>
</template>

<script setup>
import Btn from '@/components/ui/Btn.vue'
</script>
