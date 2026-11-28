import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Play, X, ChevronLeft, ChevronRight } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { PageHero, FilterChips, EmptyState } from '../components/ui.jsx'
import { FacebookIcon, YoutubeIcon } from '../components/brand.jsx'
import { useLang, useLoc, useT, formatDate } from '../i18n/index.jsx'
import { usePublished, useSettings } from '../lib/store.js'
import { asset } from '../config.js'

/** Convertit une URL YouTube en URL d'intégration (mode sans cookies). */
export function youtubeEmbed(url) {
  const m = String(url || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0` : null
}

function youtubeThumb(url) {
  const m = String(url || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)
  return m ? `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` : ''
}

function Lightbox({ items, index, onClose, onNav }) {
  const T = useT()
  const L = useLoc()
  const lang = useLang()
  const ref = useRef(null)
  const item = items[index]
  const rtl = lang === 'ar'

  useEffect(() => {
    const prevFocus = document.activeElement
    ref.current?.querySelector('.lb-close')?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(rtl ? -1 : 1)
      if (e.key === 'ArrowLeft') onNav(rtl ? 1 : -1)
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll('button, iframe')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      prevFocus?.focus?.()
    }
  }, [onClose, onNav, rtl])

  if (!item) return null
  const caption = L(item.caption)
  const embed = item.type === 'video' ? youtubeEmbed(item.src) : null
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={caption || T.common.gallery} ref={ref} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button type="button" className="lb-close icon-btn" onClick={onClose} aria-label={T.a11y.close}>
        <X size={26} aria-hidden="true" />
      </button>
      {items.length > 1 && (
        <button type="button" className="lb-nav lb-prev icon-btn" onClick={() => onNav(-1)} aria-label={T.a11y.previous}>
          {rtl ? <ChevronRight size={30} aria-hidden="true" /> : <ChevronLeft size={30} aria-hidden="true" />}
        </button>
      )}
      <figure className="lb-figure">
        {item.type === 'video' ? (
          embed ? (
            <iframe src={embed} title={caption || 'Vidéo'} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <video src={asset(item.src)} controls autoPlay />
          )
        ) : (
          <img src={asset(item.src)} alt={L(item.alt) || caption} />
        )}
        {(caption || item.date) && (
          <figcaption>
            {caption} {item.date && <time dateTime={item.date}>· {formatDate(item.date, lang)}</time>}
            <span className="lb-count">
              {index + 1} / {items.length}
            </span>
          </figcaption>
        )}
      </figure>
      {items.length > 1 && (
        <button type="button" className="lb-nav lb-next icon-btn" onClick={() => onNav(1)} aria-label={T.a11y.next}>
          {rtl ? <ChevronLeft size={30} aria-hidden="true" /> : <ChevronRight size={30} aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}

export function GalleryGrid({ items }) {
  const L = useLoc()
  const [open, setOpen] = useState(-1)
  const nav = useCallback((d) => setOpen((i) => (i + d + items.length) % items.length), [items.length])
  const close = useCallback(() => setOpen(-1), [])
  return (
    <>
      <ul className="gallery-grid">
        {items.map((g, i) => {
          const thumb = g.thumb || (g.type === 'video' ? youtubeThumb(g.src) : g.src)
          return (
            <li key={g.id}>
              <button type="button" className="gallery-item" onClick={() => setOpen(i)}>
                {thumb ? <img src={asset(thumb)} alt={L(g.alt) || L(g.caption)} loading="lazy" /> : <span className="gallery-ph" />}
                {g.type === 'video' && (
                  <span className="play-badge" aria-hidden="true">
                    <Play size={22} />
                  </span>
                )}
                {L(g.caption) && <span className="gallery-cap">{L(g.caption)}</span>}
              </button>
            </li>
          )
        })}
      </ul>
      {open >= 0 && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}
    </>
  )
}

export default function Gallery() {
  const T = useT()
  const settings = useSettings()
  const G = T.gallery
  const all = usePublished('gallery')
  const [type, setType] = useState('all')
  const [album, setAlbum] = useState('all')
  const L = useLoc()
  // Un album peut être un texte simple ou un libellé multilingue {fr, ar, en}
  const albumKey = (a) => (a && typeof a === 'object' ? a.fr || a.en || a.ar : a || '')
  const albums = useMemo(() => {
    const seen = new Map()
    all.forEach((g) => g.album && !seen.has(albumKey(g.album)) && seen.set(albumKey(g.album), g.album))
    return [...seen.entries()]
  }, [all])
  const types = new Set(all.map((g) => g.type))
  const list = all.filter((g) => (type === 'all' || g.type === type) && (album === 'all' || albumKey(g.album) === album))
  const youtubeBtn = settings.youtube && (
    <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-cta">
      <YoutubeIcon size={18} /> {G.youtube}
      <span className="sr-only">{T.a11y.newTab}</span>
    </a>
  )

  return (
    <>
      <Seo title={G.title} description={G.intro} />
      <PageHero title={G.title} intro={G.intro} crumbs={[{ label: T.actions.title, to: 'actions' }, { label: G.title }]}>
        {youtubeBtn && <div className="hero-actions">{youtubeBtn}</div>}
      </PageHero>
      <section className="section">
        <div className="container">
          {all.length ? (
            <>
              <div className="toolbar">
                {types.size > 1 && (
                  <FilterChips
                    label={T.common.category}
                    value={type}
                    onChange={setType}
                    options={[
                      { value: 'all', label: T.common.all },
                      { value: 'photo', label: G.photos },
                      { value: 'video', label: G.videos },
                    ]}
                  />
                )}
                {albums.length > 1 && (
                  <FilterChips
                    label={G.albums}
                    value={album}
                    onChange={setAlbum}
                    options={[{ value: 'all', label: T.common.all }, ...albums.map(([key, a]) => ({ value: key, label: L(a) }))]}
                  />
                )}
              </div>
              {list.length ? <GalleryGrid items={list} /> : <EmptyState icon="Search">{T.common.noResults}</EmptyState>}
              {youtubeBtn && <div className="gallery-more">{youtubeBtn}</div>}
            </>
          ) : (
            <EmptyState
              icon="Sparkles"
              action={
                settings.facebook && (
                  <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    <FacebookIcon size={18} /> {G.facebook}
                    <span className="sr-only">{T.a11y.newTab}</span>
                  </a>
                )
              }
            >
              {G.empty}
            </EmptyState>
          )}
        </div>
      </section>
    </>
  )
}
