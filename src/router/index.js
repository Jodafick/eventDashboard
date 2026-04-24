import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/stores/auth.js'

const LoginPage = () => import('@/views/auth/LoginPage.vue')
const SignupPage = () => import('@/views/auth/SignupPage.vue')
const DashboardLayout = () => import('@/views/dashboard/DashboardLayout.vue')
const DashboardOverview = () => import('@/views/dashboard/DashboardOverview.vue')
const DashboardOrganizers = () => import('@/views/dashboard/DashboardOrganizers.vue')
const DashboardOrganizerDetail = () => import('@/views/dashboard/DashboardOrganizerDetail.vue')
const DashboardEvents = () => import('@/views/dashboard/DashboardEvents.vue')
const DashboardEventNew = () => import('@/views/dashboard/DashboardEventNew.vue')
const DashboardEventEdit = () => import('@/views/dashboard/DashboardEventEdit.vue')
const DashboardEventDetail = () => import('@/views/dashboard/DashboardEventDetail.vue')
const DashboardTickets = () => import('@/views/dashboard/DashboardTickets.vue')
const DashboardParticipants = () => import('@/views/dashboard/DashboardParticipants.vue')
const DashboardCheckIn = () => import('@/views/dashboard/DashboardCheckIn.vue')
const DashboardStaff = () => import('@/views/dashboard/DashboardStaff.vue')
const DashboardSponsors = () => import('@/views/dashboard/DashboardSponsors.vue')
const DashboardContent = () => import('@/views/dashboard/DashboardContent.vue')
const DashboardAnalytics = () => import('@/views/dashboard/DashboardAnalytics.vue')
const DashboardSettings = () => import('@/views/dashboard/DashboardSettings.vue')
const DashboardNotFound = () => import('@/views/dashboard/DashboardNotFound.vue')

const routes = [
  {
    path: '/connexion',
    name: 'login',
    component: LoginPage,
    meta: { guestOnly: true }
  },
  {
    path: '/inscription',
    name: 'signup',
    component: SignupPage,
    meta: { guestOnly: true }
  },
  {
    path: '/',
    component: DashboardLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'dashboard', component: DashboardOverview, meta: { label: 'Vue d’ensemble' } },
      { path: 'organisateurs', name: 'organizers', component: DashboardOrganizers, meta: { label: 'Organisateurs' } },
      { path: 'organisateurs/:id', name: 'organizer-detail', component: DashboardOrganizerDetail, meta: { label: 'Fiche organisateur', parent: 'organizers' } },
      { path: 'evenements', name: 'events', component: DashboardEvents, meta: { label: 'Événements' } },
      { path: 'evenements/nouveau', name: 'event-new', component: DashboardEventNew, meta: { label: 'Nouvel événement', parent: 'events' } },
      { path: 'evenements/:id', name: 'event-detail', component: DashboardEventDetail, meta: { label: 'Fiche événement', parent: 'events' } },
      { path: 'evenements/:id/editer', name: 'event-edit', component: DashboardEventEdit, meta: { label: 'Édition', parent: 'events' } },
      { path: 'billets', name: 'tickets', component: DashboardTickets, meta: { label: 'Billets' } },
      { path: 'participants', name: 'participants', component: DashboardParticipants, meta: { label: 'Participants' } },
      { path: 'check-in', name: 'checkin', component: DashboardCheckIn, meta: { label: 'Check-in' } },
      { path: 'staff', name: 'staff', component: DashboardStaff, meta: { label: 'Staff' } },
      { path: 'sponsors', name: 'sponsors', component: DashboardSponsors, meta: { label: 'Sponsors' } },
      { path: 'contenu', name: 'content', component: DashboardContent, meta: { label: 'Contenu' } },
      { path: 'analytics', name: 'analytics', component: DashboardAnalytics, meta: { label: 'Analytics' } },
      { path: 'parametres', name: 'settings', component: DashboardSettings, meta: { label: 'Paramètres' } },
      { path: ':pathMatch(.*)*', name: 'not-found', component: DashboardNotFound, meta: { label: 'Introuvable' } }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const { isAuthed } = useAuth()
  if (to.meta.requiresAuth && !isAuthed.value) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }
  if (to.meta.guestOnly && isAuthed.value) {
    return next({ name: 'dashboard' })
  }
  next()
})

export default router
