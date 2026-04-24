<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Participants"
      title="Tous tes participants"
      desc="Inscrits, payés, invités, check-in. Tout l’historique en un endroit."
    >
      <template #actions>
        <Btn variant="secondary" size="sm" @click="exportCSV">
          <DashIcon name="download" :size="14" /> Export CSV
        </Btn>
        <Btn variant="primary" size="sm" @click="openAddModal">
          <DashIcon name="plus" :size="14" /> Ajouter
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Inscrits" :value="formatNumber(participants.length)" />
      <StatTile label="Payés" :value="formatNumber(paidCount)" :sub="`${paidShare}%`" />
      <StatTile label="Invités" :value="formatNumber(invitedCount)" />
      <StatTile label="Check-in" :value="formatNumber(checkedInCount)" :sub="`${checkinRate}%`" :trend="8" />
    </div>

    <div class="rounded-2xl border border-border bg-surface p-4">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="s in statusFilters"
            :key="s.id"
            type="button"
            :class="[
              'h-8 rounded-full border px-3 text-xs font-semibold transition-colors',
              filterStatus === s.id
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
            ]"
            @click="filterStatus = s.id"
          >
            {{ s.label }}
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <select
            v-model="filterEvent"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous les événements</option>
            <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title }}</option>
          </select>
          <div class="relative">
            <DashIcon name="search" :size="14" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-txt-2" />
            <input
              v-model="search"
              type="search"
              placeholder="Nom, email…"
              class="h-9 w-56 rounded-lg border border-border bg-surface-2 pl-8 pr-3 text-xs outline-none focus:border-accent/60"
            />
          </div>
        </div>
      </div>
    </div>

    <Card p="0">
      <div
        v-if="selected.length"
        class="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-accent/5 px-5 py-2.5"
      >
        <p class="text-xs font-semibold text-accent">{{ selected.length }} sélectionné(s)</p>
        <div class="flex flex-wrap gap-2">
          <Btn size="sm" variant="secondary" @click="bulkCheckin">
            <DashIcon name="checkin" :size="14" /> Valider check-in
          </Btn>
          <Btn size="sm" variant="ghost" @click="selected = []">Tout désélectionner</Btn>
        </div>
      </div>
      <div class="overflow-x-auto scrollbar-thin">
        <table class="w-full text-sm">
          <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
            <tr class="border-b border-border">
              <th class="pl-5 pr-2 py-3 w-8">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  :indeterminate.prop="someSelected"
                  class="h-4 w-4 rounded border-border bg-surface-2 text-accent focus:ring-accent-soft"
                  @change="toggleAll"
                />
              </th>
              <th class="px-3 py-3">Nom</th>
              <th class="hidden px-3 py-3 sm:table-cell">Email</th>
              <th class="hidden px-3 py-3 lg:table-cell">Événement</th>
              <th class="hidden px-3 py-3 md:table-cell">Pass</th>
              <th class="px-3 py-3">Statut</th>
              <th class="px-3 py-3">Check-in</th>
              <th class="px-3 py-3 text-right pr-5">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="p in filtered"
              :key="p.id"
              class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
            >
              <td class="pl-5 pr-2 py-3">
                <input
                  type="checkbox"
                  :checked="selected.includes(p.id)"
                  class="h-4 w-4 rounded border-border bg-surface-2 text-accent focus:ring-accent-soft"
                  @change="toggleOne(p.id)"
                />
              </td>
              <td class="px-3 py-3">
                <div class="flex items-center gap-3">
                  <span class="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-accent/15 text-[11px] font-black text-accent">
                    {{ initials(p.name) }}
                  </span>
                  <div class="min-w-0">
                    <p class="font-semibold text-txt">{{ p.name }}</p>
                    <p class="text-xs text-txt-2 sm:hidden">{{ p.email }}</p>
                  </div>
                </div>
              </td>
              <td class="hidden px-3 py-3 text-txt-2 sm:table-cell">{{ p.email }}</td>
              <td class="hidden px-3 py-3 text-xs text-txt-2 lg:table-cell">{{ eventTitle(p.eventId) }}</td>
              <td class="hidden px-3 py-3 md:table-cell">{{ p.pass }}</td>
              <td class="px-3 py-3"><StatusPill :value="p.status" /></td>
              <td class="px-3 py-3">
                <button
                  :class="[
                    'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors',
                    p.checkedIn
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
                  ]"
                  @click="toggleCheckin(p.id)"
                >
                  <DashIcon name="checkin" :size="12" />
                  {{ p.checkedIn ? 'Validé' : 'Valider' }}
                </button>
              </td>
              <td class="px-3 py-3 text-right pr-5">
                <div class="flex justify-end gap-1">
                  <button
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                    title="Email"
                    @click="onEmail(p)"
                  >
                    <DashIcon name="mail" :size="14" />
                  </button>
                  <button
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-danger"
                    title="Supprimer"
                    @click="onDelete(p)"
                  >
                    <DashIcon name="trash" :size="14" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="!filtered.length">
              <td colspan="8" class="px-5 py-10 text-center text-sm text-txt-2">
                Aucun participant ne correspond aux filtres.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <!-- Add modal -->
    <Modal :open="addOpen" title="Ajouter un participant" eyebrow="Manuel" size="lg" @close="addOpen = false">
      <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="submitAdd">
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Nom complet *</span>
          <input v-model="addForm.name" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Email *</span>
          <input v-model="addForm.email" type="email" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Téléphone</span>
          <input v-model="addForm.phone" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Événement</span>
          <select v-model="addForm.eventId" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
            <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title }}</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Pass</span>
          <input v-model="addForm.pass" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" placeholder="Standard" />
        </label>
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Statut</span>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="s in ['Payé', 'Invité', 'En attente', 'Check-in']"
              :key="s"
              type="button"
              :class="[
                'h-9 rounded-full border px-3 text-xs font-semibold transition-colors',
                addForm.status === s
                  ? 'border-accent/40 bg-accent/10 text-accent'
                  : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
              ]"
              @click="addForm.status = s"
            >{{ s }}</button>
          </div>
        </label>
        <div class="flex items-center justify-end gap-2 sm:col-span-2">
          <Btn variant="ghost" size="sm" type="button" @click="addOpen = false">Annuler</Btn>
          <Btn variant="primary" size="sm" type="submit">Créer</Btn>
        </div>
      </form>
    </Modal>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatTile from '@/components/dashboard/StatTile.vue'
import StatusPill from '@/components/dashboard/StatusPill.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'
import Modal from '@/components/ui/Modal.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { formatNumber } from '@/data/organizer'

const {
  events,
  participants,
  createParticipant,
  deleteParticipant,
  toggleCheckin: storeToggleCheckin,
  updateParticipant
} = useEvents()
const toasts = useToasts()

const filterStatus = ref('all')
const filterEvent = ref('')
const search = ref('')
const selected = ref([])
const addOpen = ref(false)

const statusFilters = [
  { id: 'all', label: 'Tous' },
  { id: 'Payé', label: 'Payés' },
  { id: 'Invité', label: 'Invités' },
  { id: 'Check-in', label: 'Check-in' },
  { id: 'En attente', label: 'En attente' }
]

const addForm = reactive({
  name: '',
  email: '',
  phone: '',
  eventId: '',
  pass: 'Standard',
  status: 'Payé'
})

const paidCount = computed(() => participants.value.filter(p => p.status === 'Payé').length)
const invitedCount = computed(() => participants.value.filter(p => p.status === 'Invité').length)
const checkedInCount = computed(() => participants.value.filter(p => p.checkedIn).length)
const paidShare = computed(() =>
  participants.value.length ? Math.round((paidCount.value / participants.value.length) * 100) : 0
)
const checkinRate = computed(() =>
  participants.value.length ? Math.round((checkedInCount.value / participants.value.length) * 100) : 0
)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return participants.value.filter(p => {
    if (filterStatus.value !== 'all' && p.status !== filterStatus.value) return false
    if (filterEvent.value && p.eventId !== filterEvent.value) return false
    if (q && !(p.name + ' ' + p.email).toLowerCase().includes(q)) return false
    return true
  })
})

const allSelected = computed(() => filtered.value.length > 0 && filtered.value.every(p => selected.value.includes(p.id)))
const someSelected = computed(() =>
  filtered.value.some(p => selected.value.includes(p.id)) && !allSelected.value
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filtered.value.map(p => p.id)
}
function toggleOne(id) {
  const i = selected.value.indexOf(id)
  if (i === -1) selected.value.push(id)
  else selected.value.splice(i, 1)
}
function bulkCheckin() {
  let n = 0
  for (const id of selected.value) {
    const p = participants.value.find(x => x.id === id)
    if (p && !p.checkedIn) {
      storeToggleCheckin(id)
      n++
    }
  }
  selected.value = []
  toasts.success(`${n} check-in validé(s).`, { title: 'Bulk action' })
}

function toggleCheckin(id) {
  const p = storeToggleCheckin(id)
  if (p) {
    toasts.success(`${p.name} : ${p.checkedIn ? 'check-in validé' : 'check-in retiré'}.`, { title: 'Check-in' })
  }
}

function onEmail(p) {
  toasts.info(`Email envoyé à ${p.email}.`, { title: 'Confirmation envoyée' })
}

function onDelete(p) {
  deleteParticipant(p.id)
  selected.value = selected.value.filter(id => id !== p.id)
  toasts.error(`${p.name} supprimé.`, { title: 'Supprimé' })
}

function eventTitle(id) {
  return events.value.find(e => e.id === id)?.title || '—'
}

function initials(name) {
  return (name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}

function exportCSV() {
  const rows = [
    ['ID', 'Nom', 'Email', 'Téléphone', 'Événement', 'Pass', 'Statut', 'Check-in']
  ]
  for (const p of filtered.value) {
    rows.push([
      p.id,
      p.name,
      p.email,
      p.phone || '',
      eventTitle(p.eventId),
      p.pass,
      p.status,
      p.checkedIn ? 'Oui' : 'Non'
    ])
  }
  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `participants-${Date.now()}.csv`
  a.click()
  URL.revokeObjectURL(url)
  toasts.success(`${filtered.value.length} ligne(s) exportée(s).`, { title: 'CSV' })
}

function openAddModal() {
  addForm.name = ''
  addForm.email = ''
  addForm.phone = ''
  addForm.eventId = events.value[0]?.id || ''
  addForm.pass = 'Standard'
  addForm.status = 'Payé'
  addOpen.value = true
}
function submitAdd() {
  const p = createParticipant({ ...addForm })
  toasts.success(`${p.name} ajouté.`, { title: 'Participant créé' })
  addOpen.value = false
}
</script>
