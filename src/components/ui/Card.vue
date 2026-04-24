<template>
  <div :class="['rounded-2xl border border-border bg-surface', padding]">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  p: { type: String, default: '5' }
})

const padding = computed(() => {
  if (props.p === 'none') return ''
  if (props.p === '0') return ''
  return 'p-' + props.p
})
</script>
