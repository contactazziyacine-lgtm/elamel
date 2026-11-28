// Configuration globale du site
export const LANGS = ['fr', 'ar', 'en']
export const DEFAULT_LANG = 'fr'

export const LANG_META = {
  fr: { label: 'Français', short: 'FR', dir: 'ltr', locale: 'fr-DZ', og: 'fr_FR' },
  ar: { label: 'العربية', short: 'AR', dir: 'rtl', locale: 'ar-DZ', og: 'ar_DZ' },
  en: { label: 'English', short: 'EN', dir: 'ltr', locale: 'en-GB', og: 'en_GB' },
}

// URL publique du site (sans slash final) — utilisée pour canonical, hreflang, sitemap, Open Graph.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://elamelcpmc.com').replace(/\/$/, '')

// Base de déploiement (ex. "/elamel/") injectée par Vite
export const BASE = import.meta.env.BASE_URL || '/'
export const BASENAME = BASE.replace(/\/$/, '') || '/'

/** Préfixe un chemin d'asset public avec la base de déploiement. */
export function asset(path) {
  if (!path) return ''
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return BASE + path.replace(/^\//, '')
}

/** Lien tel: au format international (0557 72 32 83 -> +213557723283). */
export function telHref(phone) {
  const digits = String(phone || '').replace(/[^\d+]/g, '')
  if (digits.startsWith('+')) return `tel:${digits}`
  if (digits.startsWith('00')) return `tel:+${digits.slice(2)}`
  if (digits.startsWith('0')) return `tel:+213${digits.slice(1)}`
  return `tel:${digits}`
}

export function isLang(l) {
  return LANGS.includes(l)
}
