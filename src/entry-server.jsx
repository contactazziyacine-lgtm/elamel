// Point d'entrée du pré-rendu statique (SSG) : génère le HTML de chaque page publique
// avec ses balises SEO (title, description, canonical, hreflang, Open Graph).
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App, { LEGAL_SLUGS } from './App.jsx'
import { HeadContext } from './components/Seo.jsx'
import { BASE, BASENAME, LANGS, SITE_URL } from './config.js'
import { seed } from './data/content.js'
import { isLive } from './lib/store.js'

export { LANGS, SITE_URL, BASE }

export function render(path) {
  const head = {}
  const location = (BASENAME === '/' ? '' : BASENAME) + path
  const html = renderToString(
    <StrictMode>
      <HeadContext.Provider value={head}>
        <StaticRouter location={location} basename={BASENAME}>
          <App />
        </StaticRouter>
      </HeadContext.Provider>
    </StrictMode>
  )
  return { html, head }
}

/** Liste des chemins à pré-rendre (sans préfixe de langue). */
export function getPagePaths() {
  const live = (c) => (seed[c] || []).filter((i) => isLive(i))
  return [
    '',
    'association',
    'accompagnement',
    'cancer-prevention',
    ...live('resources').map((r) => `cancer-prevention/${r.slug}`),
    'actions',
    ...live('actions').map((a) => `actions/${a.slug}`),
    'galerie',
    'actualites',
    ...live('news').map((n) => `actualites/${n.slug}`),
    'solidarite',
    'contact',
    ...LEGAL_SLUGS,
  ]
}
