<template>
  <main class="min-h-dvh bg-bg text-txt">
    <div class="grid min-h-dvh lg:grid-cols-[1.05fr,1fr]">
      <!-- Form -->
      <section class="relative flex flex-col px-6 py-8 sm:px-10 lg:px-16">
        <header class="flex items-center gap-2.5">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-black text-white shadow-soft">
            EF
          </span>
          <div class="leading-tight">
            <p class="text-sm font-black tracking-tight">EventFlow</p>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Console organisateur</p>
          </div>
        </header>

        <div class="flex flex-1 items-center">
          <div class="w-full max-w-md">
            <div class="flex items-center gap-2">
              <span class="h-1.5 w-1.5 rounded-full bg-accent" />
              <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Connexion</p>
            </div>
            <h1 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              Connecte-toi à ta console.
            </h1>
            <p class="mt-3 text-sm text-txt-2">
              Tableau de bord, billetterie, check-in et analytics — tout au même endroit.
            </p>

            <form class="mt-8 space-y-4" @submit.prevent="onSubmit">
              <label class="block">
                <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Email</span>
                <input
                  v-model="email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder="prenom@eventflow.africa"
                  class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm outline-none focus:border-accent/60 focus:ring-accent-soft"
                />
              </label>

              <label class="block">
                <span class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-txt-2">Mot de passe</span>
                <div class="relative">
                  <input
                    v-model="password"
                    :type="showPwd ? 'text' : 'password'"
                    required
                    autocomplete="current-password"
                    placeholder="••••••••"
                    class="h-11 w-full rounded-xl border border-border bg-surface-2 px-3 pr-12 text-sm outline-none focus:border-accent/60 focus:ring-accent-soft"
                  />
                  <button
                    type="button"
                    class="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs text-txt-2 hover:text-txt"
                    @click="showPwd = !showPwd"
                  >
                    {{ showPwd ? 'Cacher' : 'Voir' }}
                  </button>
                </div>
              </label>

              <div class="flex items-center justify-between text-xs">
                <label class="inline-flex items-center gap-2 text-txt-2">
                  <input
                    v-model="remember"
                    type="checkbox"
                    class="h-4 w-4 rounded border-border bg-surface-2 text-accent focus:ring-accent-soft"
                  />
                  Rester connecté
                </label>
                <button type="button" class="text-accent hover:underline" @click="fillDemo">
                  Compte démo
                </button>
              </div>

              <Transition name="fade">
                <div
                  v-if="error"
                  class="rounded-xl border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger"
                >
                  {{ error }}
                </div>
              </Transition>

              <Btn type="submit" variant="primary" block :loading="loading">
                {{ loading ? 'Connexion…' : 'Se connecter' }}
              </Btn>

              <p class="text-center text-xs text-txt-2">
                Pas encore de compte ?
                <RouterLink :to="{ name: 'signup' }" class="text-accent hover:underline">
                  Créer un compte
                </RouterLink>
              </p>
            </form>
          </div>
        </div>

        <footer class="mt-8 flex flex-wrap items-center justify-between gap-2 text-[11px] text-txt-2/70">
          <p>© {{ year }} EventFlow Africa</p>
          <p class="font-mono">v0.1.0</p>
        </footer>
      </section>

      <!-- Console preview -->
      <aside class="relative hidden overflow-hidden border-l border-border bg-surface lg:block">
        <div
          class="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <div class="relative flex h-full flex-col justify-between p-10">
          <div>
            <div class="flex items-center gap-2">
              <span class="h-2 w-2 rounded-full bg-success animate-pulse" />
              <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-success">Live · 2 events en cours</p>
            </div>
            <h2 class="mt-3 text-3xl font-black tracking-tight">
              Pilote ton événement <br />
              <span class="brand-text">en temps réel</span>.
            </h2>

            <div class="mt-8 grid grid-cols-2 gap-3">
              <div class="rounded-xl border border-border bg-bg/50 p-4 backdrop-blur">
                <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Ventes du jour</p>
                <p class="mt-1.5 font-mono text-2xl font-black tabular-nums">160</p>
                <p class="text-[10px] text-success">▲ 12% vs hier</p>
              </div>
              <div class="rounded-xl border border-border bg-bg/50 p-4 backdrop-blur">
                <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Check-in</p>
                <p class="mt-1.5 font-mono text-2xl font-black tabular-nums">312</p>
                <p class="text-[10px] text-success">▲ 8% vs hier</p>
              </div>
              <div class="rounded-xl border border-border bg-bg/50 p-4 backdrop-blur">
                <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Revenu</p>
                <p class="mt-1.5 font-mono text-xl font-black tabular-nums">8.4M</p>
                <p class="text-[10px] text-success">XOF</p>
              </div>
              <div class="rounded-xl border border-border bg-bg/50 p-4 backdrop-blur">
                <p class="text-[10px] font-bold uppercase tracking-wider text-txt-2">Pipeline sponsors</p>
                <p class="mt-1.5 font-mono text-xl font-black tabular-nums">73.5M</p>
                <p class="text-[10px] text-warn">▣ 3 en négo</p>
              </div>
            </div>
          </div>

          <ul class="mt-10 grid gap-2 text-sm text-txt-2">
            <li v-for="f in features" :key="f" class="flex items-start gap-2.5">
              <span class="mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-md border border-accent/40 bg-accent/10 text-accent">
                ✓
              </span>
              {{ f }}
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import Btn from '@/components/ui/Btn.vue'
import { useAuth } from '@/stores/auth'
import { useToasts } from '@/stores/toasts'

const router = useRouter()
const route = useRoute()
const auth = useAuth()
const toasts = useToasts()

const email = ref('')
const password = ref('')
const showPwd = ref(false)
const remember = ref(true)
const loading = ref(false)
const error = ref('')

const year = new Date().getFullYear()
const features = [
  'Création illimitée d’événements et de pass',
  'Check-in plein écran (clavier ou QR)',
  'Multi-staff avec permissions granulaires',
  'Analytics, sources et funnel de conversion'
]

function fillDemo() {
  email.value = 'admin@eventflow.africa'
  password.value = 'admin123'
  error.value = ''
}

async function onSubmit() {
  error.value = ''
  loading.value = true
  await new Promise(r => setTimeout(r, 200))
  const res = auth.login(email.value, password.value)
  loading.value = false
  if (!res.ok) {
    error.value = res.error
    return
  }
  toasts.success('Connecté.', { title: 'Bienvenue' })
  const redirect = route.query.redirect
  router.push(typeof redirect === 'string' && redirect ? redirect : { name: 'dashboard' })
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 150ms ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
