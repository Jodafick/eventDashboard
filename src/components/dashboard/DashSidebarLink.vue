<template>
  <RouterLink
    :to="to"
    :class="[
      'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      'text-txt-2 hover:text-txt hover:bg-surface-2/70',
      'data-[active=true]:text-txt data-[active=true]:bg-surface-2',
      collapsed ? 'justify-center px-0' : ''
    ]"
    :data-active="active ? 'true' : 'false'"
    :title="collapsed ? label : undefined"
  >
    <span
      v-if="active"
      class="absolute inset-y-1.5 left-0 w-[2px] rounded-r-full bg-accent"
      aria-hidden="true"
    />
    <DashIcon
      :name="icon"
      :size="18"
      :class="['flex-none transition-colors', active ? 'text-accent' : 'text-txt-2 group-hover:text-txt']"
    />
    <span v-if="!collapsed" class="flex-1 truncate">{{ label }}</span>
    <span
      v-if="!collapsed && badge"
      class="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-md bg-surface px-1.5 text-[10px] font-bold tabular-nums text-txt-2 group-data-[active=true]:bg-accent/15 group-data-[active=true]:text-accent"
    >
      {{ badge }}
    </span>
  </RouterLink>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DashIcon from '@/components/dashboard/DashIcon.vue'

const props = defineProps({
  to: { type: [String, Object], required: true },
  label: { type: String, required: true },
  icon: { type: String, default: 'overview' },
  badge: { type: [Number, String], default: null },
  collapsed: { type: Boolean, default: false },
  exact: { type: Boolean, default: false }
})

const route = useRoute()
const active = computed(() => {
  const target = typeof props.to === 'string' ? props.to : props.to.path || ''
  if (props.exact) return route.path === target
  if (target === '/') return route.path === '/'
  return route.path === target || route.path.startsWith(target + '/')
})
</script>
