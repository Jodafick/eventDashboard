<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Billetterie"
      title="Pass &amp; commandes"
      desc="Tarification, quotas, paiements — tout en un seul endroit."
    >
      <template #actions>
        <Btn variant="primary" size="sm" @click="openPassModal()">
          <DashIcon name="plus" :size="14" /> Nouvelle formule
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Formules actives" :value="formatNumber(activePasses.length)" :sub="`sur ${formatNumber(passes.length)}`" />
      <StatTile label="Vendus (toutes formules)" :value="formatNumber(totalSoldAll)" :trend="14" />
      <StatTile label="Revenu généré" :value="formatXOF(totalRevenueAll)" :trend="22" />
      <StatTile label="Panier moyen" :value="formatXOF(avgBasket)" sub="sur commandes payées" />
    </div>

    <Tabs v-model="tab" :tabs="tabsList" />

    <!-- Formules -->
    <section v-if="tab === 'formules'" class="space-y-4">
      <div class="rounded-2xl border border-border bg-surface p-4">
        <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <select
            v-model="filterEvent"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous les événements</option>
            <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title }}</option>
          </select>
          <div class="flex flex-wrap items-center gap-2">
            <select
              v-model="filterStatus"
              class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
            >
              <option value="">Tous statuts</option>
              <option>En vente</option>
              <option>Brouillon</option>
              <option>Invité</option>
              <option>Épuisé</option>
            </select>
          </div>
        </div>
      </div>

      <Card p="0">
        <div class="overflow-x-auto scrollbar-thin">
          <table class="w-full text-sm">
            <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
              <tr class="border-b border-border">
                <th class="px-5 py-3">Pass</th>
                <th class="hidden px-5 py-3 lg:table-cell">Événement</th>
                <th class="hidden px-5 py-3 sm:table-cell">Prix</th>
                <th class="px-5 py-3">Vendus</th>
                <th class="px-5 py-3">Statut</th>
                <th class="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="p in filteredPasses"
                :key="p.id"
                class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
              >
                <td class="px-5 py-3">
                  <div class="flex items-center gap-2">
                    <span v-if="p.highlight" class="h-2 w-2 rounded-full bg-accent" title="Mis en avant" />
                    <p class="font-semibold text-txt">{{ p.name }}</p>
                  </div>
                  <p class="text-xs text-txt-2 line-clamp-1">{{ p.description }}</p>
                </td>
                <td class="hidden px-5 py-3 text-txt-2 lg:table-cell">{{ eventTitle(p.eventId) }}</td>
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
              <tr v-if="!filteredPasses.length">
                <td colspan="6" class="px-5 py-10 text-center text-sm text-txt-2">Aucune formule trouvée.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </section>

    <!-- Commandes -->
    <section v-if="tab === 'commandes'" class="space-y-4">
      <div class="rounded-2xl border border-border bg-surface p-4">
        <div class="flex flex-wrap gap-2">
          <select
            v-model="orderMethod"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Toutes méthodes</option>
            <option>Wave</option>
            <option>Orange Money</option>
            <option>MTN MoMo</option>
            <option>Carte bancaire</option>
          </select>
          <select
            v-model="orderStatus"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous statuts</option>
            <option>Payé</option>
            <option>En attente</option>
            <option>Remboursé</option>
          </select>
          <div class="relative ml-auto">
            <DashIcon name="search" :size="14" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-txt-2" />
            <input
              v-model="orderSearch"
              type="search"
              placeholder="Numéro, acheteur…"
              class="h-9 w-56 rounded-lg border border-border bg-surface-2 pl-8 pr-3 text-xs outline-none focus:border-accent/60"
            />
          </div>
        </div>
      </div>

      <Card p="0">
        <div class="overflow-x-auto scrollbar-thin">
          <table class="w-full text-sm">
            <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
              <tr class="border-b border-border">
                <th class="px-5 py-3">Numéro</th>
                <th class="px-5 py-3">Acheteur</th>
                <th class="hidden px-5 py-3 lg:table-cell">Événement</th>
                <th class="hidden px-5 py-3 md:table-cell">Pass</th>
                <th class="hidden px-5 py-3 sm:table-cell">Méthode</th>
                <th class="px-5 py-3">Total</th>
                <th class="px-5 py-3">Statut</th>
                <th class="hidden px-5 py-3 lg:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="o in filteredOrders"
                :key="o.id"
                class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
              >
                <td class="px-5 py-3 font-mono text-xs text-txt-2">{{ o.id }}</td>
                <td class="px-5 py-3">
                  <p class="font-semibold text-txt">{{ o.buyer }}</p>
                  <p class="text-xs text-txt-2">{{ o.email }}</p>
                </td>
                <td class="hidden px-5 py-3 text-txt-2 lg:table-cell">{{ eventTitle(o.eventId) }}</td>
                <td class="hidden px-5 py-3 md:table-cell">{{ o.pass }}</td>
                <td class="hidden px-5 py-3 text-txt-2 sm:table-cell">{{ o.method }}</td>
                <td class="px-5 py-3 tabular-nums">{{ formatXOF(o.total) }}</td>
                <td class="px-5 py-3"><StatusPill :value="o.status" /></td>
                <td class="hidden px-5 py-3 text-xs text-txt-2 lg:table-cell">{{ formatDate(o.at) }}</td>
              </tr>
              <tr v-if="!filteredOrders.length">
                <td colspan="8" class="px-5 py-10 text-center text-sm text-txt-2">Aucune commande trouvée.</td>
              </tr>
            </tbody>
          </table>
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
      <div class="mb-4">
        <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">
          Événement
        </span>
        <select
          v-model="passModal.data.eventId"
          class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60"
        >
          <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title }}</option>
        </select>
      </div>
      <PassForm
        :initial="passModal.data"
        :submit-label="passModal.editing ? 'Enregistrer' : 'Créer la formule'"
        @submit="onPassSubmit"
        @cancel="closePassModal"
      />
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
import Tabs from '@/components/ui/Tabs.vue'
import Modal from '@/components/ui/Modal.vue'
import PassForm from '@/components/dashboard/PassForm.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { formatXOF, formatNumber } from '@/data/organizer'

const { events, passes, orders, createPass, updatePass, deletePass } = useEvents()
const toasts = useToasts()

const tab = ref('formules')
const filterEvent = ref('')
const filterStatus = ref('')

const orderSearch = ref('')
const orderMethod = ref('')
const orderStatus = ref('')

const passModal = reactive({ open: false, editing: null, data: {} })

const tabsList = computed(() => [
  { value: 'formules', label: 'Formules', count: passes.value.length },
  { value: 'commandes', label: 'Commandes', count: orders.value.length }
])

const activePasses = computed(() => passes.value.filter(p => p.status === 'En vente'))
const totalSoldAll = computed(() => passes.value.reduce((s, p) => s + (p.sold || 0), 0))
const totalRevenueAll = computed(() =>
  orders.value.filter(o => o.status === 'Payé').reduce((s, o) => s + (o.total || 0), 0)
)
const paidOrders = computed(() => orders.value.filter(o => o.status === 'Payé'))
const avgBasket = computed(() => {
  if (!paidOrders.value.length) return 0
  return Math.round(totalRevenueAll.value / paidOrders.value.length)
})

const filteredPasses = computed(() => {
  return passes.value.filter(p => {
    if (filterEvent.value && p.eventId !== filterEvent.value) return false
    if (filterStatus.value && p.status !== filterStatus.value) return false
    return true
  })
})

const filteredOrders = computed(() => {
  const q = orderSearch.value.trim().toLowerCase()
  return orders.value.filter(o => {
    if (orderMethod.value && o.method !== orderMethod.value) return false
    if (orderStatus.value && o.status !== orderStatus.value) return false
    if (q && !(o.id + ' ' + o.buyer + ' ' + o.email).toLowerCase().includes(q)) return false
    return true
  })
})

function eventTitle(id) {
  return events.value.find(e => e.id === id)?.title || '—'
}
function formatDate(d) {
  if (!d) return '—'
  try {
    return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
  } catch {
    return d
  }
}

function openPassModal(p) {
  passModal.editing = p ? p.id : null
  const fallbackEvent = events.value[0]?.id
  passModal.data = p ? { ...p } : { eventId: fallbackEvent }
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
    createPass(data)
    toasts.success('Formule créée.', { title: 'Pass créé' })
  }
  closePassModal()
}
function onPassDelete(p) {
  deletePass(p.id)
  toasts.error(`Formule "${p.name}" supprimée.`, { title: 'Supprimé' })
}
</script>
