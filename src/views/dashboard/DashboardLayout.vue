<template>
  <div class="min-h-dvh bg-bg text-txt">
    <!-- Mobile drawer overlay -->
    <Transition name="fade">
      <div
        v-if="mobileOpen"
        class="fixed inset-0 z-40 bg-black/60 lg:hidden"
        @click="mobileOpen = false"
        aria-hidden="true"
      />
    </Transition>

    <div class="flex min-h-dvh">
      <!-- Sidebar -->
      <aside
        :class="[
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-surface transition-transform duration-200',
          'lg:sticky lg:top-0 lg:z-20 lg:translate-x-0 lg:h-dvh',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
          collapsed ? 'lg:w-[72px]' : 'lg:w-[260px]',
          'w-[280px]'
        ]"
      >
        <div
          :class="[
            'flex items-center gap-2 border-b border-border px-4 py-4',
            collapsed ? 'lg:justify-center lg:px-2' : ''
          ]"
        >
          <RouterLink
            :to="{ name: 'dashboard' }"
            class="flex min-w-0 items-center gap-2.5"
            @click="mobileOpen = false"
          >
            <span
              class="relative flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-black text-white shadow-soft"
            >
              EF
            </span>
            <div v-if="!collapsed" class="min-w-0 leading-tight">
              <p class="truncate text-sm font-black tracking-tight text-txt">EventFlow</p>
              <p class="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2">
                Console organisateur
              </p>
            </div>
          </RouterLink>
          <button
            class="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-2 text-txt-2 hover:text-txt lg:hidden"
            @click="mobileOpen = false"
            aria-label="Fermer"
          >
            <DashIcon name="close" :size="16" />
          </button>
        </div>

        <nav class="flex-1 space-y-6 overflow-y-auto px-3 py-4 scrollbar-thin">
          <div>
            <p
              v-if="!collapsed"
              class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2/70"
            >
              Pilotage
            </p>
            <div class="space-y-0.5">
              <DashSidebarLink
                :to="{ name: 'dashboard' }"
                exact
                label="Vue d’ensemble"
                icon="overview"
                :collapsed="collapsed"
              />
              <DashSidebarLink
                :to="{ name: 'analytics' }"
                label="Analytics"
                icon="analytics"
                :collapsed="collapsed"
              />
            </div>
          </div>

          <div>
            <p
              v-if="!collapsed"
              class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2/70"
            >
              Plateforme
            </p>
            <div class="space-y-0.5">
              <DashSidebarLink
                :to="{ name: 'organizers' }"
                label="Organisateurs"
                icon="organizers"
                :badge="organizersBadge"
                :collapsed="collapsed"
              />
            </div>
          </div>

          <div>
            <p
              v-if="!collapsed"
              class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2/70"
            >
              Événements
            </p>
            <div class="space-y-0.5">
              <DashSidebarLink
                :to="{ name: 'events' }"
                label="Événements"
                icon="events"
                :badge="eventsCount"
                :collapsed="collapsed"
              />
              <DashSidebarLink
                :to="{ name: 'tickets' }"
                label="Billets"
                icon="tickets"
                :collapsed="collapsed"
              />
              <DashSidebarLink
                :to="{ name: 'participants' }"
                label="Participants"
                icon="participants"
                :badge="participantsCount"
                :collapsed="collapsed"
              />
              <DashSidebarLink
                :to="{ name: 'checkin' }"
                label="Check-in"
                icon="checkin"
                :collapsed="collapsed"
              />
            </div>
          </div>

          <div>
            <p
              v-if="!collapsed"
              class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2/70"
            >
              Organisation
            </p>
            <div class="space-y-0.5">
              <DashSidebarLink
                :to="{ name: 'staff' }"
                label="Staff"
                icon="staff"
                :collapsed="collapsed"
              />
              <DashSidebarLink
                :to="{ name: 'sponsors' }"
                label="Sponsors"
                icon="sponsors"
                :collapsed="collapsed"
              />
              <DashSidebarLink
                :to="{ name: 'content' }"
                label="Contenu"
                icon="content"
                :collapsed="collapsed"
              />
            </div>
          </div>

          <div>
            <p
              v-if="!collapsed"
              class="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-txt-2/70"
            >
              Compte
            </p>
            <div class="space-y-0.5">
              <DashSidebarLink
                :to="{ name: 'settings' }"
                label="Paramètres"
                icon="settings"
                :collapsed="collapsed"
              />
            </div>
          </div>
        </nav>

        <div class="border-t border-border p-3">
          <Btn
            :to="{ name: 'event-new' }"
            variant="primary"
            :size="collapsed ? 'sm' : 'md'"
            :block="!collapsed"
            :class="collapsed ? 'h-10 w-10 px-0' : ''"
          >
            <DashIcon name="plus" :size="16" />
            <span v-if="!collapsed">Nouvel événement</span>
          </Btn>
          <button
            class="mt-2 hidden w-full items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-2 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-txt-2 hover:text-txt lg:flex"
            @click="toggleCollapsed"
          >
            <DashIcon :name="collapsed ? 'chevron-right' : 'chevron-left'" :size="12" />
            <span v-if="!collapsed">Réduire</span>
          </button>
        </div>
      </aside>

      <!-- Main column -->
      <div class="flex min-w-0 flex-1 flex-col">
        <Topbar @toggle-sidebar="mobileOpen = !mobileOpen" />
        <main class="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import Topbar from '@/components/dashboard/Topbar.vue'
import DashSidebarLink from '@/components/dashboard/DashSidebarLink.vue'
import DashIcon from '@/components/dashboard/DashIcon.vue'
import Btn from '@/components/ui/Btn.vue'
import { useEvents } from '@/stores/events'

const COLLAPSE_KEY = 'eventflow:sidebar-collapsed'

const route = useRoute()
const { events, participants, organizers, requests } = useEvents()

const mobileOpen = ref(false)
const collapsed = ref(loadCollapsed())

function loadCollapsed() {
  try {
    return localStorage.getItem(COLLAPSE_KEY) === '1'
  } catch {
    return false
  }
}

function toggleCollapsed() {
  collapsed.value = !collapsed.value
  try {
    localStorage.setItem(COLLAPSE_KEY, collapsed.value ? '1' : '0')
  } catch {}
}

const eventsCount = computed(() => events.value.length)
const participantsCount = computed(() => participants.value.length)
const organizersBadge = computed(() => requests.value.length || organizers.value.length)

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  }
)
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
</style>
