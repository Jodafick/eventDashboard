<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Nouvel événement"
      title="Créer un événement"
      desc="Tu pourras toujours modifier les informations plus tard."
    >
      <template #actions>
        <Btn :to="{ name: 'events' }" variant="ghost" size="sm">Annuler</Btn>
      </template>
    </PageHeader>
    <EventForm submit-label="Créer l’événement" @submit="onSubmit" @cancel="onCancel" />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import EventForm from '@/components/dashboard/EventForm.vue'
import Btn from '@/components/ui/Btn.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'

const router = useRouter()
const { createEvent } = useEvents()
const toasts = useToasts()

function onSubmit(data) {
  const ev = createEvent(data)
  toasts.success(`${ev.title} créé.`, { title: 'Événement créé' })
  router.push({ name: 'event-detail', params: { id: ev.id } })
}

function onCancel() {
  router.push({ name: 'events' })
}
</script>
