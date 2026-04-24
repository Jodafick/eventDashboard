<template>
  <div class="space-y-6">
    <PageHeader
      eyebrow="Check-in"
      title="Console de scan"
      desc="Saisie clavier ou scanner. Mode plein écran disponible pour les agents en porte."
    >
      <template #actions>
        <Btn variant="secondary" size="sm" @click="fullscreen = true">
          <DashIcon name="qr" :size="14" /> Mode plein écran
        </Btn>
      </template>
    </PageHeader>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <StatTile label="Présents" :value="formatNumber(checkedInCount)" :sub="`${checkinRate}% des inscrits`" :trend="8" />
      <StatTile label="Inscrits ciblés" :value="formatNumber(targetCount)" />
      <StatTile label="Scanners actifs" :value="String(activeScanners)" :sub="`sur ${SCANNERS.length}`" />
      <StatTile label="Scans aujourd’hui" :value="formatNumber(todayScans)" />
    </div>

    <div class="grid gap-4 lg:grid-cols-3">
      <Card class="lg:col-span-2">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Saisie</p>
            <p class="mt-1 text-sm text-txt-2">Tape un code ou scanne un QR code.</p>
          </div>
          <select
            v-model="evtFilter"
            class="h-10 rounded-lg border border-border bg-surface-2 px-2 text-xs outline-none focus:border-accent/60"
          >
            <option value="">Tous événements</option>
            <option v-for="e in events" :key="e.id" :value="e.id">{{ e.title }}</option>
          </select>
        </div>

        <form class="mt-4 flex flex-col gap-2 sm:flex-row" @submit.prevent="onScan">
          <div class="relative flex-1">
            <DashIcon name="qr" :size="16" class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-txt-2" />
            <input
              ref="codeInputRef"
              v-model="code"
              type="text"
              placeholder="EF-XXXX ou ID participant…"
              class="h-12 w-full rounded-xl border border-border bg-surface-2 pl-10 pr-4 text-base font-mono outline-none focus:border-accent/60 focus:ring-accent-soft"
            />
          </div>
          <Btn type="submit" variant="primary" size="lg">Valider</Btn>
        </form>

        <Transition name="fade">
          <div
            v-if="lastResult"
            :class="[
              'mt-4 rounded-2xl border p-4',
              lastResult.ok
                ? 'border-success/40 bg-success/10'
                : 'border-danger/40 bg-danger/10'
            ]"
          >
            <p
              :class="[
                'text-[10px] font-bold uppercase tracking-[0.22em]',
                lastResult.ok ? 'text-success' : 'text-danger'
              ]"
            >
              {{ lastResult.ok ? 'Check-in validé' : 'Échec' }}
            </p>
            <p class="mt-1 text-lg font-black tracking-tight">{{ lastResult.title }}</p>
            <p class="mt-0.5 text-sm text-txt-2">{{ lastResult.detail }}</p>
          </div>
        </Transition>
      </Card>

      <Card>
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Scanners</p>
        <ul class="mt-3 space-y-2">
          <li v-for="s in SCANNERS" :key="s.id" class="flex items-start gap-3 rounded-xl border border-border bg-surface-2 p-3">
            <span
              :class="[
                'mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-lg',
                s.state === 'Actif' ? 'bg-success/15 text-success' : 'bg-warn/15 text-warn'
              ]"
            >
              <DashIcon name="qr" :size="14" />
            </span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-txt">{{ s.name }}</p>
              <p class="truncate text-xs text-txt-2">{{ s.op }} · {{ s.scans }} scans</p>
            </div>
            <StatusPill :value="s.state" />
          </li>
        </ul>
      </Card>
    </div>

    <Card p="0">
      <div class="border-b border-border px-5 py-3">
        <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-txt-2">Derniers scans</p>
      </div>
      <ul class="divide-y divide-border">
        <li v-for="r in recent" :key="r.id" class="flex items-center gap-3 px-5 py-3">
          <span :class="['h-2 w-2 flex-none rounded-full', r.ok ? 'bg-success' : 'bg-danger']" />
          <p class="font-mono text-xs text-txt-2 w-20">{{ r.code }}</p>
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-semibold text-txt">{{ r.name }}</p>
            <p class="truncate text-xs text-txt-2">{{ r.pass }}</p>
          </div>
          <p class="text-[11px] uppercase tracking-wider text-txt-2/80">{{ r.at }}</p>
        </li>
      </ul>
    </Card>

    <!-- Fullscreen overlay -->
    <Teleport to="body">
      <Transition name="fade">
        <div
          v-if="fullscreen"
          class="fixed inset-0 z-[60] flex flex-col bg-black text-white"
        >
          <header class="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-accent">Check-in plein écran</p>
              <p class="text-base font-black">{{ evtFilter ? eventTitle(evtFilter) : 'Tous les événements' }}</p>
            </div>
            <button
              class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/5 hover:bg-white/10"
              @click="fullscreen = false"
              aria-label="Fermer"
            >
              <DashIcon name="close" :size="18" />
            </button>
          </header>
          <main class="flex flex-1 flex-col items-center justify-center px-6 py-10">
            <p class="text-sm uppercase tracking-[0.3em] text-white/60">Scanne ou saisis le code</p>
            <form class="mt-6 flex w-full max-w-xl flex-col gap-3 sm:flex-row" @submit.prevent="onScan">
              <input
                ref="fsInputRef"
                v-model="code"
                type="text"
                placeholder="EF-XXXX"
                class="h-16 flex-1 rounded-2xl border border-white/15 bg-white/5 px-5 text-2xl font-mono uppercase outline-none placeholder:text-white/30 focus:border-accent"
                autofocus
              />
              <Btn type="submit" variant="primary" size="lg" class="h-16 px-6 text-base">Valider</Btn>
            </form>
            <Transition name="pop">
              <div
                v-if="lastResult"
                :class="[
                  'mt-10 w-full max-w-xl rounded-2xl border p-6 text-center',
                  lastResult.ok ? 'border-success/40 bg-success/10' : 'border-danger/40 bg-danger/10'
                ]"
              >
                <p
                  :class="[
                    'text-xs font-bold uppercase tracking-[0.3em]',
                    lastResult.ok ? 'text-success' : 'text-danger'
                  ]"
                >
                  {{ lastResult.ok ? 'Bienvenue' : 'Refusé' }}
                </p>
                <p class="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{{ lastResult.title }}</p>
                <p class="mt-2 text-sm text-white/70">{{ lastResult.detail }}</p>
              </div>
            </Transition>
          </main>
          <footer class="border-t border-white/10 px-6 py-3 text-center text-[11px] uppercase tracking-[0.3em] text-white/40">
            Esc pour quitter · {{ checkedInCount }} validés
          </footer>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import PageHeader from '@/components/dashboard/PageHeader.vue'
import StatTile from '@/components/dashboard/StatTile.vue'
import StatusPill from '@/components/dashboard/StatusPill.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Card from '@/components/ui/Card.vue'
import Btn from '@/components/ui/Btn.vue'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { SCANNERS, RECENT_SCANS } from '@/data/organizer'
import { formatNumber } from '@/data/organizer'

const { events, participants, toggleCheckin } = useEvents()
const toasts = useToasts()

const evtFilter = ref('')
const code = ref('')
const codeInputRef = ref(null)
const fsInputRef = ref(null)
const fullscreen = ref(false)
const lastResult = ref(null)
const recent = ref([...RECENT_SCANS])
const todayScans = ref(312)

const checkedInCount = computed(() => participants.value.filter(p => p.checkedIn).length)
const targetCount = computed(() =>
  evtFilter.value
    ? participants.value.filter(p => p.eventId === evtFilter.value).length
    : participants.value.length
)
const checkinRate = computed(() =>
  targetCount.value ? Math.round((checkedInCount.value / targetCount.value) * 100) : 0
)
const activeScanners = computed(() => SCANNERS.filter(s => s.state === 'Actif').length)

function eventTitle(id) {
  return events.value.find(e => e.id === id)?.title || ''
}

async function onScan() {
  const q = code.value.trim().toLowerCase()
  if (!q) return

  let target = participants.value.find(p => p.id.toLowerCase() === q)
  if (!target) {
    target = participants.value.find(
      p =>
        p.email.toLowerCase() === q ||
        p.name.toLowerCase().includes(q)
    )
  }

  if (!target) {
    lastResult.value = {
      ok: false,
      title: 'Code inconnu',
      detail: `« ${code.value} » ne correspond à aucun participant.`
    }
    addRecent(code.value, 'Inconnu', '—', false)
    code.value = ''
    refocus()
    return
  }

  if (evtFilter.value && target.eventId !== evtFilter.value) {
    lastResult.value = {
      ok: false,
      title: target.name,
      detail: `Mauvais événement (${eventTitle(target.eventId)})`
    }
    addRecent(code.value, target.name, target.pass, false)
    code.value = ''
    refocus()
    return
  }

  if (target.checkedIn) {
    lastResult.value = {
      ok: false,
      title: target.name,
      detail: 'Déjà scanné — refus du double check-in.'
    }
    addRecent(code.value, target.name, target.pass, false)
  } else {
    toggleCheckin(target.id)
    lastResult.value = {
      ok: true,
      title: target.name,
      detail: `${target.pass} · ${eventTitle(target.eventId)}`
    }
    addRecent(code.value, target.name, target.pass, true)
    todayScans.value++
    toasts.success(`${target.name} validé.`, { title: 'Check-in' })
  }
  code.value = ''
  refocus()
}

function addRecent(c, name, pass, ok) {
  recent.value.unshift({
    id: 'rs_' + Date.now(),
    code: c.toUpperCase(),
    name,
    pass,
    at: 'à l’instant',
    ok
  })
  if (recent.value.length > 12) recent.value.length = 12
}

function refocus() {
  nextTick(() => {
    if (fullscreen.value) fsInputRef.value?.focus()
    else codeInputRef.value?.focus()
  })
}

function onKey(e) {
  if (e.key === 'Escape' && fullscreen.value) {
    fullscreen.value = false
  }
}

watch(fullscreen, v => {
  if (v) refocus()
})

onMounted(() => {
  refocus()
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
.pop-enter-active,
.pop-leave-active {
  transition: all 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.pop-enter-from,
.pop-leave-to {
  opacity: 0;
  transform: scale(0.96);
}
</style>
