<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Partenariats"
      title="Sponsors &amp; négociations"
      desc="Pipeline complet : du premier contact à la signature."
    >
      <template #actions>
        <Btn variant="primary" size="sm" @click="openAdd = true">
          <DashIcon name="plus" :size="14" /> Ajouter un sponsor
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Total" :value="formatNumber(sponsors.length)" />
      <StatTile label="Signés" :value="formatNumber(signedCount)" :sub="`${signedShare}% du pipe`" />
      <StatTile label="En négo" :value="formatNumber(negoCount)" />
      <StatTile label="Pipeline" :value="formatXOF(pipelineTotal)" sub="valeur totale" />
    </div>

    <div class="rounded-2xl border border-border bg-surface p-4">
      <div class="flex flex-wrap items-center gap-1.5">
        <button
          v-for="t in tierFilters"
          :key="t"
          type="button"
          :class="[
            'h-8 rounded-full border px-3 text-xs font-semibold transition-colors',
            filterTier === t
              ? 'border-accent/40 bg-accent/10 text-accent'
              : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
          ]"
          @click="filterTier = t"
        >
          {{ t === 'all' ? 'Tous tiers' : t }}
        </button>
      </div>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="s in filtered"
        :key="s.id"
        class="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-3">
            <span
              :class="[
                'flex h-10 w-10 flex-none items-center justify-center rounded-xl border text-sm font-black',
                tierStyle(s.tier)
              ]"
            >
              <DashIcon name="sponsors" :size="16" />
            </span>
            <div class="min-w-0">
              <p class="truncate text-sm font-black tracking-tight">{{ s.name }}</p>
              <p class="truncate text-xs text-txt-2">{{ s.contact }}</p>
            </div>
          </div>
          <span
            :class="[
              'inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
              tierBadge(s.tier)
            ]"
          >{{ s.tier }}</span>
        </div>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Valeur</p>
            <p class="mt-0.5 font-mono text-sm font-bold tabular-nums">{{ formatXOF(s.value) }}</p>
          </div>
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Statut</p>
            <p class="mt-1"><StatusPill :value="s.status" /></p>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs">
          <button class="text-accent hover:underline" @click="onContact(s)">Relancer</button>
          <button
            v-if="s.status !== 'Signé'"
            class="text-success hover:underline"
            @click="markSigned(s)"
          >Marquer signé</button>
          <button
            v-else
            class="text-warn hover:underline"
            @click="markPending(s)"
          >Repasser en négo</button>
        </div>
      </article>
    </div>

    <Modal :open="openAdd" eyebrow="Pipeline" title="Ajouter un sponsor" size="md" @close="openAdd = false">
      <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="submitAdd">
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Nom</span>
          <input v-model="form.name" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Contact</span>
          <input v-model="form.contact" type="email" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Tier</span>
          <select v-model="form.tier" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
            <option>Platinum</option>
            <option>Gold</option>
            <option>Silver</option>
            <option>Média</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Valeur (XOF)</span>
          <input v-model.number="form.value" type="number" min="0" step="500000" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm font-mono outline-none focus:border-accent/60" />
        </label>
        <div class="flex justify-end gap-2 sm:col-span-2">
          <Btn variant="ghost" size="sm" type="button" @click="openAdd = false">Annuler</Btn>
          <Btn variant="primary" size="sm" type="submit">Ajouter</Btn>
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
import Btn from '@/components/ui/Btn.vue'
import Modal from '@/components/ui/Modal.vue'
import { SPONSORS, formatNumber, formatXOF } from '@/data/organizer'
import { useToasts } from '@/stores/toasts'

const toasts = useToasts()
const sponsors = ref(SPONSORS.map(s => ({ ...s })))
const filterTier = ref('all')
const openAdd = ref(false)

const tierFilters = ['all', 'Platinum', 'Gold', 'Silver', 'Média']

const form = reactive({ name: '', contact: '', tier: 'Gold', value: 0 })

const filtered = computed(() => {
  if (filterTier.value === 'all') return sponsors.value
  return sponsors.value.filter(s => s.tier === filterTier.value)
})

const signedCount = computed(() => sponsors.value.filter(s => s.status === 'Signé').length)
const negoCount = computed(() => sponsors.value.filter(s => s.status === 'En négociation').length)
const signedShare = computed(() =>
  sponsors.value.length ? Math.round((signedCount.value / sponsors.value.length) * 100) : 0
)
const pipelineTotal = computed(() => sponsors.value.reduce((s, x) => s + (x.value || 0), 0))

function tierStyle(t) {
  if (t === 'Platinum') return 'border-accent/30 bg-accent/10 text-accent'
  if (t === 'Gold') return 'border-warn/30 bg-warn/10 text-warn'
  if (t === 'Silver') return 'border-border bg-surface-2 text-txt-2'
  return 'border-success/30 bg-success/10 text-success'
}
function tierBadge(t) {
  if (t === 'Platinum') return 'border-accent/30 bg-accent/10 text-accent'
  if (t === 'Gold') return 'border-warn/30 bg-warn/10 text-warn'
  if (t === 'Silver') return 'border-border bg-surface-2 text-txt-2'
  return 'border-success/30 bg-success/10 text-success'
}

function onContact(s) {
  toasts.info(`Email de relance envoyé à ${s.contact}.`, { title: 'Relance' })
}
function markSigned(s) {
  s.status = 'Signé'
  toasts.success(`${s.name} signé !`, { title: 'Bravo' })
}
function markPending(s) {
  s.status = 'En négociation'
  toasts.warn(`${s.name} repassé en négociation.`, { title: 'Statut' })
}

function submitAdd() {
  sponsors.value.unshift({
    id: 'sp_' + Date.now(),
    name: form.name,
    contact: form.contact,
    tier: form.tier,
    value: form.value,
    status: 'En négociation'
  })
  toasts.success(`${form.name} ajouté au pipeline.`, { title: 'Sponsor' })
  form.name = ''
  form.contact = ''
  form.tier = 'Gold'
  form.value = 0
  openAdd.value = false
}
</script>
