<template>
  <div class="space-y-6">
    <PageHeader eyebrow="Plateforme" :title="greeting">
      <template #desc>
        Vue temps réel de l’activité des organisateurs hébergés sur EventFlow.
      </template>
      <template #meta>
        <span class="flex items-center gap-1.5">
          <span class="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          <span class="font-bold uppercase tracking-[0.18em] text-success">Live</span>
        </span>
        <span>· {{ liveEventsCount }} événements en cours · {{ activeOrgs }} organisateurs actifs</span>
      </template>
      <template #actions>
        <Btn :to="{ name: 'analytics' }" variant="secondary" size="sm">
          <DashIcon name="analytics" :size="14" /> Analytics
        </Btn>
        <Btn :to="{ name: 'organizers' }" variant="primary" size="sm">
          <DashIcon name="organizers" :size="14" /> Organisateurs
        </Btn>
      </template>
    </PageHeader>

    <!-- Top KPIs -->
    <section class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile
        label="Organisateurs actifs"
        :value="formatNumber(activeOrgs)"
        :sub="`sur ${formatNumber(organizers.length)} comptes`"
        :trend="6"
      />
      <StatTile
        label="Événements publiés"
        :value="formatNumber(publishedEvents)"
        :sub="`${formatNumber(events.length)} au total`"
        :trend="11"
      />
      <StatTile
        label="MRR plateforme"
        :value="formatXOF(platformMRR)"
        sub="abonnements en cours"
        :trend="9"
      />
      <StatTile
        label="Volume billets"
        :value="formatNumber(totalSold)"
        :sub="formatXOF(totalRevenue) + ' GMV'"
        :trend="14"
      />
    </section>

    <!-- Sparklines + alerts -->
    <section class="grid gap-3 lg:grid-cols-3">
      <Card class="lg:col-span-2">
        <div class="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">
              Croissance organisateurs · 30 jours
            </p>
            <p class="mt-1 text-2xl font-black tabular-nums">{{ orgSeries[orgSeries.length - 1] }}</p>
            <p class="text-xs text-success">
              ▲ {{ orgSeries[orgSeries.length - 1] - orgSeries[0] }} comptes ce mois-ci
            </p>
          </div>
          <div class="text-right text-xs text-txt-2">
            <p>MRR : <span class="font-mono text-txt">{{ mrrSeries[mrrSeries.length - 1] }}M XOF</span></p>
            <p>ARPA : <span class="font-mono text-txt">{{ arpa }} XOF / mois</span></p>
          </div>
        </div>
        <Sparkline class="mt-4" :data="orgSeries" :height="120" color="rgb(242 78 139)" />
      </Card>

      <Card>
        <div class="flex items-center justify-between">
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Alertes plateforme</p>
          <span class="text-[10px] font-bold uppercase tracking-wider text-txt-2/80">
            {{ ALERTS.length + requests.length }} actives
          </span>
        </div>
        <div class="mt-3 space-y-2">
          <div
            v-if="requests.length"
            class="rounded-xl border border-warn/40 bg-warn/5 p-3"
          >
            <p class="text-sm font-semibold text-warn">{{ requests.length }} demande(s) d’onboarding</p>
            <p class="mt-1 text-xs text-txt-2 line-clamp-1">
              {{ requests[0].name }}{{ requests.length > 1 ? ` + ${requests.length - 1} autres` : '' }}
            </p>
            <RouterLink :to="{ name: 'organizers' }" class="mt-2 inline-block text-[11px] text-warn hover:underline">
              Traiter →
            </RouterLink>
          </div>
          <div
            v-for="a in ALERTS"
            :key="a.id"
            :class="[
              'rounded-xl border p-3',
              a.tone === 'danger' && 'border-danger/40 bg-danger/5',
              a.tone === 'warn' && 'border-warn/40 bg-warn/5',
              a.tone === 'info' && 'border-accent/40 bg-accent/5'
            ]"
          >
            <p class="text-sm font-semibold text-txt">{{ a.title }}</p>
            <p class="mt-1 text-xs text-txt-2">{{ a.desc }}</p>
            <p class="mt-1 text-[10px] uppercase tracking-wider text-txt-2/70">{{ a.at }}</p>
          </div>
        </div>
      </Card>
    </section>

    <!-- Top organizers + Geo split -->
    <section class="grid gap-3 lg:grid-cols-3">
      <Card class="lg:col-span-2" p="0">
        <header class="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Top organisateurs</p>
            <p class="mt-0.5 text-xs text-txt-2">Classés par revenu généré sur leurs événements.</p>
          </div>
          <RouterLink :to="{ name: 'organizers' }" class="text-xs text-accent hover:underline">
            Tous →
          </RouterLink>
        </header>
        <ul class="divide-y divide-border">
          <li
            v-for="(o, i) in topOrgs"
            :key="o.id"
            class="flex items-center gap-3 px-5 py-3"
          >
            <span class="w-6 font-mono text-xs text-txt-2 tabular-nums">{{ String(i + 1).padStart(2, '0') }}</span>
            <span :class="['flex h-9 w-9 flex-none items-center justify-center rounded-lg text-[10px] font-black', avatarStyle(o)]">
              {{ o.initials }}
            </span>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <RouterLink :to="{ name: 'organizer-detail', params: { id: o.id } }" class="truncate text-sm font-semibold text-txt hover:text-accent">
                  {{ o.name }}
                </RouterLink>
                <DashIcon v-if="o.verified" name="check-circle" :size="11" class="flex-none text-accent" />
              </div>
              <p class="truncate text-xs text-txt-2">
                {{ countryFlag(o.country) }} {{ o.city }} · {{ o.industry }}
              </p>
            </div>
            <div class="text-right">
              <p class="font-mono text-sm tabular-nums">{{ formatXOF(o.revenue) }}</p>
              <p class="text-[10px] text-txt-2">{{ o.events }} évts</p>
            </div>
            <span :class="['ml-2 hidden rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:inline-flex', planTone(o.plan)]">
              {{ o.plan }}
            </span>
          </li>
        </ul>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Répartition par pays</p>
        <ul class="mt-3 space-y-2.5">
          <li v-for="g in geoSplit" :key="g.country">
            <div class="flex items-center justify-between text-xs">
              <span class="text-txt">{{ countryFlag(g.country) }} {{ countryLabel(g.country) }}</span>
              <span class="font-mono tabular-nums text-txt-2">
                {{ g.count }}
                <span class="text-txt-2/70">({{ g.share }}%)</span>
              </span>
            </div>
            <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div class="h-full rounded-full bg-accent-2" :style="{ width: g.share * 2 + '%' }" />
            </div>
          </li>
        </ul>
        <div class="mt-4 rounded-xl border border-border bg-surface-2 p-3 text-xs text-txt-2">
          <p class="font-semibold text-txt">{{ geoSplit.length }} pays couverts</p>
          <p class="mt-0.5">Top : {{ countryLabel(geoSplit[0]?.country) }} · {{ geoSplit[0]?.count }} comptes</p>
        </div>
      </Card>
    </section>

    <!-- Recent platform activity + upcoming events -->
    <section class="grid gap-3 lg:grid-cols-3">
      <Card class="lg:col-span-2" p="0">
        <header class="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Prochains événements (toute la plateforme)</p>
            <p class="mt-0.5 text-xs text-txt-2">Tous organisateurs confondus, classés par date.</p>
          </div>
          <RouterLink :to="{ name: 'events' }" class="text-xs text-accent hover:underline">Tous →</RouterLink>
        </header>
        <ul class="divide-y divide-border">
          <li
            v-for="e in upcoming.slice(0, 5)"
            :key="e.id"
            class="flex items-center gap-3 px-5 py-3"
          >
            <div class="h-12 w-12 flex-none overflow-hidden rounded-lg bg-surface-2">
              <img v-if="e.image" :src="e.image" :alt="e.title" class="h-full w-full object-cover" loading="lazy" />
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <RouterLink :to="{ name: 'event-detail', params: { id: e.id } }" class="truncate text-sm font-semibold text-txt hover:text-accent">
                  {{ e.title }}
                </RouterLink>
                <StatusPill :value="e.status" />
              </div>
              <p class="truncate text-xs text-txt-2">
                {{ formatDate(e.date) }} · {{ e.city }}
                <span v-if="organizerOf(e)">·
                  <RouterLink :to="{ name: 'organizer-detail', params: { id: e.organizerId } }" class="text-accent hover:underline">
                    {{ organizerOf(e).name }}
                  </RouterLink>
                </span>
              </p>
            </div>
            <p class="hidden text-xs text-txt-2 sm:block font-mono">
              {{ formatNumber(soldFor(e.id)) }}/{{ formatNumber(e.capacity) }}
            </p>
          </li>
          <li v-if="!upcoming.length" class="px-5 py-10 text-center text-sm text-txt-2">
            Aucun événement publié actuellement.
          </li>
        </ul>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Activité récente</p>
        <ul class="mt-3 space-y-3">
          <li v-for="a in ACTIVITY" :key="a.id" class="flex items-start gap-3">
            <span class="mt-1 h-2 w-2 flex-none rounded-full bg-accent" />
            <div class="min-w-0">
              <p class="text-sm text-txt">
                <span class="font-semibold">{{ a.who }}</span>
                <span class="text-txt-2"> {{ a.what }}</span>
              </p>
              <p class="text-[11px] uppercase tracking-wider text-txt-2/80">{{ a.when }}</p>
            </div>
          </li>
        </ul>
      </Card>
    </section>

    <!-- Plans split + recent orders -->
    <section class="grid gap-3 lg:grid-cols-3">
      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Répartition par plan</p>
        <ul class="mt-4 space-y-3">
          <li v-for="p in planSplit" :key="p.id">
            <div class="flex items-center justify-between text-xs">
              <span class="flex items-center gap-2 text-txt">
                <span :class="['h-2 w-2 rounded-full', planDotColor(p.id)]" />
                {{ p.id }}
              </span>
              <span class="font-mono text-txt-2 tabular-nums">
                {{ p.count }} <span class="text-txt-2/70">({{ p.share }}%)</span>
              </span>
            </div>
            <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div :class="['h-full rounded-full', planBarColor(p.id)]" :style="{ width: p.share * 2 + '%' }" />
            </div>
          </li>
        </ul>
        <div class="mt-4 rounded-xl border border-accent/30 bg-accent/5 p-3 text-xs">
          <p class="font-semibold text-accent">ARPA</p>
          <p class="mt-0.5 text-txt-2">
            {{ formatXOF(arpa) }} / mois en moyenne par organisateur actif.
          </p>
        </div>
      </Card>

      <Card class="lg:col-span-2" p="0">
        <header class="flex items-center justify-between border-b border-border px-5 py-4">
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">
            Dernières commandes (toutes plateformes)
          </p>
          <RouterLink :to="{ name: 'tickets' }" class="text-xs text-accent hover:underline">Toutes →</RouterLink>
        </header>
        <div class="overflow-x-auto scrollbar-thin">
          <table class="w-full text-sm">
            <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
              <tr class="border-b border-border">
                <th class="px-5 py-3">N°</th>
                <th class="px-5 py-3">Acheteur</th>
                <th class="hidden px-5 py-3 lg:table-cell">Organisateur</th>
                <th class="hidden px-5 py-3 sm:table-cell">Pass</th>
                <th class="px-5 py-3">Total</th>
                <th class="px-5 py-3">Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="o in orders.slice(0, 6)"
                :key="o.id"
                class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
              >
                <td class="px-5 py-3 font-mono text-xs text-txt-2">{{ o.id }}</td>
                <td class="px-5 py-3">
                  <p class="font-semibold text-txt">{{ o.buyer }}</p>
                  <p class="text-xs text-txt-2">{{ o.email }}</p>
                </td>
                <td class="hidden px-5 py-3 lg:table-cell">
                  <RouterLink
                    v-if="orgFromEvent(o.eventId)"
                    :to="{ name: 'organizer-detail', params: { id: orgFromEvent(o.eventId).id } }"
                    class="text-xs text-txt-2 hover:text-accent"
                  >
                    {{ orgFromEvent(o.eventId).name }}
                  </RouterLink>
                  <span v-else class="text-xs text-txt-2">—</span>
                </td>
                <td class="hidden px-5 py-3 text-txt sm:table-cell">{{ o.pass }}</td>
                <td class="px-5 py-3 tabular-nums">{{ formatXOF(o.total) }}</td>
                <td class="px-5 py-3"><StatusPill :value="o.status" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </section>

    <!-- Shortcuts -->
    <section class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink
        v-for="s in shortcuts"
        :key="s.label"
        :to="s.to"
        class="group rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30 hover:bg-surface-2"
      >
        <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <DashIcon :name="s.icon" :size="16" />
        </span>
        <p class="mt-3 text-sm font-bold text-txt">{{ s.label }}</p>
        <p class="mt-1 text-xs text-txt-2">{{ s.desc }}</p>
      </RouterLink>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatTile from '@/components/dashboard/StatTile.vue'
import Sparkline from '@/components/dashboard/Sparkline.vue'
import StatusPill from '@/components/dashboard/StatusPill.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'
import { useAuth } from '@/stores/auth'
import { useEvents } from '@/stores/events'
import { ALERTS, ACTIVITY, formatXOF, formatNumber } from '@/data/organizer'
import { PLATFORM_SERIES, PLANS, planTone, countryFlag, countryLabel } from '@/data/organizers'

const auth = useAuth()
const {
  organizers,
  requests,
  events,
  passes,
  orders,
  totalSold,
  totalRevenue,
  platformMRR,
  organizerStats,
  getOrganizer
} = useEvents()

const greeting = computed(() => {
  const first = (auth.user.value?.name || 'admin').split(' ')[0]
  const h = new Date().getHours()
  const w = h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir'
  return `${w} ${first} 👋`
})

const orgSeries = PLATFORM_SERIES.organizers
const mrrSeries = PLATFORM_SERIES.mrr

const activeOrgs = computed(() => organizers.value.filter(o => o.status === 'Actif').length)
const publishedEvents = computed(() => events.value.filter(e => e.status === 'Publié').length)

const liveEventsCount = computed(() => {
  const today = new Date().toISOString().slice(0, 10)
  return events.value.filter(e => {
    if (e.status !== 'Publié') return false
    const start = (e.date || '').slice(0, 10)
    const end = (e.endDate || e.date || '').slice(0, 10)
    return start <= today && today <= end
  }).length
})

const arpa = computed(() => {
  const n = activeOrgs.value
  if (!n) return 0
  return Math.round(platformMRR.value / n)
})

const upcoming = computed(() =>
  events.value
    .filter(e => e.status === 'Publié')
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
)

const topOrgs = computed(() => {
  return organizers.value
    .map(o => ({ ...o, ...organizerStats(o.id) }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 6)
})

const geoSplit = computed(() => {
  const map = {}
  for (const o of organizers.value) {
    map[o.country] = (map[o.country] || 0) + 1
  }
  const total = organizers.value.length || 1
  return Object.entries(map)
    .map(([country, count]) => ({
      country,
      count,
      share: Math.round((count / total) * 100)
    }))
    .sort((a, b) => b.count - a.count)
})

const planSplit = computed(() => {
  const total = organizers.value.length || 1
  return PLANS.map(p => {
    const count = organizers.value.filter(o => o.plan === p.id).length
    return { id: p.id, count, share: Math.round((count / total) * 100) }
  })
})

function planDotColor(plan) {
  if (plan === 'Enterprise') return 'bg-accent'
  if (plan === 'Pro') return 'bg-warn'
  return 'bg-txt-2'
}
function planBarColor(plan) {
  if (plan === 'Enterprise') return 'bg-accent'
  if (plan === 'Pro') return 'bg-warn'
  return 'bg-txt-2/70'
}

function avatarStyle(o) {
  if (o.plan === 'Enterprise') return 'bg-gradient-to-br from-accent to-accent-2 text-white'
  if (o.plan === 'Pro') return 'bg-warn/15 text-warn'
  return 'bg-surface-2 text-txt-2 border border-border'
}

function organizerOf(e) {
  return getOrganizer(e.organizerId)
}

function orgFromEvent(eventId) {
  const e = events.value.find(x => x.id === eventId)
  return e ? getOrganizer(e.organizerId) : null
}

function soldFor(eventId) {
  return passes.value.filter(p => p.eventId === eventId).reduce((s, p) => s + (p.sold || 0), 0)
}

function formatDate(d) {
  if (!d) return ''
  try {
    return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return d
  }
}

const shortcuts = [
  { icon: 'organizers', label: 'Organisateurs', desc: 'Liste & validation', to: { name: 'organizers' } },
  { icon: 'events', label: 'Événements', desc: 'Toute la plateforme', to: { name: 'events' } },
  { icon: 'analytics', label: 'Analytics', desc: 'Funnel & sources', to: { name: 'analytics' } },
  { icon: 'settings', label: 'Paramètres', desc: 'Profil & démo', to: { name: 'settings' } }
]
</script>
