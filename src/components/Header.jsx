import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, X, Phone, Mail, AArrowUp, AArrowDown, Heart, Globe } from 'lucide-react'
import { LANGS, LANG_META, asset, telHref } from '../config.js'
import { useLang, useT, useLocalPath, localPath } from '../i18n/index.jsx'
import { useSettings } from '../lib/store.js'
import { stripLang } from './Seo.jsx'
import { navTree } from './nav.js'
import { FacebookIcon, YoutubeIcon } from './brand.jsx'

const SIZES = [1, 1.125, 1.25]

function useTextSize() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    try {
      const v = Number(localStorage.getItem('elamel-text') || 0)
      if (SIZES[v]) setIdx(v)
    } catch {
      /* ignore */
    }
  }, [])
  useEffect(() => {
    document.documentElement.style.fontSize = `${SIZES[idx] * 100}%`
    try {
      localStorage.setItem('elamel-text', String(idx))
    } catch {
      /* ignore */
    }
  }, [idx])
  return [idx, setIdx]
}

export function LangSwitcher({ className = '' }) {
  const lang = useLang()
  const T = useT()
  const { pathname, search, hash } = useLocation()
  const rest = stripLang(pathname)
  const remember = (l) => {
    try {
      localStorage.setItem('elamel-lang', l)
    } catch {
      /* ignore */
    }
  }
  return (
    <nav className={`lang-switch ${className}`} aria-label={T.a11y.language}>
      <Globe size={16} aria-hidden="true" className="lang-globe" />
      <ul>
        {LANGS.map((l) => (
          <li key={l}>
            <Link
              to={localPath(l, rest) + search + hash}
              lang={l}
              hrefLang={l}
              aria-current={l === lang ? 'true' : undefined}
              className={l === lang ? 'active' : ''}
              onClick={() => remember(l)}
              title={LANG_META[l].label}
            >
              <span aria-hidden="true">{LANG_META[l].short}</span>
              <span className="sr-only">{LANG_META[l].label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function DesktopItem({ item }) {
  const lp = useLocalPath()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }
    }
    document.addEventListener('pointerdown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  if (!item.children) {
    return (
      <li>
        <NavLink to={lp(item.to)} className="nav-link">
          {item.label}
        </NavLink>
      </li>
    )
  }
  const id = `sub-${item.key}`
  return (
    <li ref={ref} className={`has-sub ${open ? 'open' : ''}`} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" className="nav-link" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {item.label} <ChevronDown size={16} aria-hidden="true" className="chev" />
      </button>
      <div className="submenu" id={id} hidden={!open}>
        <ul>
          <li>
            <Link to={lp(item.to)} className="submenu-overview">
              {item.label}
            </Link>
          </li>
          {item.children.map((c) => (
            <li key={c.to}>
              <Link to={lp(c.to)}>{c.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

function MobileMenu({ open, onClose, tree }) {
  const T = useT()
  const lp = useLocalPath()
  const panel = useRef(null)
  const [expanded, setExpanded] = useState(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    panel.current?.querySelector('button, a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll('a, button')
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
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label={T.a11y.mainNav} ref={panel}>
      <div className="mobile-menu-top">
        <LangSwitcher />
        <button type="button" className="icon-btn" onClick={onClose} aria-label={T.a11y.close}>
          <X size={24} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label={T.a11y.mainNav}>
        <ul className="mobile-nav">
          <li>
            <Link to={lp('')} className="mobile-link">
              {T.nav.home}
            </Link>
          </li>
          {tree.map((item) =>
            item.children ? (
              <li key={item.key}>
                <button
                  type="button"
                  className="mobile-link"
                  aria-expanded={expanded === item.key}
                  onClick={() => setExpanded((k) => (k === item.key ? null : item.key))}
                >
                  {item.label} <ChevronDown size={20} aria-hidden="true" className="chev" />
                </button>
                {expanded === item.key && (
                  <ul className="mobile-sub">
                    <li>
                      <Link to={lp(item.to)}>{item.label}</Link>
                    </li>
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <Link to={lp(c.to)}>{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={item.key}>
                <Link to={lp(item.to)} className="mobile-link">
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>
      <Link to={lp('solidarite')} className="btn btn-cta btn-block">
        <Heart size={18} aria-hidden="true" /> {T.nav.cta}
      </Link>
    </div>
  )
}

export default function Header() {
  const T = useT()
  const lp = useLocalPath()
  const settings = useSettings()
  const [sizeIdx, setSizeIdx] = useTextSize()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, search } = useLocation()
  const tree = navTree(T)

  useEffect(() => setMobileOpen(false), [pathname, search])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            {settings.phone && (
              <a href={telHref(settings.phone)} className="topbar-link">
                <Phone size={15} aria-hidden="true" /> <span dir="ltr">{settings.phone}</span>
              </a>
            )}
            {settings.email && (
              <a href={`mailto:${settings.email}`} className="topbar-link topbar-email">
                <Mail size={15} aria-hidden="true" /> <span dir="ltr">{settings.email}</span>
              </a>
            )}
            {settings.facebook && (
              <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="topbar-link topbar-fb">
                <FacebookIcon size={15} /> <span>Facebook</span>
                <span className="sr-only">{T.a11y.newTab}</span>
              </a>
            )}
            {settings.youtube && (
              <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="topbar-link topbar-fb">
                <YoutubeIcon size={15} /> <span>YouTube</span>
                <span className="sr-only">{T.a11y.newTab}</span>
              </a>
            )}
          </div>
          <div className="topbar-right">
            <div className="textsize" role="group" aria-label={T.a11y.textSize}>
              <button type="button" onClick={() => setSizeIdx(Math.max(0, sizeIdx - 1))} disabled={sizeIdx === 0} aria-label={T.a11y.decrease}>
                <AArrowDown size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setSizeIdx(Math.min(SIZES.length - 1, sizeIdx + 1))} disabled={sizeIdx === SIZES.length - 1} aria-label={T.a11y.increase}>
                <AArrowUp size={18} aria-hidden="true" />
              </button>
            </div>
            <LangSwitcher />
          </div>
        </div>
      </div>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          <Link to={lp('')} className="brand" aria-label={`${T.meta.siteName} — ${T.nav.home}`}>
            <img src={asset('img/logo.png')} alt="" width="44" height="66" />
            <span className="brand-text">
              <span className="brand-name">{T.meta.shortName}</span>
              <span className="brand-sub">{T.meta.tagline}</span>
            </span>
          </Link>
          <nav className="main-nav" aria-label={T.a11y.mainNav}>
            <ul>
              {tree.map((item) => (
                <DesktopItem key={item.key} item={item} />
              ))}
            </ul>
          </nav>
          <Link to={lp('solidarite')} className="btn btn-cta header-cta">
            <Heart size={18} aria-hidden="true" /> <span>{T.nav.cta}</span>
          </Link>
          <button type="button" className="icon-btn burger" aria-label={T.a11y.menu} aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}>
            <Menu size={26} aria-hidden="true" />
          </button>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} tree={tree} />
    </>
  )
}
