import { createContext, useCallback, useContext } from 'react'
import { DEFAULT_LANG, LANG_META } from '../config.js'
import fr from './fr.js'
import ar from './ar.js'
import en from './en.js'

export const dictionaries = { fr, ar, en }

export const LangContext = createContext(DEFAULT_LANG)

export function useLang() {
  return useContext(LangContext)
}

/** Dictionnaire d'interface de la langue courante. */
export function useT() {
  return dictionaries[useLang()]
}

/** Retourne la valeur localisée d'un champ multilingue {fr, ar, en}. */
export function loc(field, lang) {
  if (field == null) return ''
  if (typeof field === 'string') return field
  return field[lang] || field.fr || field.en || field.ar || ''
}

export function useLoc() {
  const lang = useLang()
  return useCallback((field) => loc(field, lang), [lang])
}

/** Construit un chemin localisé : lp('contact') -> /ar/contact */
export function localPath(lang, path = '') {
  const clean = String(path).replace(/^\/+/, '')
  return `/${lang}${clean ? `/${clean}` : ''}`
}

export function useLocalPath() {
  const lang = useLang()
  return useCallback((path) => localPath(lang, path), [lang])
}

export function dirOf(lang) {
  return LANG_META[lang]?.dir || 'ltr'
}

export function formatDate(value, lang, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!value) return ''
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return String(value)
  try {
    return new Intl.DateTimeFormat(LANG_META[lang]?.locale || 'fr-DZ', { ...opts, timeZone: 'Africa/Algiers', numberingSystem: 'latn' }).format(d)
  } catch {
    return d.toISOString().slice(0, 10)
  }
}
