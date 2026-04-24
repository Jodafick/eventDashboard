<template>
  <div class="flex flex-col justify-between rounded-2xl border border-border bg-surface p-5">
    <div class="flex items-center justify-between gap-2">
      <p class="text-[11px] font-black uppercase tracking-[0.3em] text-txt-2">
        {{ label }}
      </p>
      <span
        v-if="trend != null"
        :class="[
          'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide',
          trend >= 0
            ? 'border-success/40 text-success'
            : 'border-danger/40 text-danger'
        ]"
      >
        {{ trend >= 0 ? '▲' : '▼' }} {{ Math.abs(trend) }}%
      </span>
    </div>
    <p class="mt-4 text-xl font-black tracking-tight tabular-nums text-txt sm:text-2xl lg:text-3xl">
      {{ value }}
    </p>
    <p v-if="sub" class="mt-1 text-xs text-txt-2">{{ sub }}</p>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  sub: { type: String, default: '' },
  trend: { type: Number, default: null }
})
</script>
