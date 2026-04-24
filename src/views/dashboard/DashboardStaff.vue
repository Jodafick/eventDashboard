<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Équipe"
      title="Staff &amp; permissions"
      desc="Invite tes co-organisateurs et choisis ce qu’ils peuvent faire."
    >
      <template #actions>
        <Btn variant="primary" size="sm" @click="openInvite = true">
          <DashIcon name="plus" :size="14" /> Inviter un membre
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Équipe totale" :value="formatNumber(staff.length)" />
      <StatTile label="Actifs" :value="formatNumber(activeCount)" sub="qui se connectent" />
      <StatTile label="Invités en attente" :value="formatNumber(invitedCount)" />
      <StatTile label="Suspendus" :value="formatNumber(suspendedCount)" />
    </div>

    <div class="rounded-2xl border border-border bg-surface p-4">
      <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            v-for="r in roleFilters"
            :key="r"
            type="button"
            :class="[
              'h-8 rounded-full border px-3 text-xs font-semibold transition-colors',
              filterRole === r
                ? 'border-accent/40 bg-accent/10 text-accent'
                : 'border-border bg-surface-2 text-txt-2 hover:text-txt'
            ]"
            @click="filterRole = r"
          >
            {{ r === 'all' ? 'Tous rôles' : r }}
          </button>
        </div>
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

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="m in filtered"
        :key="m.id"
        class="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30"
      >
        <div class="flex items-start gap-3">
          <span class="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-accent/30 to-accent-2/30 text-sm font-black text-accent">
            {{ initials(m.name) }}
          </span>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-black tracking-tight text-txt">{{ m.name }}</p>
            <p class="truncate text-xs text-txt-2">{{ m.email }}</p>
          </div>
          <StatusPill :value="m.status" />
        </div>

        <div class="mt-4 grid grid-cols-2 gap-2">
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Rôle</p>
            <p class="mt-0.5 text-sm font-semibold">{{ m.role }}</p>
          </div>
          <div class="rounded-lg border border-border bg-surface-2 p-2.5">
            <p class="text-[9px] font-bold uppercase tracking-wider text-txt-2">Périmètre</p>
            <p class="mt-0.5 truncate text-xs">{{ m.scope }}</p>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3 text-xs">
          <button class="text-accent hover:underline" @click="onResend(m)">Renvoyer l’invitation</button>
          <button
            :class="['hover:underline', m.status === 'Suspendu' ? 'text-success' : 'text-danger']"
            @click="toggleSuspend(m)"
          >
            {{ m.status === 'Suspendu' ? 'Réactiver' : 'Suspendre' }}
          </button>
        </div>
      </article>
    </div>

    <Modal :open="openInvite" eyebrow="Invitation" title="Inviter un membre" size="md" @close="openInvite = false">
      <form class="grid gap-4 sm:grid-cols-2" @submit.prevent="submitInvite">
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Nom</span>
          <input v-model="form.name" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block sm:col-span-2">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Email</span>
          <input v-model="form.email" type="email" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Rôle</span>
          <select v-model="form.role" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60">
            <option>Owner</option>
            <option>Admin</option>
            <option>Editor</option>
            <option>Scanner</option>
            <option>Viewer</option>
          </select>
        </label>
        <label class="block">
          <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Périmètre</span>
          <input v-model="form.scope" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" placeholder="Tous événements" />
        </label>
        <div class="flex justify-end gap-2 sm:col-span-2">
          <Btn variant="ghost" size="sm" type="button" @click="openInvite = false">Annuler</Btn>
          <Btn variant="primary" size="sm" type="submit">Envoyer l’invitation</Btn>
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
import { STAFF, formatNumber } from '@/data/organizer'
import { useToasts } from '@/stores/toasts'

const toasts = useToasts()
const staff = ref(STAFF.map(s => ({ ...s })))
const filterRole = ref('all')
const search = ref('')
const openInvite = ref(false)

const roleFilters = ['all', 'Owner', 'Admin', 'Editor', 'Scanner', 'Viewer']

const form = reactive({
  name: '',
  email: '',
  role: 'Editor',
  scope: 'Tous événements'
})

const activeCount = computed(() => staff.value.filter(s => s.status === 'Actif').length)
const invitedCount = computed(() => staff.value.filter(s => s.status === 'Invité').length)
const suspendedCount = computed(() => staff.value.filter(s => s.status === 'Suspendu').length)

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return staff.value.filter(s => {
    if (filterRole.value !== 'all' && s.role !== filterRole.value) return false
    if (q && !(s.name + ' ' + s.email).toLowerCase().includes(q)) return false
    return true
  })
})

function initials(name) {
  return (name || 'U')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}

function toggleSuspend(m) {
  m.status = m.status === 'Suspendu' ? 'Actif' : 'Suspendu'
  toasts.success(`${m.name} : ${m.status.toLowerCase()}.`, { title: 'Statut staff' })
}

function onResend(m) {
  toasts.info(`Invitation renvoyée à ${m.email}.`, { title: 'Email envoyé' })
}

function submitInvite() {
  staff.value.push({
    id: 'st_' + Date.now(),
    name: form.name,
    email: form.email,
    role: form.role,
    scope: form.scope,
    status: 'Invité'
  })
  toasts.success(`${form.name} invité.`, { title: 'Invitation envoyée' })
  form.name = ''
  form.email = ''
  form.scope = 'Tous événements'
  form.role = 'Editor'
  openInvite.value = false
}
</script>
