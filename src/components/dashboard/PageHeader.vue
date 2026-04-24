<template>
  <header class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
    <div class="min-w-0">
      <div v-if="eyebrow || $slots.eyebrow" class="flex items-center gap-2">
        <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">
          <slot name="eyebrow">{{ eyebrow }}</slot>
        </p>
      </div>
      <h1 class="mt-1.5 text-2xl font-black tracking-tight text-txt sm:text-[28px] lg:text-[32px]">
        <slot name="title">{{ title }}</slot>
      </h1>
      <p v-if="desc || $slots.desc" class="mt-2 max-w-2xl text-sm text-txt-2">
        <slot name="desc">{{ desc }}</slot>
      </p>
      <div v-if="$slots.meta" class="mt-3 flex flex-wrap items-center gap-2 text-xs text-txt-2">
        <slot name="meta" />
      </div>
    </div>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2">
      <slot name="actions" />
    </div>
  </header>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  desc: { type: String, default: '' }
})
</script>
