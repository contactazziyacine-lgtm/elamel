// Envoi des formulaires.
// Ordre de priorité :
//  1. VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY : insertion dans la table `submissions` (voir supabase/schema.sql)
//  2. VITE_FORMS_ENDPOINT : POST JSON vers un service de formulaires (Formspree, Getform, API maison…)
//  3. Aucun backend configuré : mode démonstration, enregistrement local visible dans /admin
import { addSubmission, uid } from './store.js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
const FORMS_ENDPOINT = import.meta.env.VITE_FORMS_ENDPOINT

export const MIN_FILL_MS = 2500 // un humain met plus de 2,5 s à remplir un formulaire
const RATE_KEY = 'elamel-rate'
const RATE_MAX = 5
const RATE_WINDOW = 10 * 60 * 1000

export class SpamError extends Error {}

function checkRate() {
  try {
    const now = Date.now()
    const hits = JSON.parse(localStorage.getItem(RATE_KEY) || '[]').filter((t) => now - t < RATE_WINDOW)
    if (hits.length >= RATE_MAX) return false
    localStorage.setItem(RATE_KEY, JSON.stringify([...hits, now]))
  } catch {
    /* ignore */
  }
  return true
}

/**
 * @param {string} type contact | support | volunteer | partner | newsletter
 * @param {object} data champs du formulaire (sans honeypot)
 * @param {{honeypot:string, startedAt:number, lang:string}} meta
 */
export async function submitForm(type, data, meta) {
  if (meta.honeypot) throw new SpamError('honeypot')
  if (Date.now() - meta.startedAt < MIN_FILL_MS) throw new SpamError('too-fast')
  if (!checkRate()) throw new SpamError('rate')

  const record = { id: uid(type), type, lang: meta.lang, createdAt: new Date().toISOString(), status: 'new', data }

  if (SUPABASE_URL && SUPABASE_KEY) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ type, lang: meta.lang, payload: data }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return record
  }

  if (FORMS_ENDPOINT) {
    const res = await fetch(FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _type: type, _lang: meta.lang, ...data }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return record
  }

  // Mode démonstration
  await new Promise((r) => setTimeout(r, 400))
  addSubmission(type, record)
  return record
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE_RE = /^\+?[0-9 ().-]{8,20}$/
