import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { DEFAULT_LANG, LANGS } from './config.js'
import { LangContext } from './i18n/index.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Support from './pages/Support.jsx'
import Resources, { ResourceArticle } from './pages/Resources.jsx'
import Actions, { ActionDetail } from './pages/Actions.jsx'
import Gallery from './pages/Gallery.jsx'
import News, { NewsArticle } from './pages/News.jsx'
import Solidarity from './pages/Solidarity.jsx'
import Contact from './pages/Contact.jsx'
import Legal from './pages/Legal.jsx'
import NotFound from './pages/NotFound.jsx'

const Admin = lazy(() => import('./admin/Admin.jsx'))

export const LEGAL_SLUGS = ['mentions-legales', 'confidentialite', 'conditions-utilisation', 'cookies']

function LangShell({ lang }) {
  return (
    <LangContext.Provider value={lang}>
      <Layout />
    </LangContext.Provider>
  )
}

/** Langue préférée : choix mémorisé, sinon langue du navigateur, sinon français. */
export function detectLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  try {
    const saved = localStorage.getItem('elamel-lang')
    if (LANGS.includes(saved)) return saved
  } catch {
    /* ignore */
  }
  const nav = (navigator.languages || [navigator.language || '']).map((l) => String(l).slice(0, 2).toLowerCase())
  return nav.find((l) => LANGS.includes(l)) || DEFAULT_LANG
}

function pageRoutes() {
  return (
    <>
      <Route index element={<Home />} />
      <Route path="association" element={<About />} />
      <Route path="accompagnement" element={<Support />} />
      <Route path="cancer-prevention" element={<Resources />} />
      <Route path="cancer-prevention/:slug" element={<ResourceArticle />} />
      <Route path="actions" element={<Actions />} />
      <Route path="actions/:slug" element={<ActionDetail />} />
      <Route path="galerie" element={<Gallery />} />
      <Route path="actualites" element={<News />} />
      <Route path="actualites/:slug" element={<NewsArticle />} />
      <Route path="solidarite" element={<Solidarity />} />
      <Route path="contact" element={<Contact />} />
      {LEGAL_SLUGS.map((s) => (
        <Route key={s} path={s} element={<Legal />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div className="admin-loading">…</div>}>
            <Admin />
          </Suspense>
        }
      />
      {LANGS.map((l) => (
        <Route key={l} path={`/${l}`} element={<LangShell lang={l} />}>
          {pageRoutes()}
        </Route>
      ))}
      <Route path="*" element={<LangShell lang={DEFAULT_LANG} />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
