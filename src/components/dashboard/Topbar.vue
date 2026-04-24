<template>
  <header
    class="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur supports-[backdrop-filter]:bg-bg/60"
  >
    <div class="flex items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
      <button
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-txt-2 hover:text-txt lg:hidden"
        @click="$emit('toggle-sidebar')"
        aria-label="Menu"
      >
        <DashIcon name="menu" :size="18" />
      </button>

      <div class="hidden min-w-0 flex-1 lg:block">
        <Breadcrumbs />
      </div>

      <div class="relative flex-1 lg:max-w-sm">
        <button
          class="flex h-10 w-full items-center gap-3 rounded-xl border border-border bg-surface-2/60 px-3 text-left text-sm text-txt-2 transition-colors hover:border-accent/30 hover:bg-surface-2"
          @click="openSearch"
        >
          <DashIcon name="search" :size="16" />
          <span class="flex-1 truncate">Rechercher événement, participant, commande…</span>
          <span
            class="hidden rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-txt-2 sm:inline-block"
          >
            ⌘K
          </span>
        </button>

        <Transition name="drop">
          <div
            v-if="searchOpen"
            ref="searchPanelRef"
            class="absolute left-0 right-0 top-12 rounded-2xl border border-border bg-surface p-3 shadow-soft"
          >
            <input
              ref="searchInputRef"
              v-model="query"
              type="search"
              placeholder="Rechercher…"
              class="h-10 w-full rounded-xl border border-border bg-surface-2 px-3 text-sm text-txt outline-none focus:border-accent/60 focus:ring-accent-soft"
            />
            <div class="mt-3 space-y-1 max-h-80 overflow-y-auto scrollbar-thin">
              <p v-if="!query.trim()" class="px-2 py-6 text-center text-xs text-txt-2">
                Tape pour rechercher dans les événements et participants.
              </p>
              <template v-else>
                <p class="px-2 pt-1 pb-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-txt-2">
                  Organisateurs · {{ orgHits.length }}
                </p>
                <p v-if="!orgHits.length" class="px-2 pb-2 text-xs text-txt-2">Aucun résultat.</p>
                <button
                  v-for="o in orgHits"
                  :key="o.id"
                  class="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left text-sm text-txt hover:bg-surface-2"
                  @click="goOrg(o)"
                >
                  <span class="flex items-center gap-2 truncate">
                    <span class="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-accent/15 text-[10px] font-black text-accent">
                      {{ o.initials }}
                    </span>
                    <span class="truncate">{{ o.name }}</span>
                  </span>
                  <span class="text-xs text-txt-2">{{ o.city }}</span>
                </button>
                <p class="mt-2 px-2 pt-1 pb-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-txt-2">
                  Événements · {{ eventHits.length }}
                </p>
                <p v-if="!eventHits.length" class="px-2 pb-2 text-xs text-txt-2">Aucun résultat.</p>
                <button
                  v-for="e in eventHits"
                  :key="e.id"
                  class="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left text-sm text-txt hover:bg-surface-2"
                  @click="goEvent(e)"
                >
                  <span class="truncate">{{ e.title }}</span>
                  <span class="text-xs text-txt-2">{{ e.city }}</span>
                </button>
                <p class="mt-2 px-2 pt-1 pb-0.5 text-[10px] font-black uppercase tracking-[0.2em] text-txt-2">
                  Participants · {{ partHits.length }}
                </p>
                <p v-if="!partHits.length" class="px-2 pb-2 text-xs text-txt-2">Aucun résultat.</p>
                <button
                  v-for="p in partHits"
                  :key="p.id"
                  class="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left text-sm text-txt hover:bg-surface-2"
                  @click="goParticipants()"
                >
                  <span class="truncate">{{ p.name }}</span>
                  <span class="text-xs text-txt-2">{{ p.email }}</span>
                </button>
              </template>
            </div>
          </div>
        </Transition>
      </div>

      <button
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-txt-2 transition-colors hover:text-txt hover:border-accent/30"
        @click="toggleTheme"
        :aria-label="theme === 'dark' ? 'Passer en clair' : 'Passer en sombre'"
      >
        <DashIcon :name="theme === 'dark' ? 'moon' : 'sun'" :size="16" />
      </button>

      <div class="relative">
        <button
          class="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-txt-2 transition-colors hover:text-txt hover:border-accent/30"
          @click="toggleNotifs"
          aria-label="Notifications"
        >
          <DashIcon name="bell" :size="16" />
          <span
            v-if="unread"
            class="absolute right-1.5 top-1.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-accent px-1 text-[9px] font-black text-white"
          >
            {{ unread }}
          </span>
        </button>
        <Transition name="drop">
          <div
            v-if="notifsOpen"
            ref="notifPanelRef"
            class="absolute right-0 top-12 w-80 rounded-2xl border border-border bg-surface p-3 shadow-soft"
          >
            <p class="px-2 pb-2 text-[10px] font-black uppercase tracking-[0.2em] text-txt-2">
              Notifications
            </p>
            <div class="space-y-1 max-h-80 overflow-y-auto scrollbar-thin">
              <div
                v-for="a in ALERTS"
                :key="a.id"
                class="rounded-lg border border-border bg-surface-2 p-3"
              >
                <p class="text-sm font-semibold text-txt">{{ a.title }}</p>
                <p class="mt-1 text-xs text-txt-2">{{ a.desc }}</p>
                <p class="mt-1 text-[10px] uppercase tracking-wider text-txt-2/80">{{ a.at }}</p>
              </div>
            </div>
          </div>
        </Transition>
      </div>

      <div class="relative">
        <button
          class="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-2 py-1 text-left hover:border-accent/40"
          @click="toggleUser"
          aria-label="Menu utilisateur"
        >
          <span
            class="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-xs font-black text-accent"
          >
            {{ initials }}
          </span>
          <div class="hidden min-w-0 leading-tight sm:block">
            <p class="truncate text-xs font-semibold text-txt">{{ userName }}</p>
            <p class="truncate text-[11px] text-txt-2">{{ userEmail }}</p>
          </div>
          <span class="hidden pr-1 text-xs text-txt-2 sm:inline">▾</span>
        </button>
        <Transition name="drop">
          <div
            v-if="userOpen"
            ref="userPanelRef"
            class="absolute right-0 top-12 w-60 rounded-2xl border border-border bg-surface p-2 shadow-soft"
          >
            <RouterLink
              :to="{ name: 'settings' }"
              class="block rounded-lg px-3 py-2 text-sm text-txt hover:bg-surface-2"
              @click="userOpen = false"
            >
              Paramètres
            </RouterLink>
            <button
              class="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-txt hover:bg-surface-2"
              @click="toggleTheme"
            >
              <span>Thème</span>
              <span class="text-xs text-txt-2">
                {{ theme === 'dark' ? 'Sombre' : 'Clair' }}
              </span>
            </button>
            <div class="my-1 h-px bg-border" />
            <button
              class="block w-full rounded-lg px-3 py-2 text-left text-sm text-danger hover:bg-danger/10"
              @click="onLogout"
            >
              Déconnexion
            </button>
          </div>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import Breadcrumbs from '@/components/dashboard/Breadcrumbs.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import { useTheme } from '@/composables/useTheme'
import { useAuth } from '@/stores/auth'
import { useEvents } from '@/stores/events'
import { useToasts } from '@/stores/toasts'
import { ALERTS } from '@/data/organizer'

defineEmits(['toggle-sidebar'])

const router = useRouter()
const { theme, toggle: toggleTheme } = useTheme()
const auth = useAuth()
const { events, participants, organizers } = useEvents()
const toasts = useToasts()

const searchOpen = ref(false)
const notifsOpen = ref(false)
const userOpen = ref(false)
const query = ref('')

const searchInputRef = ref(null)
const searchPanelRef = ref(null)
const notifPanelRef = ref(null)
const userPanelRef = ref(null)

const unread = ref(ALERTS.length)

const userName = computed(() => auth.user.value?.name || 'Invité')
const userEmail = computed(() => auth.user.value?.email || '')
const initials = computed(() => {
  const n = userName.value || 'U'
  return n
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
})

const orgHits = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return organizers.value
    .filter(o =>
      [o.name, o.city, o.contactName, o.email].filter(Boolean).some(s => s.toLowerCase().includes(q))
    )
    .slice(0, 5)
})

const eventHits = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return events.value
    .filter(e =>
      [e.title, e.city, e.venue].filter(Boolean).some(s => s.toLowerCase().includes(q))
    )
    .slice(0, 5)
})

const partHits = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return []
  return participants.value
    .filter(p =>
      [p.name, p.email].filter(Boolean).some(s => s.toLowerCase().includes(q))
    )
    .slice(0, 5)
})

function closeAll() {
  searchOpen.value = false
  notifsOpen.value = false
  userOpen.value = false
}

async function openSearch() {
  searchOpen.value = !searchOpen.value
  notifsOpen.value = false
  userOpen.value = false
  if (searchOpen.value) {
    await nextTick()
    searchInputRef.value?.focus()
  }
}

function toggleNotifs() {
  notifsOpen.value = !notifsOpen.value
  searchOpen.value = false
  userOpen.value = false
  if (notifsOpen.value) unread.value = 0
}

function toggleUser() {
  userOpen.value = !userOpen.value
  searchOpen.value = false
  notifsOpen.value = false
}

function goEvent(e) {
  router.push({ name: 'event-detail', params: { id: e.id } })
  closeAll()
  query.value = ''
}

function goOrg(o) {
  router.push({ name: 'organizer-detail', params: { id: o.id } })
  closeAll()
  query.value = ''
}

function goParticipants() {
  router.push({ name: 'participants' })
  closeAll()
  query.value = ''
}

function onLogout() {
  auth.logout()
  toasts.info('À bientôt 👋', { title: 'Déconnexion' })
  router.push({ name: 'login' })
}

function onKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    openSearch()
  } else if (e.key === 'Escape') {
    closeAll()
  }
}

function onClickOutside(e) {
  const t = e.target
  if (searchOpen.value && searchPanelRef.value && !searchPanelRef.value.contains(t)) {
    searchOpen.value = false
  }
  if (notifsOpen.value && notifPanelRef.value && !notifPanelRef.value.contains(t)) {
    notifsOpen.value = false
  }
  if (userOpen.value && userPanelRef.value && !userPanelRef.value.contains(t)) {
    userOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  document.addEventListener('mousedown', onClickOutside)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.removeEventListener('mousedown', onClickOutside)
})

watch(
  () => router.currentRoute.value.fullPath,
  () => closeAll()
)
</script>

<style scoped>
.drop-enter-active,
.drop-leave-active {
  transition: all 160ms ease;
}
.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
