<template>
  <div v-if="org" class="space-y-6">
    <!-- Hero -->
    <section class="relative overflow-hidden rounded-2xl border border-border bg-surface">
      <div
        class="absolute inset-0 opacity-60"
        :class="org.plan === 'Enterprise' ? 'bg-gradient-to-br from-accent/15 via-transparent to-transparent' : 'bg-gradient-to-br from-warn/10 via-transparent to-transparent'"
        aria-hidden="true"
      />
      <div class="relative grid gap-5 p-6 lg:grid-cols-[auto,1fr,auto] lg:items-center">
        <span :class="['flex h-20 w-20 flex-none items-center justify-center rounded-2xl text-xl font-black', avatarStyle]">
          {{ org.initials }}
        </span>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-2xl font-black tracking-tight text-txt sm:text-3xl">{{ org.name }}</h1>
            <DashIcon v-if="org.verified" name="check-circle" :size="16" class="text-accent" />
            <span :class="['inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider', planTone(org.plan)]">
              {{ org.plan }}
            </span>
            <StatusPill :value="org.status" />
          </div>
          <p class="mt-2 max-w-2xl text-sm text-txt-2">{{ org.description }}</p>
          <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-txt-2">
            <span class="flex items-center gap-1.5">
              <DashIcon name="pin" :size="12" />
              {{ countryFlag(org.country) }} {{ org.city }}, {{ countryLabel(org.country) }}
            </span>
            <span class="flex items-center gap-1.5">
              <DashIcon name="briefcase" :size="12" />
              {{ org.industry }}
            </span>
            <span class="flex items-center gap-1.5">
              <DashIcon name="calendar" :size="12" />
              Membre depuis {{ formatDate(org.createdAt) }}
            </span>
            <span class="font-mono">{{ org.id }}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 lg:justify-end">
          <Btn variant="secondary" size="sm" @click="onContact">
            <DashIcon name="mail" :size="14" /> Contacter
          </Btn>
          <Btn
            v-if="org.status !== 'Suspendu'"
            variant="ghost"
            size="sm"
            class="text-warn"
            @click="onSuspend"
          >
            <DashIcon name="shield" :size="14" /> Suspendre
          </Btn>
          <Btn
            v-else
            variant="primary"
            size="sm"
            @click="onActivate"
          >
            <DashIcon name="check-circle" :size="14" /> Réactiver
          </Btn>
        </div>
      </div>
    </section>

    <!-- KPIs -->
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Événements" :value="formatNumber(stats.events)" :sub="`${stats.published} publiés`" />
      <StatTile label="Billets vendus" :value="formatNumber(stats.sold)" />
      <StatTile label="Revenu généré" :value="formatXOF(stats.revenue)" :trend="14" />
      <StatTile label="Participants" :value="formatNumber(stats.participants)" />
    </div>

    <Tabs v-model="tab" :tabs="tabsList" />

    <!-- Vue d’ensemble -->
    <section v-if="tab === 'overview'" class="grid gap-4 lg:grid-cols-3">
      <Card class="lg:col-span-2">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Évolution des ventes (30j)</p>
        <Sparkline class="mt-4" :data="salesSeries" :height="140" color="rgb(242 78 139)" />
        <p class="mt-3 text-xs text-txt-2">
          Pic de ventes le {{ peakDay }} · taux de conversion estimé
          <span class="font-mono text-success">3.8%</span>.
        </p>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Profil &amp; contacts</p>
        <ul class="mt-3 space-y-2.5 text-sm">
          <li class="flex items-start gap-2.5">
            <DashIcon name="participants" :size="14" class="mt-0.5 flex-none text-txt-2" />
            <div>
              <p class="text-txt">{{ org.contactName }}</p>
              <p class="text-xs text-txt-2">Contact principal</p>
            </div>
          </li>
          <li class="flex items-start gap-2.5">
            <DashIcon name="mail" :size="14" class="mt-0.5 flex-none text-txt-2" />
            <a class="text-accent hover:underline" :href="`mailto:${org.email}`">{{ org.email }}</a>
          </li>
          <li v-if="org.phone" class="flex items-start gap-2.5">
            <DashIcon name="bell" :size="14" class="mt-0.5 flex-none text-txt-2" />
            <span class="font-mono text-txt-2">{{ org.phone }}</span>
          </li>
          <li v-if="org.website" class="flex items-start gap-2.5">
            <DashIcon name="globe" :size="14" class="mt-0.5 flex-none text-txt-2" />
            <a class="truncate text-accent hover:underline" :href="org.website" target="_blank" rel="noopener">
              {{ org.website.replace(/^https?:\/\//, '') }}
            </a>
          </li>
          <li class="flex items-start gap-2.5">
            <DashIcon name="staff" :size="14" class="mt-0.5 flex-none text-txt-2" />
            <span>{{ org.membersCount }} membre(s) actif(s)</span>
          </li>
        </ul>
      </Card>

      <Card class="lg:col-span-3">
        <div class="flex items-center justify-between">
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Activité récente</p>
          <span class="font-mono text-[10px] uppercase tracking-wider text-txt-2/80">
            {{ relTime(org.lastActiveAt) }} — dernière connexion
          </span>
        </div>
        <ul class="mt-3 space-y-3">
          <li v-for="a in activity" :key="a.id" class="flex items-start gap-3">
            <span :class="['mt-1 h-2 w-2 flex-none rounded-full', a.tone === 'success' ? 'bg-success' : a.tone === 'warn' ? 'bg-warn' : 'bg-accent']" />
            <div class="min-w-0">
              <p class="text-sm text-txt">{{ a.text }}</p>
              <p class="text-[11px] uppercase tracking-wider text-txt-2/80">{{ a.when }}</p>
            </div>
          </li>
        </ul>
      </Card>
    </section>

    <!-- Événements -->
    <section v-if="tab === 'events'" class="space-y-3">
      <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">
        {{ orgEvents.length }} événement(s)
      </p>
      <div v-if="orgEvents.length" class="grid gap-4 lg:grid-cols-2">
        <article
          v-for="e in orgEvents"
          :key="e.id"
          class="group flex gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-accent/30"
        >
          <div class="h-24 w-32 flex-none overflow-hidden rounded-lg bg-surface-2">
            <img v-if="e.image" :src="e.image" :alt="e.title" class="h-full w-full object-cover" />
          </div>
          <div class="flex min-w-0 flex-1 flex-col">
            <div class="flex items-start justify-between gap-2">
              <RouterLink :to="{ name: 'event-detail', params: { id: e.id } }" class="text-sm font-black tracking-tight hover:text-accent">
                {{ e.title }}
              </RouterLink>
              <StatusPill :value="e.status" />
            </div>
            <p class="text-xs text-txt-2">{{ formatDate(e.date) }} · {{ e.city }}</p>
            <p class="mt-1 line-clamp-2 text-xs text-txt-2/80">{{ e.summary }}</p>
            <div class="mt-2 flex items-center justify-between">
              <p class="font-mono text-[11px] tabular-nums text-txt-2">
                {{ formatNumber(soldFor(e.id)) }}/{{ formatNumber(e.capacity) }} billets
              </p>
              <RouterLink :to="{ name: 'event-detail', params: { id: e.id } }" class="text-xs text-accent hover:underline">
                Ouvrir →
              </RouterLink>
            </div>
          </div>
        </article>
      </div>
      <Card v-else class="text-center py-12">
        <DashIcon name="events" :size="36" class="mx-auto text-txt-2" />
        <p class="mt-3 text-sm text-txt-2">Aucun événement publié pour cet organisateur.</p>
      </Card>
    </section>

    <!-- Équipe -->
    <section v-if="tab === 'team'" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="m in mockMembers"
        :key="m.email"
        class="rounded-2xl border border-border bg-surface p-5"
      >
        <div class="flex items-center gap-3">
          <span class="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-accent/15 text-sm font-black text-accent">
            {{ initials(m.name) }}
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-black text-txt">{{ m.name }}</p>
            <p class="truncate text-xs text-txt-2">{{ m.email }}</p>
          </div>
          <StatusPill :value="m.status" />
        </div>
        <div class="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Rôle</p>
            <p class="mt-0.5 font-semibold">{{ m.role }}</p>
          </div>
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Périmètre</p>
            <p class="mt-0.5 truncate">{{ m.scope }}</p>
          </div>
        </div>
      </article>
      <Card v-if="!mockMembers.length" class="text-center py-12 sm:col-span-2 lg:col-span-3">
        <p class="text-sm text-txt-2">Aucun membre pour le moment.</p>
      </Card>
    </section>

    <!-- Facturation -->
    <section v-if="tab === 'billing'" class="grid gap-4 lg:grid-cols-3">
      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Plan en cours</p>
        <p class="mt-3 text-2xl font-black tracking-tight">{{ org.plan }}</p>
        <p class="mt-1 font-mono text-sm text-txt-2 tabular-nums">
          {{ formatXOF(org.monthlyFee) }}
          <span class="text-xs">/ mois</span>
        </p>
        <div class="mt-4 space-y-2 text-xs text-txt-2">
          <p>· Événements illimités</p>
          <p>· Multi-staff & permissions</p>
          <p>· Check-in plein écran</p>
          <p v-if="org.plan !== 'Starter'">· Analytics avancées</p>
          <p v-if="org.plan === 'Enterprise'">· Account manager dédié</p>
        </div>
      </Card>

      <Card class="lg:col-span-2" p="0">
        <header class="border-b border-border px-5 py-4">
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Historique des paiements</p>
        </header>
        <table class="w-full text-sm">
          <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
            <tr class="border-b border-border">
              <th class="px-5 py-3">Période</th>
              <th class="px-5 py-3">Montant</th>
              <th class="px-5 py-3">Statut</th>
              <th class="hidden px-5 py-3 sm:table-cell">Référence</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(p, i) in billingHistory" :key="p.ref" class="border-b border-border/60 last:border-0">
              <td class="px-5 py-3">{{ p.period }}</td>
              <td class="px-5 py-3 font-mono tabular-nums">{{ formatXOF(p.amount) }}</td>
              <td class="px-5 py-3"><StatusPill :value="p.status" /></td>
              <td class="hidden px-5 py-3 font-mono text-[11px] text-txt-2 sm:table-cell">{{ p.ref }}</td>
            </tr>
          </tbody>
        </table>
      </Card>
    </section>
  </div>

  <Card v-else class="text-center py-12">
    <p class="text-sm text-txt-2">Organisateur introuvable.</p>
    <Btn :to="{ name: 'organizers' }" size="sm" class="mt-3">Retour à la liste</Btn>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatTile from '@/components/dashboard/StatTile.vue'
import StatusPill from '@/components/dashboard/StatusPill.vue'
import Sparkline from '@/components/dashboard/Sparkline.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'
import Tabs from '@/components/ui/Tabs.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { planTone, countryFlag, countryLabel } from '@/data/organizers'
import { formatNumber, formatXOF } from '@/data/organizer'

const route = useRoute()
const router = useRouter()
const {
  getOrganizer,
  eventsByOrganizer,
  organizerStats,
  passes,
  suspendOrganizer,
  activateOrganizer
} = useEvents()
const toasts = useToasts()

const tab = ref('overview')

const org = computed(() => getOrganizer(route.params.id))
const orgEvents = computed(() => (org.value ? eventsByOrganizer(org.value.id) : []))
const stats = computed(() => (org.value ? organizerStats(org.value.id) : { events: 0, published: 0, sold: 0, revenue: 0, participants: 0 }))

const tabsList = computed(() => [
  { value: 'overview', label: 'Vue d’ensemble' },
  { value: 'events', label: 'Événements', count: orgEvents.value.length },
  { value: 'team', label: 'Équipe', count: org.value?.membersCount || 0 },
  { value: 'billing', label: 'Facturation' }
])

const avatarStyle = computed(() => {
  if (!org.value) return ''
  if (org.value.plan === 'Enterprise') return 'bg-gradient-to-br from-accent to-accent-2 text-white shadow-soft'
  if (org.value.plan === 'Pro') return 'bg-warn/15 text-warn'
  return 'bg-surface-2 text-txt-2 border border-border'
})

// Static synthetic series, deterministic per organizer id
const salesSeries = computed(() => {
  if (!org.value) return []
  const seed = (org.value.id || '')
    .split('')
    .reduce((s, c) => s + c.charCodeAt(0), 0)
  const arr = []
  let v = 8 + (seed % 12)
  for (let i = 0; i < 30; i++) {
    v += ((seed * (i + 1)) % 7) - 2
    if (v < 4) v = 4
    arr.push(v)
  }
  return arr
})

const peakDay = computed(() => {
  const days = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']
  const i = (org.value?.id || '').length % 7
  return days[i]
})

const activity = computed(() => {
  if (!org.value) return []
  const base = [
    { id: 'a1', tone: 'success', text: `Événement « ${orgEvents.value[0]?.title || '—'} » publié`, when: 'il y a 2 j' },
    { id: 'a2', tone: 'warn', text: 'Plan upgrade demandé (Pro → Enterprise)', when: 'il y a 5 j' },
    { id: 'a3', tone: 'success', text: `${stats.value.sold} billets cumulés à ce jour`, when: 'cette semaine' },
    { id: 'a4', tone: 'accent', text: 'Connexion depuis un nouveau navigateur', when: relTime(org.value.lastActiveAt) },
    { id: 'a5', tone: 'success', text: 'Nouvelle équipière ajoutée (Editor)', when: 'il y a 8 j' }
  ]
  return base
})

// Mock team for the organizer
const mockMembers = computed(() => {
  if (!org.value) return []
  const list = [
    { name: org.value.contactName, email: org.value.email, role: 'Owner', scope: 'Tous événements', status: 'Actif' }
  ]
  if (org.value.membersCount >= 2) list.push({ name: 'Awa Bamba', email: 'awa.b@' + emailDomain(org.value.email), role: 'Admin', scope: 'Billetterie', status: 'Actif' })
  if (org.value.membersCount >= 3) list.push({ name: 'Kofi Agyeman', email: 'kofi.a@' + emailDomain(org.value.email), role: 'Editor', scope: 'Communication', status: 'Actif' })
  if (org.value.membersCount >= 4) list.push({ name: 'Lina Hachim', email: 'lina.h@' + emailDomain(org.value.email), role: 'Scanner', scope: 'Check-in', status: 'Actif' })
  if (org.value.membersCount >= 5) list.push({ name: 'Yves Anouma', email: 'yves.a@' + emailDomain(org.value.email), role: 'Viewer', scope: 'Reporting', status: 'Invité' })
  return list
})

const billingHistory = computed(() => {
  if (!org.value) return []
  const months = ['Avril 2026', 'Mars 2026', 'Février 2026', 'Janvier 2026', 'Décembre 2025']
  return months.map((m, i) => ({
    period: m,
    amount: org.value.monthlyFee,
    status: i === 0 && org.value.status === 'Suspendu' ? 'Remboursé' : 'Payé',
    ref: 'INV-' + String(20240 - i).padStart(5, '0')
  }))
})

function soldFor(eventId) {
  return passes.value.filter(p => p.eventId === eventId).reduce((s, p) => s + (p.sold || 0), 0)
}

function emailDomain(email) {
  return (email || '').split('@')[1] || 'eventflow.africa'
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

function formatDate(d) {
  if (!d) return '—'
  try {
    return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return d
  }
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

function onContact() {
  toasts.info(`Email envoyé à ${org.value.email}.`, { title: 'Contact envoyé' })
}
function onSuspend() {
  suspendOrganizer(org.value.id)
  toasts.warn(`${org.value.name} suspendu.`, { title: 'Compte suspendu' })
}
function onActivate() {
  activateOrganizer(org.value.id)
  toasts.success(`${org.value.name} réactivé.`, { title: 'Compte actif' })
}
</script>
