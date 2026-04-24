<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Plateforme"
      title="Organisateurs"
      desc="Tous les comptes organisateurs hébergés sur EventFlow."
    >
      <template #meta>
        <span class="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono">
          {{ organizers.length }} comptes
        </span>
        <span>· {{ requests.length }} demandes en attente</span>
      </template>
      <template #actions>
        <Btn variant="secondary" size="sm" @click="exportCSV">
          <DashIcon name="download" :size="14" /> Export CSV
        </Btn>
        <Btn variant="primary" size="sm" @click="openInvite = true">
          <DashIcon name="plus" :size="14" /> Onboarder un organisateur
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Total comptes" :value="formatNumber(organizers.length)" />
      <StatTile label="Actifs" :value="formatNumber(activeCount)" :sub="`${activeShare}% du parc`" :trend="6" />
      <StatTile label="MRR plateforme" :value="formatXOF(platformMRR)" sub="abonnements en cours" :trend="9" />
      <StatTile label="Demandes en attente" :value="formatNumber(requests.length)" sub="à valider" />
    </div>

    <!-- Pending requests -->
    <Card v-if="requests.length" p="0">
      <header class="flex items-center justify-between border-b border-border px-5 py-4">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-warn">À traiter</p>
          <p class="mt-0.5 text-sm text-txt">Demandes d’onboarding en attente de validation KYC</p>
        </div>
        <span class="rounded-full border border-warn/40 bg-warn/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-warn">
          {{ requests.length }} en file
        </span>
      </header>
      <ul class="divide-y divide-border">
        <li v-for="r in requests" :key="r.id" class="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex min-w-0 items-start gap-3">
            <span class="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-warn/15 text-xs font-black text-warn">
              {{ initials(r.name) }}
            </span>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <p class="truncate text-sm font-black tracking-tight text-txt">{{ r.name }}</p>
                <span class="font-mono text-[10px] uppercase tracking-wider text-txt-2">{{ countryFlag(r.country) }} {{ r.city }}</span>
              </div>
              <p class="text-xs text-txt-2">{{ r.contactName }} · {{ r.email }}</p>
              <p class="mt-1 text-xs text-txt-2/80 line-clamp-1">{{ r.note }}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span :class="['inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider', planTone(r.requestedPlan)]">
              Plan {{ r.requestedPlan }}
            </span>
            <Btn size="sm" variant="ghost" @click="onReject(r)">
              <DashIcon name="x-circle" :size="14" /> Rejeter
            </Btn>
            <Btn size="sm" variant="primary" @click="onApprove(r)">
              <DashIcon name="check-circle" :size="14" /> Valider
            </Btn>
          </div>
        </li>
      </ul>
    </Card>

    <!-- Filters -->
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
            v-model="filterPlan"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous plans</option>
            <option v-for="p in PLANS" :key="p.id" :value="p.id">{{ p.label }}</option>
          </select>
          <select
            v-model="filterCountry"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous pays</option>
            <option v-for="c in COUNTRIES" :key="c.code" :value="c.code">{{ c.flag }} {{ c.label }}</option>
          </select>
          <div class="relative">
            <DashIcon name="search" :size="14" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-txt-2" />
            <input
              v-model="search"
              type="search"
              placeholder="Nom, email, contact…"
              class="h-9 w-56 rounded-lg border border-border bg-surface-2 pl-8 pr-3 text-xs outline-none focus:border-accent/60"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Organizers table -->
    <Card p="0">
      <div class="overflow-x-auto scrollbar-thin">
        <table class="w-full text-sm">
          <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
            <tr class="border-b border-border">
              <th class="px-5 py-3">Organisateur</th>
              <th class="hidden px-3 py-3 lg:table-cell">Pays</th>
              <th class="px-3 py-3">Plan</th>
              <th class="hidden px-3 py-3 sm:table-cell">Événements</th>
              <th class="hidden px-3 py-3 md:table-cell">Revenu</th>
              <th class="px-3 py-3">Statut</th>
              <th class="hidden px-3 py-3 lg:table-cell">Dernière activité</th>
              <th class="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="o in filtered"
              :key="o.id"
              class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
            >
              <td class="px-5 py-3">
                <div class="flex items-center gap-3">
                  <span :class="['flex h-10 w-10 flex-none items-center justify-center rounded-xl text-[11px] font-black', avatarStyle(o)]">
                    {{ o.initials }}
                  </span>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <RouterLink :to="{ name: 'organizer-detail', params: { id: o.id } }" class="truncate text-sm font-black tracking-tight text-txt hover:text-accent">
                        {{ o.name }}
                      </RouterLink>
                      <DashIcon
                        v-if="o.verified"
                        name="check-circle"
                        :size="12"
                        class="flex-none text-accent"
                        :title="'Vérifié'"
                      />
                    </div>
                    <p class="truncate text-xs text-txt-2">{{ o.industry }} · {{ o.contactName }}</p>
                  </div>
                </div>
              </td>
              <td class="hidden px-3 py-3 lg:table-cell">
                <span class="text-sm">{{ countryFlag(o.country) }} {{ o.city }}</span>
              </td>
              <td class="px-3 py-3">
                <span :class="['inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider', planTone(o.plan)]">
                  {{ o.plan }}
                </span>
              </td>
              <td class="hidden px-3 py-3 sm:table-cell">
                <p class="font-mono text-sm tabular-nums">{{ stats(o.id).events }}</p>
                <p class="text-[10px] text-txt-2">{{ stats(o.id).published }} publiés</p>
              </td>
              <td class="hidden px-3 py-3 md:table-cell">
                <p class="font-mono text-sm tabular-nums">{{ formatXOF(stats(o.id).revenue) }}</p>
                <p class="text-[10px] text-txt-2">{{ formatNumber(stats(o.id).participants) }} participants</p>
              </td>
              <td class="px-3 py-3"><StatusPill :value="o.status" /></td>
              <td class="hidden px-3 py-3 text-xs text-txt-2 lg:table-cell">{{ relTime(o.lastActiveAt) }}</td>
              <td class="px-5 py-3">
                <div class="flex justify-end gap-1">
                  <RouterLink
                    :to="{ name: 'organizer-detail', params: { id: o.id } }"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                    title="Ouvrir la fiche"
                  >
                    <DashIcon name="eye" :size="14" />
                  </RouterLink>
                  <button
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt"
                    title="Email"
                    @click="contactOrg(o)"
                  >
                    <DashIcon name="mail" :size="14" />
                  </button>
                  <button
                    v-if="o.status !== 'Suspendu'"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-warn"
                    title="Suspendre"
                    @click="suspend(o)"
                  >
                    <DashIcon name="shield" :size="14" />
                  </button>
                  <button
                    v-else
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-success"
                    title="Réactiver"
                    @click="activate(o)"
                  >
                    <DashIcon name="check-circle" :size="14" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="!filtered.length">
              <td colspan="8" class="px-5 py-10 text-center text-sm text-txt-2">
                Aucun organisateur ne correspond aux filtres.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <!-- Onboard modal -->
    <Modal :open="openInvite" eyebrow="Onboarding" title="Onboarder un nouvel organisateur" size="lg" @close="openInvite = false">
      <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="submitInvite">
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Nom de la structure</span>
          <input v-model="form.name" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Contact principal</span>
          <input v-model="form.contactName" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Email</span>
          <input v-model="form.email" type="email" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Ville</span>
          <input v-model="form.city" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Pays</span>
          <select v-model="form.country" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
            <option v-for="c in COUNTRIES" :key="c.code" :value="c.code">{{ c.flag }} {{ c.label }}</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Plan attribué</span>
          <select v-model="form.plan" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
            <option v-for="p in PLANS" :key="p.id" :value="p.id">{{ p.label }}</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Statut</span>
          <select v-model="form.status" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
            <option>Actif</option>
            <option>En attente</option>
          </select>
        </label>
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Note interne</span>
          <textarea v-model="form.description" rows="2" class="w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent/60" />
        </label>
        <div class="flex justify-end gap-2 sm:col-span-2">
          <Btn variant="ghost" size="sm" type="button" @click="openInvite = false">Annuler</Btn>
          <Btn variant="primary" size="sm" type="submit">Créer le compte</Btn>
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
import { PLANS, COUNTRIES, planTone, countryFlag } from '@/data/organizers'
import { formatNumber, formatXOF } from '@/data/organizer'

const {
  organizers,
  requests,
  platformMRR,
  organizerStats,
  createOrganizer,
  suspendOrganizer,
  activateOrganizer,
  approveRequest,
  rejectRequest
} = useEvents()
const toasts = useToasts()

const filterStatus = ref('all')
const filterPlan = ref('')
const filterCountry = ref('')
const search = ref('')
const openInvite = ref(false)

const statusFilters = [
  { id: 'all', label: 'Tous' },
  { id: 'Actif', label: 'Actifs' },
  { id: 'En attente', label: 'En attente' },
  { id: 'Suspendu', label: 'Suspendus' }
]

const form = reactive({
  name: '',
  contactName: '',
  email: '',
  city: '',
  country: 'CI',
  plan: 'Pro',
  status: 'Actif',
  description: ''
})

const activeCount = computed(() => organizers.value.filter(o => o.status === 'Actif').length)
const activeShare = computed(() =>
  organizers.value.length ? Math.round((activeCount.value / organizers.value.length) * 100) : 0
)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return organizers.value.filter(o => {
    if (filterStatus.value !== 'all' && o.status !== filterStatus.value) return false
    if (filterPlan.value && o.plan !== filterPlan.value) return false
    if (filterCountry.value && o.country !== filterCountry.value) return false
    if (q && !(o.name + ' ' + o.email + ' ' + o.contactName).toLowerCase().includes(q)) return false
    return true
  })
})

function stats(id) {
  return organizerStats(id)
}

function avatarStyle(o) {
  if (o.plan === 'Enterprise') return 'bg-gradient-to-br from-accent to-accent-2 text-white'
  if (o.plan === 'Pro') return 'bg-warn/15 text-warn'
  return 'bg-surface-2 text-txt-2 border border-border'
}

function initials(name) {
  return (name || 'OR')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}

function relTime(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  const diff = Date.now() - d.getTime()
  const m = Math.floor(diff / 60000)
  if (m < 60) return `il y a ${m} min`
  const h = Math.floor(m / 60)
  if (h < 24) return `il y a ${h} h`
  const days = Math.floor(h / 24)
  if (days < 30) return `il y a ${days} j`
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
}

function suspend(o) {
  suspendOrganizer(o.id)
  toasts.warn(`${o.name} suspendu.`, { title: 'Compte suspendu' })
}
function activate(o) {
  activateOrganizer(o.id)
  toasts.success(`${o.name} réactivé.`, { title: 'Compte actif' })
}
function contactOrg(o) {
  toasts.info(`Email envoyé à ${o.email}.`, { title: 'Contact' })
}

function onApprove(r) {
  const o = approveRequest(r.id)
  toasts.success(`${r.name} validé et onboardé.`, { title: 'Onboarding' })
}
function onReject(r) {
  rejectRequest(r.id)
  toasts.error(`${r.name} rejeté.`, { title: 'Demande rejetée' })
}

function submitInvite() {
  const o = createOrganizer({ ...form })
  toasts.success(`${o.name} créé.`, { title: 'Onboarding' })
  openInvite.value = false
  form.name = ''
  form.contactName = ''
  form.email = ''
  form.city = ''
  form.description = ''
}

function exportCSV() {
  const rows = [
    ['ID', 'Nom', 'Contact', 'Email', 'Pays', 'Ville', 'Plan', 'Statut', 'Événements', 'Revenu (XOF)']
  ]
  for (const o of filtered.value) {
    const s = stats(o.id)
    rows.push([
      o.id,
      o.name,
      o.contactName,
      o.email,
      o.country,
      o.city,
      o.plan,
      o.status,
      s.events,
      s.revenue
    ])
  }
  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `organisateurs-${Date.now()}.csv`
  a.click()
  URL.revokeObjectURL(url)
  toasts.success(`${filtered.value.length} ligne(s) exportée(s).`, { title: 'CSV' })
}
</script>
