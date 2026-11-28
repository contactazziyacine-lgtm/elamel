import { createContext, useContext, useEffect } from 'react'
import { useLocation } from 'react-router'
import { LANGS, LANG_META, SITE_URL, BASENAME, asset } from '../config.js'
import { useLang, useT } from '../i18n/index.jsx'

/** Collecteur de balises <head> utilisé pendant le pré-rendu (SSR). */
export const HeadContext = createContext(null)

/** Retire la base de déploiement et le préfixe de langue d'un pathname. */
export function stripLang(pathname) {
  let p = pathname
  if (BASENAME !== '/' && p.startsWith(BASENAME)) p = p.slice(BASENAME.length) || '/'
  const parts = p.split('/').filter(Boolean)
  if (LANGS.includes(parts[0])) parts.shift()
  return parts.join('/')
}

export function buildHead({ title, description, image, type, noindex, lang, rest, siteName, tagline }) {
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — ${tagline}`
  const url = (l) => `${SITE_URL}/${l}/${rest ? `${rest}/` : ''}`
  const img = image ? (image.startsWith('http') ? image : SITE_URL + '/' + image.replace(/^\//, '')) : `${SITE_URL}/img/og-image.png`
  return {
    lang,
    dir: LANG_META[lang].dir,
    title: fullTitle,
    description,
    canonical: url(lang),
    alternates: LANGS.map((l) => ({ hreflang: l, href: url(l) })).concat({ hreflang: 'x-default', href: url('fr') }),
    og: { type: type || 'website', title: fullTitle, description, url: url(lang), image: img, locale: LANG_META[lang].og, siteName },
    noindex: !!noindex,
  }
}

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value || '')
}

function setLinks(head) {
  document.head.querySelectorAll('link[data-seo]').forEach((n) => n.remove())
  const add = (attrs) => {
    const l = document.createElement('link')
    Object.entries(attrs).forEach(([k, v]) => l.setAttribute(k, v))
    l.setAttribute('data-seo', '')
    document.head.appendChild(l)
  }
  add({ rel: 'canonical', href: head.canonical })
  head.alternates.forEach((a) => add({ rel: 'alternate', hreflang: a.hreflang, href: a.href }))
}

export default function Seo({ title, description, image, type, noindex }) {
  const lang = useLang()
  const T = useT()
  const { pathname } = useLocation()
  const collector = useContext(HeadContext)
  const rest = stripLang(pathname)
  const head = buildHead({
    title,
    description: description || T.meta.description,
    image,
    type,
    noindex,
    lang,
    rest,
    siteName: T.meta.siteName,
    tagline: T.meta.tagline,
  })

  if (collector) Object.assign(collector, head)

  useEffect(() => {
    document.title = head.title
    setMeta('name', 'description', head.description)
    setMeta('name', 'robots', head.noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('property', 'og:type', head.og.type)
    setMeta('property', 'og:title', head.og.title)
    setMeta('property', 'og:description', head.og.description)
    setMeta('property', 'og:url', head.og.url)
    setMeta('property', 'og:image', head.og.image)
    setMeta('property', 'og:locale', head.og.locale)
    setMeta('property', 'og:site_name', head.og.siteName)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setLinks(head)
  }, [head.title, head.description, head.canonical, head.noindex, head.og.image, head.og.type]) // eslint-disable-line react-hooks/exhaustive-deps

  return null
}

export { asset }
