<template>
  <div v-if="event" class="space-y-6">
    <!-- Hero -->
    <section class="relative overflow-hidden rounded-2xl border border-border bg-surface">
      <div class="grid gap-0 lg:grid-cols-[1.4fr,1fr]">
        <div class="relative aspect-[16/8] overflow-hidden bg-surface-2 lg:aspect-auto">
          <img v-if="event.image" :src="event.image" :alt="event.title" class="h-full w-full object-cover" />
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/95 to-transparent p-5">
            <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/85">
              <span>{{ catLabel(event.category) }}</span>
              <span class="h-1 w-1 rounded-full bg-white/60" />
              <span>{{ formatDate(event.date) }}</span>
            </div>
            <h1 class="mt-1 text-2xl font-black tracking-tight text-white drop-shadow lg:text-3xl">
              {{ event.title }}
            </h1>
          </div>
        </div>
        <div class="flex flex-col justify-between gap-5 p-5">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <StatusPill :value="event.status" />
              <span
                v-if="event.featured"
                class="inline-flex items-center gap-1 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent"
              >
                <DashIcon name="pin" :size="10" /> Featured
              </span>
              <span class="font-mono text-[10px] uppercase tracking-wider text-txt-2">{{ event.id }}</span>
            </div>
            <RouterLink
              v-if="organizer"
              :to="{ name: 'organizer-detail', params: { id: organizer.id } }"
              class="mt-3 flex items-center gap-2.5 rounded-xl border border-border bg-surface-2 p-2.5 transition-colors hover:border-accent/40"
            >
              <span class="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-accent/15 text-[10px] font-black text-accent">
                {{ organizer.initials }}
              </span>
              <div class="min-w-0 flex-1">
                <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Organisé par</p>
                <p class="truncate text-sm font-semibold text-txt">{{ organizer.name }}</p>
              </div>
              <DashIcon name="chevron-right" :size="14" class="text-txt-2" />
            </RouterLink>
            <p class="mt-3 text-sm text-txt-2">{{ event.summary }}</p>
            <div class="mt-4 grid grid-cols-2 gap-2">
              <div class="rounded-xl border border-border bg-surface-2 p-3">
                <p class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-txt-2">
                  <DashIcon name="calendar" :size="10" /> Dates
                </p>
                <p class="mt-1 text-sm font-semibold text-txt">
                  {{ formatDate(event.date) }}<span v-if="event.endDate"> → {{ formatDate(event.endDate) }}</span>
                </p>
                <p class="text-[11px] text-txt-2">{{ event.startTime || '—' }} → {{ event.endTime || '—' }}</p>
              </div>
              <div class="rounded-xl border border-border bg-surface-2 p-3">
                <p class="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-txt-2">
                  <DashIcon name="pin" :size="10" /> Lieu
                </p>
                <p class="mt-1 text-sm font-semibold text-txt">{{ event.venue }}</p>
                <p class="text-[11px] text-txt-2">{{ event.city }}</p>
              </div>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <Btn :to="{ name: 'event-edit', params: { id: event.id } }" variant="secondary" size="sm">
              <DashIcon name="edit" :size="14" /> Modifier
            </Btn>
            <Btn variant="primary" size="sm" @click="onTogglePublish">
              <DashIcon :name="event.status === 'Publié' ? 'eye' : 'send'" :size="14" />
              {{ event.status === 'Publié' ? 'Dépublier' : 'Publier' }}
            </Btn>
            <Btn variant="ghost" size="sm" @click="onDuplicate">
              <DashIcon name="copy" :size="14" /> Dupliquer
            </Btn>
            <Btn variant="ghost" size="sm" class="text-danger" @click="askDelete = true">
              <DashIcon name="trash" :size="14" /> Supprimer
            </Btn>
          </div>
        </div>
      </div>
    </section>

    <!-- Tabs -->
    <Tabs v-model="tab" :tabs="tabsList" />

    <!-- Tab: Infos -->
    <section v-if="tab === 'infos'" class="grid gap-4 lg:grid-cols-3">
      <StatTile label="Capacité" :value="formatNumber(event.capacity)" sub="places" />
      <StatTile label="Inscrits" :value="formatNumber(eventParticipants.length)" :sub="`${formatNumber(checkedInCount)} check-in`" />
      <StatTile label="Vendus" :value="formatNumber(soldTotal)" :sub="`${capacityRate}% de remplissage`" :trend="12" />
      <Card class="lg:col-span-2">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">À propos</p>
        <p class="mt-2 whitespace-pre-line text-sm leading-relaxed text-txt">
          {{ event.description || 'Pas de description.' }}
        </p>

        <div v-if="event.tags?.length" class="mt-5">
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Tags</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <span
              v-for="t in event.tags"
              :key="t"
              class="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 text-[11px] text-txt-2"
            >#{{ t }}</span>
          </div>
        </div>

        <div v-if="event.lineup?.length" class="mt-5">
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Line-up</p>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <span
              v-for="l in event.lineup"
              :key="l"
              class="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] text-accent"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-accent" />{{ l }}
            </span>
          </div>
        </div>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Lieu</p>
        <p class="mt-2 text-sm font-semibold text-txt">{{ event.venue }}</p>
        <p class="text-xs text-txt-2">{{ event.address || '—' }}</p>
        <p class="mt-1 text-xs text-txt-2">{{ event.city }}</p>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Catégorie</p>
            <p class="mt-1 text-sm font-semibold">{{ catLabel(event.category) }}</p>
          </div>
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Slug</p>
            <p class="mt-1 truncate font-mono text-[11px] text-txt-2">{{ event.slug }}</p>
          </div>
        </div>
      </Card>
    </section>

    <!-- Tab: Billetterie -->
    <section v-if="tab === 'billetterie'" class="space-y-4">
      <div class="flex items-end justify-between">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">
          {{ eventPasses.length }} formule(s)
        </p>
        <Btn variant="primary" size="sm" @click="openPassModal()">
          <DashIcon name="plus" :size="14" /> Nouvelle formule
        </Btn>
      </div>
      <Card p="0">
        <div class="overflow-x-auto scrollbar-thin">
          <table class="w-full text-sm">
            <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
              <tr class="border-b border-border">
                <th class="px-5 py-3">Pass</th>
                <th class="hidden px-5 py-3 sm:table-cell">Prix</th>
                <th class="px-5 py-3">Vendus</th>
                <th class="hidden px-5 py-3 lg:table-cell">Quota</th>
                <th class="px-5 py-3">Statut</th>
                <th class="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in eventPasses" :key="p.id" class="border-b border-border/60 last:border-0 hover:bg-surface-2/40">
                <td class="px-5 py-3">
                  <p class="font-semibold text-txt">{{ p.name }}</p>
                  <p class="text-xs text-txt-2 line-clamp-1">{{ p.description }}</p>
                </td>
                <td class="hidden px-5 py-3 font-mono tabular-nums sm:table-cell">{{ formatXOF(p.price) }}</td>
                <td class="px-5 py-3">
                  <div class="font-mono text-sm tabular-nums">{{ p.sold }}/{{ p.quota }}</div>
                  <div class="mt-1 h-1 w-24 overflow-hidden rounded-full bg-surface-2">
                    <div
                      class="h-full rounded-full bg-accent"
                      :style="{ width: Math.min(100, Math.round((p.sold / Math.max(1, p.quota)) * 100)) + '%' }"
                    />
                  </div>
                </td>
                <td class="hidden px-5 py-3 font-mono text-txt-2 lg:table-cell">{{ p.quota }}</td>
                <td class="px-5 py-3"><StatusPill :value="p.status" /></td>
                <td class="px-5 py-3">
                  <div class="flex justify-end gap-1">
                    <button
                      class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                      @click="openPassModal(p)"
                      title="Modifier"
                    >
                      <DashIcon name="edit" :size="14" />
                    </button>
                    <button
                      class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-danger"
                      @click="onPassDelete(p)"
                      title="Supprimer"
                    >
                      <DashIcon name="trash" :size="14" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="!eventPasses.length">
                <td colspan="6" class="px-5 py-10 text-center text-sm text-txt-2">
                  Aucune formule. Crée la première pour ouvrir la billetterie.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </section>

    <!-- Tab: Programme -->
    <section v-if="tab === 'programme'" class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card v-for="(d, i) in program" :key="d.day || i">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">{{ d.day }}</p>
        <ul class="mt-3 space-y-3">
          <li v-for="s in d.sessions" :key="s.title" class="flex gap-3 border-l-2 border-border pl-3">
            <p class="flex-none w-12 font-mono text-xs text-accent">{{ s.time }}</p>
            <div class="min-w-0">
              <p class="text-sm font-semibold text-txt">{{ s.title }}</p>
              <p class="text-xs text-txt-2">{{ s.speaker }}</p>
            </div>
          </li>
        </ul>
      </Card>
      <Card v-if="!program.length" class="md:col-span-2 lg:col-span-3 py-10 text-center">
        <p class="text-sm text-txt-2">Pas encore de programme. Tu pourras l’ajouter dans la rubrique Contenu.</p>
      </Card>
    </section>

    <!-- Tab: Participants -->
    <section v-if="tab === 'participants'" class="space-y-4">
      <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Inscrits" :value="formatNumber(eventParticipants.length)" />
        <StatTile label="Payés" :value="formatNumber(paidCount)" />
        <StatTile label="Invités" :value="formatNumber(invitedCount)" />
        <StatTile label="Check-in" :value="formatNumber(checkedInCount)" />
      </div>
      <Card p="0">
        <div class="overflow-x-auto scrollbar-thin">
          <table class="w-full text-sm">
            <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
              <tr class="border-b border-border">
                <th class="px-5 py-3">Nom</th>
                <th class="hidden px-5 py-3 sm:table-cell">Email</th>
                <th class="hidden px-5 py-3 md:table-cell">Pass</th>
                <th class="px-5 py-3">Statut</th>
                <th class="px-5 py-3">Check-in</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="p in eventParticipants.slice(0, 12)"
                :key="p.id"
                class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
              >
                <td class="px-5 py-3">
                  <p class="font-semibold text-txt">{{ p.name }}</p>
                  <p class="text-xs text-txt-2 sm:hidden">{{ p.email }}</p>
                </td>
                <td class="hidden px-5 py-3 text-txt-2 sm:table-cell">{{ p.email }}</td>
                <td class="hidden px-5 py-3 md:table-cell">{{ p.pass }}</td>
                <td class="px-5 py-3"><StatusPill :value="p.status" /></td>
                <td class="px-5 py-3">
                  <span :class="p.checkedIn ? 'text-success' : 'text-txt-2'">
                    {{ p.checkedIn ? '✓ Validé' : 'En attente' }}
                  </span>
                </td>
              </tr>
              <tr v-if="!eventParticipants.length">
                <td colspan="5" class="px-5 py-10 text-center text-sm text-txt-2">Aucun participant pour l’instant.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="border-t border-border bg-surface-2/30 px-5 py-3 text-right">
          <RouterLink :to="{ name: 'participants' }" class="text-xs text-accent hover:underline">
            Voir tous les participants →
          </RouterLink>
        </div>
      </Card>
    </section>

    <!-- Pass modal -->
    <Modal
      :open="passModal.open"
      :title="passModal.editing ? 'Modifier la formule' : 'Nouvelle formule'"
      eyebrow="Billetterie"
      size="lg"
      @close="closePassModal"
    >
      <PassForm
        :initial="passModal.data"
        :submit-label="passModal.editing ? 'Enregistrer' : 'Créer la formule'"
        @submit="onPassSubmit"
        @cancel="closePassModal"
      />
    </Modal>

    <!-- Delete event modal -->
    <Modal
      :open="askDelete"
      title="Supprimer cet événement ?"
      desc="Cette action est définitive."
      eyebrow="Confirmation"
      size="sm"
      @close="askDelete = false"
    >
      <p class="text-sm text-txt-2">{{ event.title }}</p>
      <template #footer>
        <Btn variant="ghost" size="sm" @click="askDelete = false">Annuler</Btn>
        <Btn variant="danger" size="sm" @click="confirmDelete">Supprimer</Btn>
      </template>
    </Modal>
  </div>

  <Card v-else class="text-center py-12">
    <p class="text-sm text-txt-2">Événement introuvable.</p>
    <Btn :to="{ name: 'events' }" size="sm" class="mt-3">Retour à la liste</Btn>
  </Card>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatTile from '@/components/dashboard/StatTile.vue'
import StatusPill from '@/components/dashboard/StatusPill.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'
import Tabs from '@/components/ui/Tabs.vue'
import Modal from '@/components/ui/Modal.vue'
import PassForm from '@/components/dashboard/PassForm.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { CATEGORIES, PROGRAM_SEED } from '@/data/event'
import { formatXOF, formatNumber } from '@/data/organizer'

const route = useRoute()
const router = useRouter()
const {
  events,
  passes,
  participants,
  getOrganizer,
  updateEvent,
  deleteEvent,
  duplicateEvent,
  createPass,
  updatePass,
  deletePass
} = useEvents()
const toasts = useToasts()

const tab = ref('infos')
const askDelete = ref(false)
const passModal = reactive({ open: false, editing: null, data: {} })

const event = computed(() => events.value.find(e => e.id === route.params.id))
const organizer = computed(() => (event.value ? getOrganizer(event.value.organizerId) : null))
const eventPasses = computed(() => passes.value.filter(p => p.eventId === route.params.id))
const eventParticipants = computed(() =>
  participants.value.filter(p => p.eventId === route.params.id)
)
const paidCount = computed(() => eventParticipants.value.filter(p => p.status === 'Payé').length)
const invitedCount = computed(() => eventParticipants.value.filter(p => p.status === 'Invité').length)
const checkedInCount = computed(() => eventParticipants.value.filter(p => p.checkedIn).length)
const soldTotal = computed(() => eventPasses.value.reduce((s, p) => s + (p.sold || 0), 0))
const capacityRate = computed(() => {
  if (!event.value || !event.value.capacity) return 0
  return Math.min(100, Math.round((soldTotal.value / event.value.capacity) * 100))
})

const program = computed(() => PROGRAM_SEED[route.params.id] || [])

const tabsList = computed(() => [
  { value: 'infos', label: 'Infos' },
  { value: 'billetterie', label: 'Billetterie', count: eventPasses.value.length },
  { value: 'programme', label: 'Programme', count: program.value.length },
  { value: 'participants', label: 'Participants', count: eventParticipants.value.length }
])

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

function onTogglePublish() {
  if (!event.value) return
  const next = event.value.status === 'Publié' ? 'Brouillon' : 'Publié'
  updateEvent(event.value.id, { status: next })
  toasts.success(`${event.value.title} → ${next}.`, { title: 'Statut mis à jour' })
}

function onDuplicate() {
  if (!event.value) return
  const copy = duplicateEvent(event.value.id)
  if (copy) {
    toasts.success(`Copie créée : ${copy.title}`, { title: 'Dupliqué' })
    router.push({ name: 'event-detail', params: { id: copy.id } })
  }
}

function confirmDelete() {
  if (!event.value) return
  const t = event.value.title
  deleteEvent(event.value.id)
  askDelete.value = false
  toasts.error(`${t} supprimé.`, { title: 'Supprimé' })
  router.push({ name: 'events' })
}

function openPassModal(p) {
  passModal.editing = p ? p.id : null
  passModal.data = p ? { ...p } : { eventId: route.params.id }
  passModal.open = true
}
function closePassModal() {
  passModal.open = false
  passModal.editing = null
  passModal.data = {}
}
function onPassSubmit(data) {
  if (passModal.editing) {
    updatePass(passModal.editing, data)
    toasts.success('Formule mise à jour.', { title: 'Modifié' })
  } else {
    createPass({ ...data, eventId: route.params.id })
    toasts.success('Formule créée.', { title: 'Pass créé' })
  }
  closePassModal()
}
function onPassDelete(p) {
  deletePass(p.id)
  toasts.error(`Formule "${p.name}" supprimée.`, { title: 'Supprimé' })
}
</script>
