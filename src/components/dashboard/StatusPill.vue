<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide',
      classes
    ]"
  >
    <span :class="['h-1.5 w-1.5 rounded-full', dotClass]" />
    {{ value }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: String, required: true },
  tone: { type: String, default: '' }
})

const SUCCESS = ['Payé', 'Publié', 'Check-in', 'Actif', 'Signé', 'En vente', 'En ligne']
const WARN = ['Brouillon', 'En attente', 'Invité', 'En négociation', 'En revue', 'Épuisé']
const DANGER = ['Suspendu', 'Remboursé', 'Annulé', 'Erreur']

const resolvedTone = computed(() => {
  if (props.tone) return props.tone
  if (SUCCESS.includes(props.value)) return 'success'
  if (WARN.includes(props.value)) return 'warn'
  if (DANGER.includes(props.value)) return 'danger'
  return 'neutral'
})

const classes = computed(() => {
  switch (resolvedTone.value) {
    case 'success':
      return 'border-success/40 text-success bg-success/10'
    case 'warn':
      return 'border-warn/40 text-warn bg-warn/10'
    case 'danger':
      return 'border-danger/40 text-danger bg-danger/10'
    default:
      return 'border-border text-txt-2 bg-surface-2'
  }
})

const dotClass = computed(() => {
  switch (resolvedTone.value) {
    case 'success':
      return 'bg-success'
    case 'warn':
      return 'bg-warn'
    case 'danger':
      return 'bg-danger'
    default:
      return 'bg-txt-2'
  }
})
</script>
