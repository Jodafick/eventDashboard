import { reactive } from 'vue'

const state = reactive({
  toasts: []
})

let _id = 0

function push(type, message, opts = {}) {
  const id = ++_id
  const toast = {
    id,
    type,
    message,
    title: opts.title || null,
    timeout: opts.timeout ?? 3200
  }
  state.toasts.push(toast)
  if (toast.timeout > 0) {
    setTimeout(() => dismiss(id), toast.timeout)
  }
  return id
}

function dismiss(id) {
  const i = state.toasts.findIndex(t => t.id === id)
  if (i !== -1) state.toasts.splice(i, 1)
}

export function useToasts() {
  return {
    toasts: state.toasts,
    success: (m, o) => push('success', m, o),
    error: (m, o) => push('error', m, o),
    warn: (m, o) => push('warn', m, o),
    info: (m, o) => push('info', m, o),
    dismiss
  }
}
