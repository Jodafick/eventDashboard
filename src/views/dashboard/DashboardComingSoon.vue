<template>
  <div class="space-y-6">
    <PageHeader
      :eyebrow="route.meta.label || 'Section'"
      :title="title"
      desc="Cette page sera disponible dans la prochaine itération."
    />
    <Card class="text-center">
      <div class="py-12">
        <p class="text-5xl">🚧</p>
        <h3 class="mt-4 text-xl font-black tracking-tight">En construction</h3>
        <p class="mt-2 mx-auto max-w-md text-sm text-txt-2">
          Cette partie du dashboard arrive bientôt. En attendant, retourne à la vue d’ensemble pour
          voir l’état temps réel.
        </p>
        <div class="mt-6 flex justify-center gap-2">
          <Btn :to="{ name: 'dashboard' }" variant="primary" size="sm">
            Vue d’ensemble
          </Btn>
          <Btn :to="{ name: 'analytics' }" variant="secondary" size="sm">
            Analytics
          </Btn>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'

const route = useRoute()
const title = computed(() => route.meta.label || 'Section')
</script>
