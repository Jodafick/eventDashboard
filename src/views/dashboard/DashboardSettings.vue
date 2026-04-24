<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Compte"
      title="Paramètres"
      desc="Gère ton profil, ton thème et l’état des données démo."
    />

    <div class="grid gap-4 lg:grid-cols-3">
      <Card class="lg:col-span-2">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Profil</p>
        <form class="mt-4 grid gap-4 sm:grid-cols-2" @submit.prevent="saveProfile">
          <label class="block">
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Nom</span>
            <input v-model="form.name" class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60" />
          </label>
          <label class="block">
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Email</span>
            <input :value="auth.user.value?.email" disabled class="h-11 w-full rounded-xl border border-border bg-surface-2/50 px-3 text-sm font-mono text-txt-2 cursor-not-allowed" />
          </label>
          <label class="block sm:col-span-2">
            <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Bio (visible sur les fiches)</span>
            <textarea v-model="form.bio" rows="2" class="w-full rounded-xl border border-border bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent/60" placeholder="Une ligne pour te présenter…" />
          </label>
          <div class="flex justify-end gap-2 sm:col-span-2">
            <Btn variant="primary" size="sm" type="submit">Enregistrer</Btn>
          </div>
        </form>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Apparence</p>
        <div class="mt-4 grid grid-cols-2 gap-2">
          <button
            :class="[
              'flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors',
              theme === 'dark' ? 'border-accent/40 bg-accent/10' : 'border-border bg-surface-2 hover:border-accent/30'
            ]"
            @click="setTheme('dark')"
          >
            <DashIcon name="moon" :size="16" />
            <span class="text-sm font-bold">Sombre</span>
            <span class="text-[10px] uppercase tracking-wider text-txt-2">Par défaut</span>
          </button>
          <button
            :class="[
              'flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors',
              theme === 'light' ? 'border-accent/40 bg-accent/10' : 'border-border bg-surface-2 hover:border-accent/30'
            ]"
            @click="setTheme('light')"
          >
            <DashIcon name="sun" :size="16" />
            <span class="text-sm font-bold">Clair</span>
            <span class="text-[10px] uppercase tracking-wider text-txt-2">Confort</span>
          </button>
        </div>
      </Card>
    </div>

    <Card>
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Stockage local</p>
          <p class="mt-1 text-sm text-txt">
            Ton dashboard fonctionne sans backend. Tout est stocké dans le navigateur (clé
            <span class="font-mono text-xs">eventflow:data:v1</span>).
          </p>
        </div>
        <Btn variant="secondary" size="sm" @click="confirmReset = true">
          <DashIcon name="trash" :size="14" /> Réinitialiser la démo
        </Btn>
      </div>
      <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div class="rounded-xl border border-border bg-surface-2 p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Événements</p>
          <p class="mt-1 font-mono text-lg tabular-nums">{{ events.length }}</p>
        </div>
        <div class="rounded-xl border border-border bg-surface-2 p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Pass</p>
          <p class="mt-1 font-mono text-lg tabular-nums">{{ passes.length }}</p>
        </div>
        <div class="rounded-xl border border-border bg-surface-2 p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Participants</p>
          <p class="mt-1 font-mono text-lg tabular-nums">{{ participants.length }}</p>
        </div>
        <div class="rounded-xl border border-border bg-surface-2 p-3">
          <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Commandes</p>
          <p class="mt-1 font-mono text-lg tabular-nums">{{ orders.length }}</p>
        </div>
      </div>
    </Card>

    <Card>
      <div class="flex items-center justify-between gap-3">
        <div>
          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-danger">Session</p>
          <p class="mt-1 text-sm text-txt">Te déconnecter de ce navigateur.</p>
        </div>
        <Btn variant="danger" size="sm" @click="onLogout">
          <DashIcon name="logout" :size="14" /> Se déconnecter
        </Btn>
      </div>
    </Card>

    <Modal :open="confirmReset" eyebrow="Confirmation" title="Réinitialiser la démo ?" desc="Tous les événements / pass / participants seront restaurés." size="sm" @close="confirmReset = false">
      <p class="text-sm text-txt-2">Cette action remplace le contenu local par les données de démonstration.</p>
      <template #footer>
        <Btn variant="ghost" size="sm" @click="confirmReset = false">Annuler</Btn>
        <Btn variant="danger" size="sm" @click="doReset">Réinitialiser</Btn>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'
import Modal from '@/components/ui/Modal.vue'
import { useAuth } from '@/stores/auth'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { useTheme } from '@/composables/useTheme'

const router = useRouter()
const auth = useAuth()
const { events, passes, participants, orders, resetData } = useEvents()
const toasts = useToasts()
const { theme, setTheme } = useTheme()

const confirmReset = ref(false)
const form = reactive({ name: '', bio: '' })

onMounted(() => {
  form.name = auth.user.value?.name || ''
})

function saveProfile() {
  auth.updateProfile({ name: form.name })
  toasts.success('Profil mis à jour.', { title: 'Enregistré' })
}

function doReset() {
  resetData()
  confirmReset.value = false
  toasts.info('Données démo restaurées.', { title: 'Reset' })
}

function onLogout() {
  auth.logout()
  toasts.info('À bientôt 👋', { title: 'Déconnexion' })
  router.push({ name: 'login' })
}
</script>
