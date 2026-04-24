<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Analytics"
      title="Performance des événements"
      desc="Données 30 jours · acquisition, conversion, ventes, présence."
    >
      <template #meta>
        <span class="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono">
          30 derniers jours
        </span>
        <span>· Mise à jour il y a 4 min</span>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Visiteurs uniques" :value="formatNumber(KPIS.visitors)" :trend="12" />
      <StatTile label="Sessions" :value="formatNumber(KPIS.sessions)" :trend="9" />
      <StatTile label="Taux de conversion" :value="KPIS.conversion + '%'" :trend="0.4" sub="moyenne marché : 2.1%" />
      <StatTile label="Panier moyen" :value="formatXOF(KPIS.avgBasket)" :trend="-3" />
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <Card>
        <div class="flex items-end justify-between">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Ventes cumulées</p>
            <p class="mt-1 text-2xl font-black tabular-nums">
              {{ formatNumber(SALES_SERIES[SALES_SERIES.length - 1]) }}
            </p>
          </div>
          <span class="inline-flex items-center gap-1 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-success">▲ 12%</span>
        </div>
        <Sparkline class="mt-4" :data="SALES_SERIES" :height="140" color="rgb(242 78 139)" />
      </Card>
      <Card>
        <div class="flex items-end justify-between">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Check-ins</p>
            <p class="mt-1 text-2xl font-black tabular-nums">
              {{ formatNumber(CHECKIN_SERIES[CHECKIN_SERIES.length - 1]) }}
            </p>
          </div>
          <span class="inline-flex items-center gap-1 rounded-full border border-success/40 bg-success/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-success">▲ 8%</span>
        </div>
        <Sparkline class="mt-4" :data="CHECKIN_SERIES" :height="140" color="rgb(255 118 168)" />
      </Card>
    </div>

    <div class="grid gap-4 lg:grid-cols-3">
      <Card class="lg:col-span-2">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Funnel de conversion</p>
        <p class="mt-1 text-xs text-txt-2">Du visiteur au billet payé.</p>
        <ul class="mt-5 space-y-3">
          <li v-for="(s, i) in FUNNEL" :key="s.step">
            <div class="flex items-center justify-between text-xs">
              <span class="flex items-center gap-2 text-txt">
                <span class="font-mono text-txt-2">{{ String(i + 1).padStart(2, '0') }}</span>
                {{ s.step }}
              </span>
              <span class="font-mono tabular-nums text-txt-2">
                {{ formatNumber(s.value) }}
                <span v-if="i > 0" class="ml-1 text-danger">−{{ dropoff(i) }}%</span>
              </span>
            </div>
            <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                class="h-full rounded-full bg-gradient-to-r from-accent to-accent-2 transition-all"
                :style="{ width: barWidth(s.value) + '%' }"
              />
            </div>
          </li>
        </ul>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Sources de trafic</p>
        <ul class="mt-4 space-y-3">
          <li v-for="t in TRAFFIC" :key="t.source">
            <div class="flex items-center justify-between text-xs">
              <span class="text-txt">{{ t.source }}</span>
              <span class="font-mono tabular-nums text-txt-2">{{ t.value }}%</span>
            </div>
            <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div class="h-full rounded-full bg-accent" :style="{ width: t.value * 2.5 + '%' }" />
            </div>
          </li>
        </ul>
      </Card>
    </div>

    <div class="grid gap-4 lg:grid-cols-2">
      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Top formules</p>
        <ul class="mt-4 divide-y divide-border">
          <li v-for="p in TOP_PASSES" :key="p.name" class="flex items-center justify-between gap-3 py-3">
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-txt">{{ p.name }}</p>
              <p class="text-xs text-txt-2">
                <span class="font-mono">{{ formatNumber(p.sold) }}</span> billets ·
                {{ formatXOF(p.revenue) }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <div class="h-1 w-16 overflow-hidden rounded-full bg-surface-2">
                <div class="h-full rounded-full bg-accent" :style="{ width: p.share + '%' }" />
              </div>
              <p class="w-8 text-right text-xs font-mono text-txt-2">{{ p.share }}%</p>
            </div>
          </li>
        </ul>
      </Card>
      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Répartition par ville</p>
        <ul class="mt-4 space-y-3">
          <li v-for="c in CITY_SPLIT" :key="c.city">
            <div class="flex items-center justify-between text-xs">
              <span class="text-txt">{{ c.city }}</span>
              <span class="font-mono tabular-nums text-txt-2">
                {{ formatNumber(c.value) }} <span class="text-txt-2/70">({{ c.share }}%)</span>
              </span>
            </div>
            <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div class="h-full rounded-full bg-accent-2" :style="{ width: c.share * 2.4 + '%' }" />
            </div>
          </li>
        </ul>
      </Card>
    </div>

    <div class="grid gap-4 sm:grid-cols-3">
      <Card v-for="i in INSIGHTS" :key="i.id">
        <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
          <DashIcon :name="i.icon" :size="16" />
        </span>
        <p class="mt-3 text-sm font-black tracking-tight">{{ i.title }}</p>
        <p class="mt-1 text-xs text-txt-2">{{ i.desc }}</p>
      </Card>
    </div>
  </div>
</template>

<script setup>
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatTile from '@/components/dashboard/StatTile.vue'
import Sparkline from '@/components/dashboard/Sparkline.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import {
  KPIS,
  SALES_SERIES,
  CHECKIN_SERIES,
  FUNNEL,
  TRAFFIC,
  TOP_PASSES,
  CITY_SPLIT,
  INSIGHTS,
  formatNumber,
  formatXOF
} from '@/data/organizer'

function barWidth(v) {
  const max = FUNNEL[0]?.value || 1
  return Math.round((v / max) * 100)
}
function dropoff(i) {
  if (i === 0) return 0
  const prev = FUNNEL[i - 1].value
  const cur = FUNNEL[i].value
  if (!prev) return 0
  return Math.round(((prev - cur) / prev) * 100)
}
</script>
