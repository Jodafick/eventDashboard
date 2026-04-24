<template>
  <component
    :is="as"
    :type="as === 'button' ? type : undefined"
    :to="to"
    :href="href"
    :disabled="disabled || loading"
    :class="classes"
  >
    <span v-if="loading" class="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
    <slot name="icon-left" />
    <slot />
    <slot name="icon-right" />
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  type: { type: String, default: 'button' },
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  block: { type: Boolean, default: false }
})

const as = computed(() => {
  if (props.to) return 'router-link'
  if (props.href) return 'a'
  return 'button'
})

const sizes = {
  sm: 'h-9 px-3 text-xs',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-sm'
}

const variants = {
  primary:
    'bg-accent text-white hover:bg-accent-3 focus:ring-accent-soft disabled:opacity-50',
  secondary:
    'bg-surface-2 text-txt border border-border hover:border-accent/60 focus:ring-accent-soft disabled:opacity-50',
  ghost:
    'bg-transparent text-txt hover:bg-surface-2 focus:ring-accent-soft disabled:opacity-50',
  danger:
    'bg-danger text-white hover:opacity-90 focus:ring-accent-soft disabled:opacity-50',
  pill:
    'bg-surface-2 border border-border text-txt-2 hover:text-txt hover:border-accent/60 rounded-full focus:ring-accent-soft'
}

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-colors outline-none rounded-xl',
  sizes[props.size] || sizes.md,
  variants[props.variant] || variants.primary,
  props.block ? 'w-full' : '',
  props.variant === 'pill' ? 'rounded-full' : ''
])
</script>
