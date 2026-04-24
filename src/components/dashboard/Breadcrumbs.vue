<template>
  <nav class="flex items-center gap-1.5 text-xs text-txt-2" aria-label="Fil d’Ariane">
    <RouterLink :to="{ name: 'dashboard' }" class="hover:text-txt transition-colors">
      Dashboard
    </RouterLink>
    <template v-for="crumb in crumbs" :key="crumb.name">
      <span class="text-txt-2/60">/</span>
      <RouterLink
        v-if="crumb.to"
        :to="crumb.to"
        class="hover:text-txt transition-colors"
      >
        {{ crumb.label }}
      </RouterLink>
      <span v-else class="text-txt">{{ crumb.label }}</span>
    </template>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const crumbs = computed(() => {
  const acc = []
  const current = route
  if (!current.meta?.label || current.name === 'dashboard') return acc

  if (current.meta.parent) {
    const parent = router.resolve({ name: current.meta.parent })
    if (parent?.meta?.label) {
      acc.push({ label: parent.meta.label, to: { name: parent.name } })
    }
  }
  acc.push({ label: current.meta.label, to: null })
  return acc
})
</script>
