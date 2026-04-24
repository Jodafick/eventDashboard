<template>
  <div class="space-y-6">
    <PageHeader eyebrow="Événements" title="Tous tes événements" desc="Gère tes éditions, leurs statuts et leur visibilité.">
      <template #actions>
        <Btn :to="{ name: 'event-new' }" variant="primary" size="sm">
          <DashIcon name="plus" :size="14" />
          Nouvel événement
        </Btn>
      </template>
    </PageHeader>

    <!-- Stat strip -->
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <div class="rounded-2xl border border-border bg-surface p-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2">Total</p>
        <p class="mt-2 text-2xl font-black tabular-nums">{{ events.length }}</p>
      </div>
      <div class="rounded-2xl border border-border bg-surface p-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-success">Publiés</p>
        <p class="mt-2 text-2xl font-black tabular-nums">{{ publishedCount }}</p>
      </div>
      <div class="rounded-2xl border border-border bg-surface p-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-warn">Brouillons</p>
        <p class="mt-2 text-2xl font-black tabular-nums">{{ draftCount }}</p>
      </div>
      <div class="rounded-2xl border border-border bg-surface p-4">
        <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">Mis en avant</p>
        <p class="mt-2 text-2xl font-black tabular-nums">{{ featuredCount }}</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="rounded-2xl border border-border bg-surface p-4">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="c in catFilters"
            :key="c.id"
            type="button"
            :class="[
              'h-8 rounded-full border px-3 text-xs font-semibold transition-colors',
              filterCat === c.id
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
            ]"
            @click="filterCat = c.id"
          >
            {{ c.label }}
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <select
            v-model="filterOrg"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous organisateurs</option>
            <option v-for="o in organizers" :key="o.id" :value="o.id">{{ o.name }}</option>
          </select>
          <select
            v-model="filterStatus"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous statuts</option>
            <option>Publié</option>
            <option>Brouillon</option>
          </select>
          <div class="relative">
            <DashIcon
              name="search"
              :size="14"
              class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-txt-2"
            />
            <input
              v-model="search"
              type="search"
              placeholder="Rechercher…"
              class="h-9 w-48 rounded-lg border border-border bg-surface-2 pl-8 pr-3 text-xs outline-none focus:border-accent/60"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Cards -->
    <div v-if="filtered.length" class="grid gap-4 lg:grid-cols-2">
      <article
        v-for="e in filtered"
        :key="e.id"
        class="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-accent/30"
      >
        <div class="relative aspect-[16/8] overflow-hidden bg-surface-2">
          <img
            v-if="e.image"
            :src="e.image"
            :alt="e.title"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
          <span
            v-if="e.featured"
            class="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border border-accent/40 bg-bg/70 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-accent backdrop-blur"
          >
            <DashIcon name="pin" :size="10" /> Featured
          </span>
          <div class="absolute right-3 top-3">
            <StatusPill :value="e.status" />
          </div>
        </div>

        <div class="flex flex-1 flex-col p-5">
          <div class="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2">
            <span>{{ catLabel(e.category) }}</span>
            <span class="h-1 w-1 rounded-full bg-txt-2/50" />
            <span>{{ formatDate(e.date) }}</span>
            <span v-if="orgFor(e)" class="h-1 w-1 rounded-full bg-txt-2/50" />
            <RouterLink
              v-if="orgFor(e)"
              :to="{ name: 'organizer-detail', params: { id: e.organizerId } }"
              class="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2 py-0.5 normal-case tracking-normal text-txt-2 hover:border-accent/40 hover:text-accent"
            >
              <DashIcon name="organizers" :size="10" />
              {{ orgFor(e).name }}
            </RouterLink>
          </div>
          <h3 class="mt-1.5 text-lg font-black tracking-tight text-txt">
            <RouterLink :to="{ name: 'event-detail', params: { id: e.id } }" class="hover:text-accent">
              {{ e.title }}
            </RouterLink>
          </h3>
          <p class="mt-2 text-sm text-txt-2 line-clamp-2">{{ e.summary }}</p>

          <div class="mt-4 grid grid-cols-3 gap-2 text-center">
            <div class="rounded-lg border border-border bg-surface-2 p-2">
              <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Vendus</p>
              <p class="mt-0.5 text-sm font-black tabular-nums">{{ formatNumber(soldFor(e.id)) }}</p>
            </div>
            <div class="rounded-lg border border-border bg-surface-2 p-2">
              <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Inscrits</p>
              <p class="mt-0.5 text-sm font-black tabular-nums">{{ participantsFor(e.id) }}</p>
            </div>
            <div class="rounded-lg border border-border bg-surface-2 p-2">
              <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Capacité</p>
              <p class="mt-0.5 text-sm font-black tabular-nums">{{ formatNumber(e.capacity) }}</p>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap gap-1.5">
            <span
              v-for="t in e.tags.slice(0, 4)"
              :key="t"
              class="rounded-full border border-border bg-surface-2 px-2 py-0.5 text-[10px] font-medium text-txt-2"
            >
              #{{ t }}
            </span>
          </div>

          <div class="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
            <p class="truncate text-xs text-txt-2">
              <DashIcon name="pin" :size="10" class="-mt-0.5 inline" />
              {{ e.venue }} · {{ e.city }}
            </p>
            <div class="flex items-center gap-1">
              <button
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                :title="'Ouvrir'"
                @click="openEvent(e)"
              >
                <DashIcon name="eye" :size="14" />
              </button>
              <RouterLink
                :to="{ name: 'event-edit', params: { id: e.id } }"
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                title="Modifier"
              >
                <DashIcon name="edit" :size="14" />
              </RouterLink>
              <button
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                title="Dupliquer"
                @click="onDuplicate(e)"
              >
                <DashIcon name="copy" :size="14" />
              </button>
              <button
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-accent"
                :title="e.status === 'Publié' ? 'Dépublier' : 'Publier'"
                @click="onTogglePublish(e)"
              >
                <DashIcon :name="e.status === 'Publié' ? 'eye' : 'send'" :size="14" />
              </button>
              <button
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-danger"
                title="Supprimer"
                @click="askDelete(e)"
              >
                <DashIcon name="trash" :size="14" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>

    <Card v-else class="text-center">
      <div class="py-12">
        <DashIcon name="events" :size="36" class="mx-auto text-txt-2" />
        <h3 class="mt-3 text-base font-black tracking-tight">Aucun événement ne correspond.</h3>
        <p class="mt-1 text-sm text-txt-2">Essaie d’élargir tes filtres ou crée un nouvel événement.</p>
        <Btn :to="{ name: 'event-new' }" variant="primary" size="sm" class="mt-4">
          <DashIcon name="plus" :size="14" /> Créer un événement
        </Btn>
      </div>
    </Card>

    <Modal
      :open="!!toDelete"
      title="Supprimer cet événement ?"
      desc="Cette action est définitive et supprimera aussi ses pass, participants et commandes."
      eyebrow="Confirmation"
      size="sm"
      @close="toDelete = null"
    >
      <div v-if="toDelete" class="rounded-xl border border-border bg-surface-2 p-3 text-sm">
        <p class="font-semibold text-txt">{{ toDelete.title }}</p>
        <p class="text-xs text-txt-2">{{ toDelete.city }} · {{ formatDate(toDelete.date) }}</p>
      </div>
      <template #footer>
        <Btn variant="ghost" size="sm" @click="toDelete = null">Annuler</Btn>
        <Btn variant="danger" size="sm" @click="confirmDelete">Supprimer</Btn>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatusPill from '@/components/dashboard/StatusPill.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Btn from '@/components/ui/Btn.vue'
import Card from '@/components/ui/Card.vue'
import Modal from '@/components/ui/Modal.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { CATEGORIES } from '@/data/event'
import { formatNumber } from '@/data/organizer'

const router = useRouter()
const { events, passes, participants, organizers, getOrganizer, updateEvent, deleteEvent, duplicateEvent } = useEvents()
const toasts = useToasts()

const filterCat = ref('all')
const filterStatus = ref('')
const filterOrg = ref('')
const search = ref('')
const toDelete = ref(null)

function orgFor(e) {
  return getOrganizer(e.organizerId)
}

const catFilters = [{ id: 'all', label: 'Toutes' }, ...CATEGORIES]

const publishedCount = computed(() => events.value.filter(e => e.status === 'Publié').length)
const draftCount = computed(() => events.value.filter(e => e.status === 'Brouillon').length)
const featuredCount = computed(() => events.value.filter(e => e.featured).length)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return events.value.filter(e => {
    if (filterCat.value !== 'all' && e.category !== filterCat.value) return false
    if (filterStatus.value && e.status !== filterStatus.value) return false
    if (filterOrg.value && e.organizerId !== filterOrg.value) return false
    if (q) {
      const orgName = getOrganizer(e.organizerId)?.name || ''
      const hay = [e.title, e.city, e.venue, orgName, ...(e.tags || [])].filter(Boolean).join(' ').toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})

function catLabel(id) {
  return CATEGORIES.find(c => c.id === id)?.label || id
}

function formatDate(d) {
  if (!d) return ''
  try {
    return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return d
  }
}

function soldFor(id) {
  return passes.value.filter(p => p.eventId === id).reduce((s, p) => s + (p.sold || 0), 0)
}
function participantsFor(id) {
  return participants.value.filter(p => p.eventId === id).length
}

function openEvent(e) {
  router.push({ name: 'event-detail', params: { id: e.id } })
}

function onTogglePublish(e) {
  const next = e.status === 'Publié' ? 'Brouillon' : 'Publié'
  updateEvent(e.id, { status: next })
  toasts.success(`${e.title} → ${next}.`, { title: 'Statut mis à jour' })
}

function onDuplicate(e) {
  const copy = duplicateEvent(e.id)
  if (copy) toasts.success(`Copie créée : ${copy.title}`, { title: 'Dupliqué' })
}

function askDelete(e) {
  toDelete.value = e
}
function confirmDelete() {
  if (!toDelete.value) return
  const t = toDelete.value.title
  deleteEvent(toDelete.value.id)
  toDelete.value = null
  toasts.error(`${t} supprimé.`, { title: 'Supprimé' })
}
</script>
