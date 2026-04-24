import { reactive, computed, watch } from 'vue'

const USERS_KEY = 'eventflow:users:v1'
const SESSION_KEY = 'eventflow:session:v1'

function hash(s) {
  try {
    return btoa(unescape(encodeURIComponent(s)))
  } catch {
    return s
  }
}

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return [
    {
      id: 'u_admin',
      name: 'Rachel Admin',
      email: 'admin@eventflow.africa',
      passwordHash: hash('admin123'),
      role: 'owner',
      createdAt: new Date().toISOString()
    }
  ]
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

const state = reactive({
  users: loadUsers(),
  user: loadSession()
})

watch(
  () => state.users,
  v => localStorage.setItem(USERS_KEY, JSON.stringify(v)),
  { deep: true }
)

watch(
  () => state.user,
  v => {
    if (v) localStorage.setItem(SESSION_KEY, JSON.stringify(v))
    else localStorage.removeItem(SESSION_KEY)
  },
  { deep: true }
)

function login(email, password) {
  const u = state.users.find(u => u.email.toLowerCase() === (email || '').toLowerCase())
  if (!u || u.passwordHash !== hash(password)) {
    return { ok: false, error: 'Identifiants invalides.' }
  }
  state.user = { id: u.id, name: u.name, email: u.email, role: u.role }
  return { ok: true }
}

function signup({ name, email, password }) {
  if (!name || !email || !password) {
    return { ok: false, error: 'Tous les champs sont requis.' }
  }
  if (state.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return { ok: false, error: 'Cet email est déjà utilisé.' }
  }
  const u = {
    id: 'u_' + Math.random().toString(36).slice(2, 10),
    name,
    email,
    passwordHash: hash(password),
    role: 'admin',
    createdAt: new Date().toISOString()
  }
  state.users.push(u)
  state.user = { id: u.id, name: u.name, email: u.email, role: u.role }
  return { ok: true }
}

function updateProfile(patch) {
  if (!state.user) return
  const u = state.users.find(x => x.id === state.user.id)
  if (u) Object.assign(u, patch)
  state.user = { ...state.user, ...patch }
}

function logout() {
  state.user = null
}

export function useAuth() {
  return {
    user: computed(() => state.user),
    isAuthed: computed(() => !!state.user),
    login,
    signup,
    logout,
    updateProfile
  }
}
