<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Édition"
      :title="event ? `Modifier · ${event.title}` : 'Édition'"
      desc="Mets à jour les informations, le calendrier ou le visuel."
    >
      <template #actions>
        <Btn :to="{ name: 'event-detail', params: { id: route.params.id } }" variant="ghost" size="sm">
          Retour à la fiche
        </Btn>
      </template>
    </PageHeader>
    <EventForm
      v-if="event"
      :initial="event"
      submit-label="Enregistrer les modifications"
      @submit="onSubmit"
      @cancel="onCancel"
    />
    <Card v-else class="text-center py-12">
      <p class="text-sm text-txt-2">Événement introuvable.</p>
      <Btn :to="{ name: 'events' }" size="sm" class="mt-3">Retour à la liste</Btn>
    </Card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import EventForm from '@/components/dashboard/EventForm.vue'
import Btn from '@/components/ui/Btn.vue'
import Card from '@/components/ui/Card.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'

const route = useRoute()
const router = useRouter()
const { events, updateEvent } = useEvents()
const toasts = useToasts()

const event = computed(() => events.value.find(e => e.id === route.params.id))

function onSubmit(data) {
  updateEvent(route.params.id, data)
  toasts.success(`${data.title} enregistré.`, { title: 'Modifié' })
  router.push({ name: 'event-detail', params: { id: route.params.id } })
}

function onCancel() {
  router.push({ name: 'event-detail', params: { id: route.params.id } })
}
</script>
