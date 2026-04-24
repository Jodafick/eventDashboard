<template>
  <form class="space-y-4" @submit.prevent="onSubmit">
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="block sm:col-span-2">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Nom du pass *
        </span>
        <input
          v-model="form.name"
          type="text"
          class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
          :class="{ 'border-danger/60': errors.name }"
          placeholder="Early Bird"
        />
        <p v-if="errors.name" class="mt-1 text-[11px] text-danger">{{ errors.name }}</p>
      </label>

      <label class="block sm:col-span-2">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Description
        </span>
        <textarea
          v-model="form.description"
          rows="2"
          class="w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent/60"
          placeholder="Accès complet aux 3 jours…"
        />
      </label>

      <label class="block">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Prix (XOF)
        </span>
        <input
          v-model.number="form.price"
          type="number"
          min="0"
          step="500"
          class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm font-mono outline-none focus:border-accent/60"
        />
      </label>

      <label class="block">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Quota
        </span>
        <input
          v-model.number="form.quota"
          type="number"
          min="0"
          class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm font-mono outline-none focus:border-accent/60"
        />
      </label>

      <label class="block">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Début vente
        </span>
        <input
          v-model="form.saleStart"
          type="date"
          class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
        />
      </label>

      <label class="block">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Fin vente
        </span>
        <input
          v-model="form.saleEnd"
          type="date"
          class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
        />
      </label>

      <label class="block sm:col-span-2">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Statut
        </span>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="s in ['En vente', 'Brouillon', 'Invité', 'Épuisé']"
            :key="s"
            type="button"
            :class="[
              'h-9 rounded-full border px-3 text-xs font-semibold transition-colors',
              form.status === s
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
            ]"
            @click="form.status = s"
          >
            {{ s }}
          </button>
        </div>
      </label>

      <div class="block sm:col-span-2">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Avantages inclus
        </span>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(p, i) in form.perks"
            :key="p + i"
            class="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs"
          >
            {{ p }}
            <button type="button" class="text-txt-2 hover:text-txt" @click="form.perks.splice(i, 1)">×</button>
          </span>
          <input
            v-model="perkInput"
            type="text"
            class="h-7 min-w-[8rem] rounded-full border border-border bg-surface-2 px-3 text-xs outline-none focus:border-accent/60"
            placeholder="Ajouter…"
            @keydown.enter.prevent="commitPerk"
            @keydown="onPerkKey"
          />
        </div>
      </div>

      <label class="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-3 sm:col-span-2">
        <input
          v-model="form.highlight"
          type="checkbox"
          class="h-4 w-4 rounded border-border bg-surface text-accent focus:ring-accent-soft"
        />
        <div>
          <p class="text-sm font-semibold text-txt">Mettre en avant</p>
          <p class="text-xs text-txt-2">Le pass sera mis en avant sur la billetterie.</p>
        </div>
      </label>
    </div>

    <div class="flex flex-wrap items-center justify-end gap-2 pt-2">
      <Btn variant="ghost" size="sm" type="button" @click="$emit('cancel')">Annuler</Btn>
      <Btn variant="primary" size="sm" type="submit">{{ submitLabel }}</Btn>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import Btn from '@/components/ui/Btn.vue'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Enregistrer' }
})

const emit = defineEmits(['submit', 'cancel'])

function blank() {
  return {
    name: '',
    description: '',
    price: 0,
    quota: 100,
    sold: 0,
    status: 'En vente',
    highlight: false,
    perks: [],
    saleStart: '',
    saleEnd: ''
  }
}

const form = reactive({ ...blank(), ...props.initial })

watch(
  () => props.initial,
  v => Object.assign(form, blank(), v || {}),
  { deep: true }
)

const perkInput = ref('')
const errors = reactive({})

function onPerkKey(e) {
  if (e.key === ',' || e.key === 'Tab') {
    e.preventDefault()
    commitPerk()
  }
}
function commitPerk() {
  const v = perkInput.value.trim().replace(/,$/, '')
  if (v && !form.perks.includes(v)) form.perks.push(v)
  perkInput.value = ''
}

function onSubmit() {
  if (perkInput.value.trim()) commitPerk()
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = 'Nom requis.'
  if (Object.keys(errors).length) return
  emit('submit', { ...form })
}
</script>
