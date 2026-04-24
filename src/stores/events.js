import { reactive, computed, watch } from 'vue'
import {
  EVENTS_SEED,
  PASSES_SEED,
  PARTICIPANTS_SEED,
  ORDERS_SEED
} from '@/data/event.js'
import { ORGANIZERS_SEED, ONBOARDING_REQUESTS } from '@/data/organizers.js'

const DATA_KEY = 'eventflow:data:v2'

function loadData() {
  try {
    const raw = localStorage.getItem(DATA_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && parsed.organizers) return parsed
    }
  } catch {}
  return {
    organizers: JSON.parse(JSON.stringify(ORGANIZERS_SEED)),
    requests: JSON.parse(JSON.stringify(ONBOARDING_REQUESTS)),
    events: JSON.parse(JSON.stringify(EVENTS_SEED)),
    passes: JSON.parse(JSON.stringify(PASSES_SEED)),
    participants: JSON.parse(JSON.stringify(PARTICIPANTS_SEED)),
    orders: JSON.parse(JSON.stringify(ORDERS_SEED))
  }
}

const state = reactive(loadData())

watch(
  () => state,
  v => localStorage.setItem(DATA_KEY, JSON.stringify(v)),
  { deep: true }
)

function uid(prefix) {
  return prefix + '_' + Math.random().toString(36).slice(2, 9)
}

function slugify(s) {
  return (s || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ──────── Organizers ────────

function createOrganizer(data) {
  const now = new Date().toISOString()
  const o = {
    id: uid('org'),
    initials: (data.name || 'OR').slice(0, 2).toUpperCase(),
    plan: 'Starter',
    status: 'En attente',
    membersCount: 1,
    monthlyFee: 49000,
    verified: false,
    ...data,
    createdAt: now,
    lastActiveAt: now
  }
  state.organizers.unshift(o)
  return o
}

function updateOrganizer(id, patch) {
  const o = state.organizers.find(x => x.id === id)
  if (!o) return null
  Object.assign(o, patch)
  return o
}

function suspendOrganizer(id) {
  return updateOrganizer(id, { status: 'Suspendu' })
}

function activateOrganizer(id) {
  return updateOrganizer(id, { status: 'Actif' })
}

function deleteOrganizer(id) {
  const i = state.organizers.findIndex(o => o.id === id)
  if (i === -1) return false
  state.organizers.splice(i, 1)
  const orphanEvents = state.events.filter(e => e.organizerId === id).map(e => e.id)
  state.events = state.events.filter(e => e.organizerId !== id)
  state.passes = state.passes.filter(p => !orphanEvents.includes(p.eventId))
  state.participants = state.participants.filter(p => !orphanEvents.includes(p.eventId))
  state.orders = state.orders.filter(o => !orphanEvents.includes(o.eventId))
  return true
}

function approveRequest(id) {
  const i = state.requests.findIndex(r => r.id === id)
  if (i === -1) return null
  const r = state.requests[i]
  state.requests.splice(i, 1)
  return createOrganizer({
    name: r.name,
    contactName: r.contactName,
    email: r.email,
    city: r.city,
    country: r.country,
    plan: r.requestedPlan,
    status: 'Actif',
    industry: 'À renseigner',
    description: r.note || '',
    membersCount: 1,
    verified: true
  })
}

function rejectRequest(id) {
  const i = state.requests.findIndex(r => r.id === id)
  if (i === -1) return false
  state.requests.splice(i, 1)
  return true
}

// ──────── Events ────────

function createEvent(data) {
  const now = new Date().toISOString()
  const ev = {
    id: uid('evt'),
    organizerId: data.organizerId || state.organizers[0]?.id || null,
    slug: slugify(data.title) || uid('evt'),
    status: 'Brouillon',
    featured: false,
    tags: [],
    lineup: [],
    capacity: 0,
    image: '',
    ...data,
    createdAt: now,
    updatedAt: now
  }
  state.events.unshift(ev)
  return ev
}

function updateEvent(id, patch) {
  const ev = state.events.find(e => e.id === id)
  if (!ev) return null
  Object.assign(ev, patch, { updatedAt: new Date().toISOString() })
  return ev
}

function deleteEvent(id) {
  const i = state.events.findIndex(e => e.id === id)
  if (i === -1) return false
  state.events.splice(i, 1)
  state.passes = state.passes.filter(p => p.eventId !== id)
  state.participants = state.participants.filter(p => p.eventId !== id)
  state.orders = state.orders.filter(o => o.eventId !== id)
  return true
}

function duplicateEvent(id) {
  const src = state.events.find(e => e.id === id)
  if (!src) return null
  const copy = {
    ...JSON.parse(JSON.stringify(src)),
    id: uid('evt'),
    title: src.title + ' (copie)',
    slug: slugify(src.title) + '-copie-' + Math.random().toString(36).slice(2, 5),
    status: 'Brouillon',
    featured: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  state.events.unshift(copy)
  return copy
}

// ──────── Passes ────────

function createPass(data) {
  const pass = {
    id: uid('pass'),
    status: 'Brouillon',
    sold: 0,
    highlight: false,
    perks: [],
    quota: 0,
    price: 0,
    ...data,
    createdAt: new Date().toISOString()
  }
  state.passes.push(pass)
  return pass
}

function updatePass(id, patch) {
  const p = state.passes.find(x => x.id === id)
  if (!p) return null
  Object.assign(p, patch)
  return p
}

function deletePass(id) {
  const i = state.passes.findIndex(p => p.id === id)
  if (i === -1) return false
  state.passes.splice(i, 1)
  return true
}

// ──────── Participants ────────

function createParticipant(data) {
  const pt = {
    id: uid('pt'),
    status: 'En attente',
    checkedIn: false,
    phone: '',
    ...data,
    createdAt: new Date().toISOString()
  }
  state.participants.unshift(pt)
  return pt
}

function updateParticipant(id, patch) {
  const p = state.participants.find(x => x.id === id)
  if (!p) return null
  Object.assign(p, patch)
  return p
}

function deleteParticipant(id) {
  const i = state.participants.findIndex(p => p.id === id)
  if (i === -1) return false
  state.participants.splice(i, 1)
  return true
}

function toggleCheckin(id) {
  const p = state.participants.find(x => x.id === id)
  if (!p) return null
  p.checkedIn = !p.checkedIn
  if (p.checkedIn) p.status = 'Check-in'
  return p
}

function resetData() {
  state.organizers = JSON.parse(JSON.stringify(ORGANIZERS_SEED))
  state.requests = JSON.parse(JSON.stringify(ONBOARDING_REQUESTS))
  state.events = JSON.parse(JSON.stringify(EVENTS_SEED))
  state.passes = JSON.parse(JSON.stringify(PASSES_SEED))
  state.participants = JSON.parse(JSON.stringify(PARTICIPANTS_SEED))
  state.orders = JSON.parse(JSON.stringify(ORDERS_SEED))
}

// ──────── Helpers ────────

function getOrganizer(id) {
  return state.organizers.find(o => o.id === id) || null
}

function eventsByOrganizer(orgId) {
  return state.events.filter(e => e.organizerId === orgId)
}

function organizerStats(orgId) {
  const evs = eventsByOrganizer(orgId)
  const evIds = evs.map(e => e.id)
  const sold = state.passes
    .filter(p => evIds.includes(p.eventId))
    .reduce((s, p) => s + (p.sold || 0), 0)
  const revenue = state.orders
    .filter(o => evIds.includes(o.eventId) && o.status === 'Payé')
    .reduce((s, o) => s + (o.total || 0), 0)
  const pts = state.participants.filter(p => evIds.includes(p.eventId))
  return {
    events: evs.length,
    published: evs.filter(e => e.status === 'Publié').length,
    sold,
    revenue,
    participants: pts.length
  }
}

// ──────── Aggregates ────────

const totalSold = computed(() =>
  state.passes.reduce((sum, p) => sum + (p.sold || 0), 0)
)
const totalCapacity = computed(() =>
  state.events.reduce((sum, e) => sum + (e.capacity || 0), 0)
)
const totalRevenue = computed(() =>
  state.orders
    .filter(o => o.status === 'Payé')
    .reduce((sum, o) => sum + (o.total || 0), 0)
)
const totalCheckedIn = computed(() =>
  state.participants.filter(p => p.checkedIn).length
)
const platformMRR = computed(() =>
  state.organizers
    .filter(o => o.status === 'Actif')
    .reduce((sum, o) => sum + (o.monthlyFee || 0), 0)
)

export function useEvents() {
  return {
    state,
    organizers: computed(() => state.organizers),
    requests: computed(() => state.requests),
    events: computed(() => state.events),
    passes: computed(() => state.passes),
    participants: computed(() => state.participants),
    orders: computed(() => state.orders),
    totalSold,
    totalCapacity,
    totalRevenue,
    totalCheckedIn,
    platformMRR,
    createOrganizer,
    updateOrganizer,
    suspendOrganizer,
    activateOrganizer,
    deleteOrganizer,
    approveRequest,
    rejectRequest,
    getOrganizer,
    eventsByOrganizer,
    organizerStats,
    createEvent,
    updateEvent,
    deleteEvent,
    duplicateEvent,
    createPass,
    updatePass,
    deletePass,
    createParticipant,
    updateParticipant,
    deleteParticipant,
    toggleCheckin,
    resetData
  }
}
