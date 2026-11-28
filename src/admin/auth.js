// Rôles et permissions de l'administration.
// ⚠️ MODE DÉMONSTRATION : l'authentification ci-dessous est simulée côté navigateur.
// Elle ne protège rien. En production, brancher Supabase Auth (ou équivalent) : voir supabase/schema.sql.
import { useSyncExternalStore } from 'react'

export const ROLES = {
  superadmin: {
    label: 'Super administrateur',
    description: 'Tous les droits, y compris la gestion des utilisateurs et des rôles.',
    perms: ['*'],
  },
  admin: {
    label: 'Administrateur',
    description: 'Tous les contenus, publication, paramètres du site, demandes reçues et export.',
    perms: ['content:*', 'publish', 'settings', 'submissions', 'newsletter', 'tools'],
  },
  editor: {
    label: 'Éditeur',
    description: 'Rédige et modifie les contenus (brouillons). Ne publie pas, n’accède pas aux données personnelles.',
    perms: ['content:news', 'content:actions', 'content:resources', 'content:faq', 'content:gallery', 'content:milestones'],
  },
  communication: {
    label: 'Responsable communication',
    description: 'Actualités, actions, galerie, témoignages, partenaires : rédaction et publication. Gère la newsletter.',
    perms: ['content:news', 'content:actions', 'content:gallery', 'content:testimonials', 'content:partners', 'publish', 'newsletter'],
  },
}

export function can(role, perm) {
  const perms = ROLES[role]?.perms || []
  if (perms.includes('*')) return true
  if (perms.includes(perm)) return true
  if (perm.startsWith('content:') && perms.includes('content:*')) return true
  return false
}

export const DEMO_USERS = [
  { id: 'u1', name: 'Super administrateur (démo)', role: 'superadmin' },
  { id: 'u2', name: 'Administrateur (démo)', role: 'admin' },
  { id: 'u3', name: 'Éditeur (démo)', role: 'editor' },
  { id: 'u4', name: 'Responsable communication (démo)', role: 'communication' },
]

const KEY = 'elamel-admin-session'
const listeners = new Set()
let session = null
if (typeof window !== 'undefined') {
  try {
    session = JSON.parse(sessionStorage.getItem(KEY) || 'null')
  } catch {
    session = null
  }
}

export function login(user) {
  session = { ...user, at: new Date().toISOString() }
  try {
    sessionStorage.setItem(KEY, JSON.stringify(session))
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

export function logout() {
  session = null
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l())
}

export function useSession() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => session,
    () => null
  )
}
