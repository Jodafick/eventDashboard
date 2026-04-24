<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm scrollbar-thin"
        @click.self="close"
      >
        <div class="flex min-h-dvh w-full items-start justify-center p-4 sm:items-center">
          <div
            :class="[
              'relative w-full rounded-2xl border border-border bg-surface shadow-soft',
              maxWidthClass
            ]"
            role="dialog"
            aria-modal="true"
          >
            <header
              v-if="$slots.title || title"
              class="flex items-start justify-between gap-4 border-b border-border px-6 py-4"
            >
              <div>
                <p
                  v-if="eyebrow"
                  class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent"
                >
                  {{ eyebrow }}
                </p>
                <h2 class="mt-0.5 text-lg font-black tracking-tight text-txt">
                  <slot name="title">{{ title }}</slot>
                </h2>
                <p v-if="desc" class="mt-1 text-xs text-txt-2">{{ desc }}</p>
              </div>
              <button
                class="inline-flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                @click="close"
                aria-label="Fermer"
              >
                <DashIcon name="close" :size="14" />
              </button>
            </header>

            <div :class="['px-6 py-5', noScroll ? '' : 'max-h-[70vh] overflow-y-auto scrollbar-thin']">
              <slot />
            </div>

            <footer
              v-if="$slots.footer"
              class="flex flex-wrap items-center justify-end gap-2 border-t border-border bg-surface-2/40 px-6 py-4"
            >
              <slot name="footer" />
            </footer>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, watch } from 'vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: '' },
  desc: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  size: { type: String, default: 'md' },
  noScroll: { type: Boolean, default: false }
})

const emit = defineEmits(['update:open', 'close'])

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-3xl',
  '2xl': 'max-w-4xl'
}
const maxWidthClass = computed(() => sizes[props.size] || sizes.md)

function close() {
  emit('update:open', false)
  emit('close')
}

function onKey(e) {
  if (e.key === 'Escape' && props.open) close()
}

watch(
  () => props.open,
  v => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = v ? 'hidden' : ''
  }
)

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 180ms ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-active > div > div,
.modal-leave-active > div > div {
  transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.modal-enter-from > div > div {
  transform: translateY(8px) scale(0.98);
}
.modal-leave-to > div > div {
  transform: translateY(8px) scale(0.98);
}
</style>
