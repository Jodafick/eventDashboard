<template>
  <form class="space-y-6" @submit.prevent="onSubmit">
    <!-- Identité -->
    <section class="rounded-2xl border border-border bg-surface">
      <header class="border-b border-border px-5 py-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">Section 1 / 4</p>
        <h3 class="mt-0.5 text-base font-black tracking-tight">Identité</h3>
      </header>
      <div class="grid gap-4 p-5 sm:grid-cols-2">
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Titre *
          </span>
          <input
            v-model="form.title"
            type="text"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60 focus:ring-accent-soft"
            :class="{ 'border-danger/60': errors.title }"
            placeholder="EventFlow Abidjan 2026"
          />
          <p v-if="errors.title" class="mt-1 text-[11px] text-danger">{{ errors.title }}</p>
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Catégorie
          </span>
          <select
            v-model="form.category"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
          >
            <option v-for="c in CATEGORIES" :key="c.id" :value="c.id">{{ c.label }}</option>
          </select>
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Statut
          </span>
          <div class="flex gap-2">
            <button
              v-for="s in ['Brouillon', 'Publié']"
              :key="s"
              type="button"
              :class="[
                'h-11 flex-1 rounded-xl border text-sm font-semibold transition-colors',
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

        <label class="block sm:col-span-2">
          <span class="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-txt-2">
            <span>Résumé</span>
            <span class="font-mono normal-case tracking-normal text-txt-2/80">
              {{ (form.summary || '').length }} / 160
            </span>
          </span>
          <textarea
            v-model="form.summary"
            maxlength="160"
            rows="2"
            class="w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent/60"
            placeholder="Une phrase pour donner envie."
          />
        </label>

        <label class="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-3 sm:col-span-2">
          <input
            v-model="form.featured"
            type="checkbox"
            class="h-4 w-4 rounded border-border bg-surface text-accent focus:ring-accent-soft"
          />
          <div class="min-w-0">
            <p class="text-sm font-semibold text-txt">Mettre en vedette</p>
            <p class="text-xs text-txt-2">L’événement sera affiché en hero sur le site public.</p>
          </div>
        </label>

        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Description
          </span>
          <textarea
            v-model="form.description"
            rows="4"
            class="w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent/60"
            placeholder="Présentation longue de l’événement…"
          />
        </label>
      </div>
    </section>

    <!-- Calendrier -->
    <section class="rounded-2xl border border-border bg-surface">
      <header class="border-b border-border px-5 py-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">Section 2 / 4</p>
        <h3 class="mt-0.5 text-base font-black tracking-tight">Calendrier</h3>
      </header>
      <div class="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Début *
          </span>
          <input
            v-model="form.date"
            type="date"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
            :class="{ 'border-danger/60': errors.date }"
          />
          <p v-if="errors.date" class="mt-1 text-[11px] text-danger">{{ errors.date }}</p>
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Fin
          </span>
          <input
            v-model="form.endDate"
            type="date"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
            :class="{ 'border-danger/60': errors.endDate }"
          />
          <p v-if="errors.endDate" class="mt-1 text-[11px] text-danger">{{ errors.endDate }}</p>
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Ouverture
          </span>
          <input
            v-model="form.startTime"
            type="time"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
          />
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Fermeture
          </span>
          <input
            v-model="form.endTime"
            type="time"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
          />
        </label>
      </div>
    </section>

    <!-- Lieu -->
    <section class="rounded-2xl border border-border bg-surface">
      <header class="border-b border-border px-5 py-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">Section 3 / 4</p>
        <h3 class="mt-0.5 text-base font-black tracking-tight">Lieu &amp; capacité</h3>
      </header>
      <div class="grid gap-4 p-5 sm:grid-cols-2">
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Lieu *
          </span>
          <input
            v-model="form.venue"
            type="text"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
            :class="{ 'border-danger/60': errors.venue }"
            placeholder="Sofitel Hôtel Ivoire"
          />
          <p v-if="errors.venue" class="mt-1 text-[11px] text-danger">{{ errors.venue }}</p>
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Ville *
          </span>
          <input
            v-model="form.city"
            type="text"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
            :class="{ 'border-danger/60': errors.city }"
            placeholder="Abidjan"
          />
          <p v-if="errors.city" class="mt-1 text-[11px] text-danger">{{ errors.city }}</p>
        </label>

        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Adresse
          </span>
          <input
            v-model="form.address"
            type="text"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
            placeholder="Boulevard Hassan II, Cocody"
          />
        </label>

        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Capacité *
          </span>
          <input
            v-model.number="form.capacity"
            type="number"
            min="1"
            class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm font-mono outline-none focus:border-accent/60"
            :class="{ 'border-danger/60': errors.capacity }"
          />
          <p v-if="errors.capacity" class="mt-1 text-[11px] text-danger">{{ errors.capacity }}</p>
        </label>
      </div>
    </section>

    <!-- Visuel & tags -->
    <section class="rounded-2xl border border-border bg-surface">
      <header class="border-b border-border px-5 py-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">Section 4 / 4</p>
        <h3 class="mt-0.5 text-base font-black tracking-tight">Visuel &amp; tags</h3>
      </header>
      <div class="grid gap-4 p-5 lg:grid-cols-[2fr,1fr]">
        <div class="space-y-3">
          <label class="block">
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
              URL de l’image
            </span>
            <input
              v-model="form.image"
              type="url"
              class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
              placeholder="https://…"
            />
          </label>

          <div>
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
              Tags
            </span>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(t, i) in form.tags"
                :key="t + i"
                class="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-1 text-xs"
              >
                {{ t }}
                <button
                  type="button"
                  class="text-txt-2 hover:text-txt"
                  @click="form.tags.splice(i, 1)"
                >×</button>
              </span>
              <input
                v-model="tagInput"
                type="text"
                class="h-7 min-w-[8rem] rounded-full border border-border bg-surface-2 px-3 text-xs outline-none focus:border-accent/60"
                placeholder="Ajouter un tag…"
                @keydown.enter.prevent="commitTag"
                @keydown="onTagKey"
              />
            </div>
          </div>

          <div>
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
              Line-up
            </span>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="(l, i) in form.lineup"
                :key="l + i"
                class="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs text-accent"
              >
                {{ l }}
                <button
                  type="button"
                  class="hover:text-txt"
                  @click="form.lineup.splice(i, 1)"
                >×</button>
              </span>
              <input
                v-model="lineupInput"
                type="text"
                class="h-7 min-w-[10rem] rounded-full border border-border bg-surface-2 px-3 text-xs outline-none focus:border-accent/60"
                placeholder="Ajouter un nom…"
                @keydown.enter.prevent="commitLineup"
                @keydown="onLineupKey"
              />
            </div>
          </div>
        </div>

        <div>
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
            Aperçu
          </span>
          <div
            class="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface-2"
          >
            <img
              v-if="form.image"
              :src="form.image"
              alt="Aperçu"
              class="h-full w-full object-cover"
              @error="onImageError"
            />
            <div v-else class="flex h-full items-center justify-center text-xs text-txt-2/70">
              Aperçu image
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky actions -->
    <div
      class="sticky bottom-0 -mx-4 flex flex-wrap items-center justify-between gap-3 border-t border-border bg-bg/90 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
    >
      <p class="text-xs text-txt-2">
        <span class="font-mono">*</span> Champs obligatoires.
      </p>
      <div class="flex flex-wrap items-center gap-2">
        <Btn variant="ghost" size="sm" type="button" @click="$emit('cancel')">Annuler</Btn>
        <Btn variant="primary" size="sm" type="submit">{{ submitLabel }}</Btn>
      </div>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import Btn from '@/components/ui/Btn.vue'
import { CATEGORIES } from '@/data/event'

const props = defineProps({
  initial: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Enregistrer' }
})

const emit = defineEmits(['submit', 'cancel'])

function blank() {
  return {
    title: '',
    category: 'tech',
    status: 'Brouillon',
    summary: '',
    description: '',
    date: '',
    endDate: '',
    startTime: '09:00',
    endTime: '18:00',
    venue: '',
    city: '',
    address: '',
    capacity: 100,
    image: '',
    tags: [],
    lineup: [],
    featured: false
  }
}

const form = reactive({ ...blank(), ...props.initial })

watch(
  () => props.initial,
  v => {
    Object.assign(form, blank(), v || {})
  },
  { deep: true }
)

const tagInput = ref('')
const lineupInput = ref('')
const errors = reactive({})

function onTagKey(e) {
  if (e.key === ',' || e.key === 'Tab') {
    e.preventDefault()
    commitTag()
  }
}
function commitTag() {
  const v = tagInput.value.trim().replace(/,$/, '')
  if (v && !form.tags.includes(v)) form.tags.push(v)
  tagInput.value = ''
}
function onLineupKey(e) {
  if (e.key === ',' || e.key === 'Tab') {
    e.preventDefault()
    commitLineup()
  }
}
function commitLineup() {
  const v = lineupInput.value.trim().replace(/,$/, '')
  if (v && !form.lineup.includes(v)) form.lineup.push(v)
  lineupInput.value = ''
}

function onImageError() {
  form.image = ''
}

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.title.trim()) errors.title = 'Titre requis.'
  if (!form.date) errors.date = 'Date requise.'
  if (!form.venue.trim()) errors.venue = 'Lieu requis.'
  if (!form.city.trim()) errors.city = 'Ville requise.'
  if (!form.capacity || form.capacity <= 0) errors.capacity = 'Capacité > 0 requise.'
  if (form.endDate && form.date && form.endDate < form.date) {
    errors.endDate = 'La fin doit être après le début.'
  }
  return Object.keys(errors).length === 0
}

function onSubmit() {
  if (tagInput.value.trim()) commitTag()
  if (lineupInput.value.trim()) commitLineup()
  if (!validate()) return
  emit('submit', { ...form })
}
</script>
