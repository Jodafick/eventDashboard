<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Contenu"
      title="Articles, pages &amp; médias"
      desc="Tout ce qui alimente le site public et l’expérience participant."
    >
      <template #actions>
        <Btn variant="primary" size="sm" @click="openCreate = true">
          <DashIcon name="plus" :size="14" /> Nouveau contenu
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Total" :value="formatNumber(content.length)" />
      <StatTile label="Publiés" :value="formatNumber(publishedCount)" />
      <StatTile label="Brouillons" :value="formatNumber(draftCount)" />
      <StatTile label="En revue" :value="formatNumber(reviewCount)" />
    </div>

    <div class="rounded-2xl border border-border bg-surface p-4">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="t in typeFilters"
            :key="t"
            type="button"
            :class="[
              'h-8 rounded-full border px-3 text-xs font-semibold transition-colors',
              filterType === t
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
            ]"
            @click="filterType = t"
          >
            {{ t === 'all' ? 'Tous types' : t }}
          </button>
        </div>
        <div class="flex flex-wrap gap-2">
          <select
            v-model="filterStatus"
            class="h-9 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous statuts</option>
            <option>Publié</option>
            <option>Brouillon</option>
            <option>En revue</option>
          </select>
          <div class="relative">
            <DashIcon name="search" :size="14" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-txt-2" />
            <input
              v-model="search"
              type="search"
              placeholder="Rechercher…"
              class="h-9 w-56 rounded-lg border border-border bg-surface-2 pl-8 pr-3 text-xs outline-none focus:border-accent/60"
            />
          </div>
        </div>
      </div>
    </div>

    <Card p="0">
      <div class="overflow-x-auto scrollbar-thin">
        <table class="w-full text-sm">
          <thead class="text-left text-[10px] font-bold uppercase tracking-wider text-txt-2">
            <tr class="border-b border-border">
              <th class="px-5 py-3">Titre</th>
              <th class="hidden px-5 py-3 sm:table-cell">Type</th>
              <th class="hidden px-5 py-3 md:table-cell">Auteur</th>
              <th class="hidden px-5 py-3 lg:table-cell">MAJ</th>
              <th class="px-5 py-3">Statut</th>
              <th class="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="c in filtered"
              :key="c.id"
              class="border-b border-border/60 last:border-0 hover:bg-surface-2/40"
            >
              <td class="px-5 py-3">
                <div class="flex items-center gap-3">
                  <span :class="['flex h-9 w-9 flex-none items-center justify-center rounded-lg', typeStyle(c.type)]">
                    <DashIcon :name="typeIcon(c.type)" :size="14" />
                  </span>
                  <p class="font-semibold text-txt">{{ c.title }}</p>
                </div>
              </td>
              <td class="hidden px-5 py-3 text-xs text-txt-2 sm:table-cell">{{ c.type }}</td>
              <td class="hidden px-5 py-3 text-txt-2 md:table-cell">{{ c.author }}</td>
              <td class="hidden px-5 py-3 text-xs text-txt-2 lg:table-cell">{{ formatDate(c.updatedAt) }}</td>
              <td class="px-5 py-3"><StatusPill :value="c.status" /></td>
              <td class="px-5 py-3">
                <div class="flex justify-end gap-1">
                  <button
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-accent"
                    :title="c.status === 'Publié' ? 'Dépublier' : 'Publier'"
                    @click="togglePublish(c)"
                  >
                    <DashIcon :name="c.status === 'Publié' ? 'eye' : 'send'" :size="14" />
                  </button>
                  <button class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt" title="Modifier">
                    <DashIcon name="edit" :size="14" />
                  </button>
                  <button
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-danger"
                    title="Supprimer"
                    @click="onDelete(c)"
                  >
                    <DashIcon name="trash" :size="14" />
                  </button>
                </div>
              </td>
            </tr>
            <tr v-if="!filtered.length">
              <td colspan="6" class="px-5 py-10 text-center text-sm text-txt-2">Aucun contenu trouvé.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>

    <Modal :open="openCreate" eyebrow="Création" title="Nouveau contenu" size="md" @close="openCreate = false">
      <form class="grid gap-4" @submit.prevent="submitCreate">
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Titre</span>
          <input v-model="form.title" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <div class="grid grid-cols-2 gap-3">
          <label class="block">
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Type</span>
            <select v-model="form.type" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
              <option>Article</option>
              <option>Page</option>
              <option>Média</option>
            </select>
          </label>
          <label class="block">
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Statut</span>
            <select v-model="form.status" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
              <option>Brouillon</option>
              <option>En revue</option>
              <option>Publié</option>
            </select>
          </label>
        </div>
        <div class="flex justify-end gap-2">
          <Btn variant="ghost" size="sm" type="button" @click="openCreate = false">Annuler</Btn>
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
import { CONTENT, formatNumber } from '@/data/organizer'
import { useToasts } from '@/stores/toasts'
import { useAuth } from '@/stores/auth'

const toasts = useToasts()
const auth = useAuth()
const content = ref(CONTENT.map(c => ({ ...c })))
const filterType = ref('all')
const filterStatus = ref('')
const search = ref('')
const openCreate = ref(false)

const typeFilters = ['all', 'Article', 'Page', 'Média']

const form = reactive({ title: '', type: 'Article', status: 'Brouillon' })

const publishedCount = computed(() => content.value.filter(c => c.status === 'Publié').length)
const draftCount = computed(() => content.value.filter(c => c.status === 'Brouillon').length)
const reviewCount = computed(() => content.value.filter(c => c.status === 'En revue').length)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return content.value.filter(c => {
    if (filterType.value !== 'all' && c.type !== filterType.value) return false
    if (filterStatus.value && c.status !== filterStatus.value) return false
    if (q && !(c.title + ' ' + c.author).toLowerCase().includes(q)) return false
    return true
  })
})

function typeIcon(t) {
  if (t === 'Article') return 'content'
  if (t === 'Page') return 'content'
  return 'eye'
}
function typeStyle(t) {
  if (t === 'Article') return 'bg-accent/10 text-accent'
  if (t === 'Page') return 'bg-warn/10 text-warn'
  return 'bg-success/10 text-success'
}
function formatDate(d) {
  if (!d) return '—'
  try {
    return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return d
  }
}

function togglePublish(c) {
  c.status = c.status === 'Publié' ? 'Brouillon' : 'Publié'
  c.updatedAt = new Date().toISOString()
  toasts.success(`${c.title} → ${c.status}.`, { title: 'Statut' })
}

function onDelete(c) {
  content.value = content.value.filter(x => x.id !== c.id)
  toasts.error(`${c.title} supprimé.`, { title: 'Supprimé' })
}

function submitCreate() {
  content.value.unshift({
    id: 'ct_' + Date.now(),
    title: form.title,
    type: form.type,
    status: form.status,
    author: auth.user.value?.name || 'Vous',
    updatedAt: new Date().toISOString()
  })
  toasts.success(`${form.title} créé.`, { title: 'Contenu' })
  form.title = ''
  form.type = 'Article'
  form.status = 'Brouillon'
  openCreate.value = false
}
</script>
