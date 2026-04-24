<template>
  <div class="border-b border-border">
    <div class="flex flex-wrap items-end gap-1 overflow-x-auto scrollbar-thin">
      <button
        v-for="t in tabs"
        :key="t.value"
        type="button"
        :class="[
          'relative inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-semibold tracking-tight transition-colors',
          modelValue === t.value
            ? 'text-txt'
            : 'text-txt-2 hover:text-txt'
        ]"
        @click="$emit('update:modelValue', t.value)"
      >
        <span>{{ t.label }}</span>
        <span
          v-if="t.count != null"
          :class="[
            'inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-md px-1.5 text-[10px] font-bold tabular-nums',
            modelValue === t.value ? 'bg-accent/15 text-accent' : 'bg-surface-2 text-txt-2'
          ]"
        >
          {{ t.count }}
        </span>
        <span
          v-if="modelValue === t.value"
          class="absolute inset-x-2 bottom-[-1px] h-[2px] rounded-full bg-accent"
        />
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: [String, Number], required: true },
  tabs: { type: Array, required: true }
})
defineEmits(['update:modelValue'])
</script>
