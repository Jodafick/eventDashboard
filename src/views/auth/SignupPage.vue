<template>
  <main class="min-h-dvh bg-bg text-txt">
    <div class="grid min-h-dvh lg:grid-cols-[1.05fr,1fr]">
      <!-- Form -->
      <section class="relative flex flex-col px-6 py-8 sm:px-10 lg:px-16">
        <header class="flex items-center justify-between">
          <RouterLink :to="{ name: 'login' }" class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-black text-white shadow-soft">EF</span>
            <div class="leading-tight">
              <p class="text-sm font-black tracking-tight">EventFlow</p>
              <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Console organisateur</p>
            </div>
          </RouterLink>
          <RouterLink :to="{ name: 'login' }" class="text-xs text-accent hover:underline">
            Se connecter
          </RouterLink>
        </header>

        <div class="flex flex-1 items-center">
          <div class="w-full max-w-md">
            <div class="flex items-center gap-2">
              <span class="h-1.5 w-1.5 rounded-full bg-accent" />
              <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Créer un compte</p>
            </div>
            <h1 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Lance ton premier événement.
            </h1>
            <p class="mt-3 text-sm text-txt-2">
              Compte gratuit. Aucun moyen de paiement requis. Tu pourras tester avec les données de
              démonstration.
            </p>

            <form class="mt-8 space-y-4" @submit.prevent="onSubmit">
              <label class="block">
                <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Nom complet</span>
                <input v-model="name" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60 focus:ring-accent-soft" placeholder="Rachel Admin" />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Email</span>
                <input v-model="email" type="email" required class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60 focus:ring-accent-soft" placeholder="prenom@eventflow.africa" />
              </label>
              <label class="block">
                <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Mot de passe</span>
                <div class="relative">
                  <input
                    v-model="password"
                    :type="showPwd ? 'text' : 'password'"
                    required
                    minlength="6"
                    placeholder="••••••••"
                    class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 pr-12 text-sm outline-none focus:border-accent/60 focus:ring-accent-soft"
                  />
                  <button type="button" class="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs text-txt-2 hover:text-txt" @click="showPwd = !showPwd">
                    {{ showPwd ? 'Cacher' : 'Voir' }}
                  </button>
                </div>
                <div v-if="password" class="mt-2 grid grid-cols-4 gap-1">
                  <span v-for="i in 4" :key="i" :class="['h-1 rounded-full transition-colors', i <= strength ? strengthColor : 'bg-border']" />
                </div>
                <p v-if="password" class="mt-1 text-[11px] text-txt-2">
                  Force : <span class="font-mono">{{ strengthLabel }}</span>
                </p>
              </label>

              <label class="flex items-start gap-2 text-xs text-txt-2">
                <input v-model="terms" type="checkbox" class="mt-0.5 h-4 w-4 rounded border-border bg-surface-2 text-accent focus:ring-accent-soft" />
                <span>
                  J’accepte les
                  <a class="text-accent hover:underline" href="#">CGV</a>
                  et la
                  <a class="text-accent hover:underline" href="#">politique de confidentialité</a>.
                </span>
              </label>

              <Transition name="fade">
                <div v-if="error" class="rounded-xl border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                  {{ error }}
                </div>
              </Transition>

              <Btn type="submit" variant="primary" block :loading="loading">
                {{ loading ? 'Création…' : 'Créer mon compte' }}
              </Btn>
            </form>
          </div>
        </div>

        <footer class="mt-8 flex flex-wrap items-center justify-between gap-2 text-[11px] text-txt-2/70">
          <p>© {{ year }} EventFlow Africa</p>
          <p class="font-mono">v0.1.0</p>
        </footer>
      </section>

      <!-- Onboarding checklist -->
      <aside class="relative hidden overflow-hidden border-l border-border bg-surface lg:block">
        <div class="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />
        <div class="relative flex h-full flex-col justify-between p-10">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-accent">3 étapes pour démarrer</p>
            <h2 class="mt-3 text-3xl font-black tracking-tight">
              Mets en place ta <br />
              première édition <br />
              <span class="brand-text">en moins de 10 minutes</span>.
            </h2>

            <ol class="mt-8 space-y-3">
              <li v-for="(s, i) in steps" :key="s.title" class="flex gap-3 rounded-xl border border-border bg-bg/40 p-4 backdrop-blur">
                <span class="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-accent/15 font-mono text-sm font-bold text-accent">
                  {{ String(i + 1).padStart(2, '0') }}
                </span>
                <div>
                  <p class="text-sm font-black tracking-tight">{{ s.title }}</p>
                  <p class="mt-0.5 text-xs text-txt-2">{{ s.desc }}</p>
                </div>
              </li>
            </ol>
          </div>

          <div class="rounded-xl border border-accent/30 bg-accent/5 p-4 text-xs text-txt-2">
            <p class="font-semibold text-accent">Compte démo disponible</p>
            <p class="mt-1">
              Pas envie de créer un compte ?
              <RouterLink :to="{ name: 'login' }" class="text-accent underline">
                Connecte-toi avec admin@eventflow.africa
              </RouterLink>.
            </p>
          </div>
        </div>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Btn from '@/components/ui/Btn.vue'
import { useAuth } from '@/stores/auth'
import { useToasts } from '@/stores/toasts'

const router = useRouter()
const auth = useAuth()
const toasts = useToasts()

const name = ref('')
const email = ref('')
const password = ref('')
const showPwd = ref(false)
const terms = ref(false)
const loading = ref(false)
const error = ref('')

const year = new Date().getFullYear()

const steps = [
  { title: 'Crée ton événement', desc: 'Titre, dates, lieu, capacité — tout est éditable plus tard.' },
  { title: 'Ouvre la billetterie', desc: 'Définis tes pass, prix et quotas. Highlight ceux à mettre en avant.' },
  { title: 'Invite ton équipe', desc: 'Owner / Admin / Editor / Scanner / Viewer — permissions granulaires.' }
]

const strength = computed(() => {
  const p = password.value
  let s = 0
  if (p.length >= 6) s++
  if (p.length >= 10) s++
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++
  if (/\d/.test(p) && /[^A-Za-z0-9]/.test(p)) s++
  return Math.min(4, s)
})
const strengthLabel = computed(() => ['Faible', 'Moyen', 'Bon', 'Solide', 'Excellent'][strength.value])
const strengthColor = computed(() => ['bg-danger', 'bg-warn', 'bg-warn', 'bg-success', 'bg-success'][strength.value])

async function onSubmit() {
  error.value = ''
  if (!terms.value) {
    error.value = 'Tu dois accepter les CGV pour continuer.'
    return
  }
  loading.value = true
  await new Promise(r => setTimeout(r, 200))
  const res = auth.signup({ name: name.value.trim(), email: email.value.trim(), password: password.value })
  loading.value = false
  if (!res.ok) {
    error.value = res.error
    return
  }
  toasts.success('Compte créé. Bienvenue !', { title: 'Compte créé' })
  router.push({ name: 'dashboard' })
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 150ms ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
