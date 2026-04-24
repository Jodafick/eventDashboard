<template>
  <Teleport to="body">
    <div
      class="fixed top-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2"
      aria-live="polite"
    >
      <TransitionGroup name="toast">
        <div
          v-for="t in toasts.toasts"
          :key="t.id"
          :class="[
            'pointer-events-auto flex items-start gap-3 rounded-2xl border bg-surface p-4 shadow-soft backdrop-blur',
            borderFor(t.type)
          ]"
        >
          <span :class="['mt-0.5 h-2 w-2 flex-none rounded-full', dotFor(t.type)]" />
          <div class="min-w-0 flex-1">
            <p v-if="t.title" class="text-xs font-black uppercase tracking-[0.2em] text-txt">
              {{ t.title }}
            </p>
            <p class="text-sm text-txt-2">{{ t.message }}</p>
          </div>
          <button
            class="text-txt-2 hover:text-txt"
            @click="toasts.dismiss(t.id)"
            aria-label="Fermer"
          >
            ×
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
import { useToasts } from '@/stores/toasts'

const toasts = useToasts()

function borderFor(type) {
  if (type === 'success') return 'border-success/40'
  if (type === 'error') return 'border-danger/40'
  if (type === 'warn') return 'border-warn/40'
  return 'border-accent/40'
}

function dotFor(type) {
  if (type === 'success') return 'bg-success'
  if (type === 'error') return 'bg-danger'
  if (type === 'warn') return 'bg-warn'
  return 'bg-accent'
}
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 200ms ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateX(10px);
}
</style>
