// Magasin de contenus du site.
// - Côté serveur (pré-rendu) : contenus initiaux de src/data/content.js
// - Côté navigateur : contenus initiaux + modifications faites dans /admin (mode démo, localStorage)
// Pour la production, remplacer la persistance locale par un backend (voir supabase/schema.sql et README).
import { useSyncExternalStore } from 'react'
import { seed } from '../data/content.js'

const KEY = 'elamel-cms-v1'
const clone = (o) => JSON.parse(JSON.stringify(o))

export const SUBMISSION_TYPES = ['contact', 'support', 'volunteer', 'partner', 'newsletter']

function initial() {
  return {
    content: clone(seed),
    submissions: Object.fromEntries(SUBMISSION_TYPES.map((k) => [k, []])),
    log: [],
    updatedAt: null,
  }
}

const serverState = initial()
let state = serverState
const listeners = new Set()
const isBrowser = typeof window !== 'undefined'

function readStorage() {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return
    const saved = JSON.parse(raw)
    const base = initial()
    state = {
      content: { ...base.content, ...(saved.content || {}) },
      submissions: { ...base.submissions, ...(saved.submissions || {}) },
      log: saved.log || [],
      updatedAt: saved.updatedAt || null,
    }
  } catch {
    /* stockage indisponible : on garde les contenus initiaux */
  }
}

if (isBrowser) {
  readStorage()
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      if (e.newValue == null) state = initial()
      else readStorage()
      emit()
    }
  })
}

function emit() {
  listeners.forEach((l) => l())
}

function commit(next, logEntry) {
  state = { ...next, updatedAt: new Date().toISOString() }
  if (logEntry) state.log = [{ at: state.updatedAt, ...logEntry }, ...(state.log || [])].slice(0, 200)
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* quota dépassé ou stockage bloqué */
  }
  emit()
}

function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function useStore(selector = (s) => s) {
  return selector(
    useSyncExternalStore(
      subscribe,
      () => state,
      () => serverState
    )
  )
}

export function getState() {
  return state
}

/** Un contenu est visible publiquement s'il est publié, ou programmé et la date est passée. */
export function isLive(item, now = Date.now()) {
  if (!item) return false
  if (item.status === 'published') return true
  if (item.status === 'scheduled' && item.publishAt) return new Date(item.publishAt).getTime() <= now
  return false
}

const byDateDesc = (a, b) => String(b.date || '').localeCompare(String(a.date || ''))
const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999)

/** Éléments publiés d'une collection, triés. */
export function usePublished(name) {
  const items = useStore((s) => s.content[name]) || []
  let list = items.filter((i) => isLive(i))
  if (name === 'testimonials' || name === 'gallery') list = list.filter((i) => i.consent === true)
  const sorter = ['faq', 'partners', 'milestones', 'team', 'gallery'].includes(name) ? byOrder : byDateDesc
  return [...list].sort(sorter)
}

export function useSettings() {
  return useStore((s) => s.content.settings)
}

// ---- Mutations (administration) ----
export function upsertItem(collection, item, user) {
  const list = state.content[collection] || []
  const exists = list.some((i) => i.id === item.id)
  const next = exists ? list.map((i) => (i.id === item.id ? item : i)) : [item, ...list]
  commit(
    { ...state, content: { ...state.content, [collection]: next } },
    { user, action: exists ? 'update' : 'create', collection, id: item.id }
  )
}

export function removeItem(collection, id, user) {
  commit(
    { ...state, content: { ...state.content, [collection]: (state.content[collection] || []).filter((i) => i.id !== id) } },
    { user, action: 'delete', collection, id }
  )
}

export function saveSettings(settings, user) {
  commit({ ...state, content: { ...state.content, settings } }, { user, action: 'update', collection: 'settings' })
}

export function addSubmission(type, record) {
  const list = state.submissions[type] || []
  commit({ ...state, submissions: { ...state.submissions, [type]: [record, ...list] } })
}

export function updateSubmission(type, id, patch) {
  commit({
    ...state,
    submissions: { ...state.submissions, [type]: (state.submissions[type] || []).map((r) => (r.id === id ? { ...r, ...patch } : r)) },
  })
}

export function removeSubmission(type, id, user) {
  commit(
    { ...state, submissions: { ...state.submissions, [type]: (state.submissions[type] || []).filter((r) => r.id !== id) } },
    { user, action: 'delete', collection: `submissions.${type}`, id }
  )
}

export function resetAll() {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
  state = initial()
  emit()
}

export function exportJSON() {
  return JSON.stringify(state.content, null, 2)
}

export function importJSON(text, user) {
  const content = JSON.parse(text)
  if (typeof content !== 'object' || !content.settings) throw new Error('invalid')
  commit({ ...state, content: { ...initial().content, ...content } }, { user, action: 'import', collection: 'all' })
}

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
}
