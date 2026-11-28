import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Phone, Mail, MapPin, Heart, HandHeart, Cookie } from 'lucide-react'
import { asset, telHref } from '../config.js'
import { useLoc, useT, useLocalPath, useLang } from '../i18n/index.jsx'
import { useSettings } from '../lib/store.js'
import Header, { LangSwitcher } from './Header.jsx'
import { navTree } from './nav.js'
import { NewsletterForm } from './Forms.jsx'
import { FacebookIcon, InstagramIcon, YoutubeIcon } from './brand.jsx'

export function SocialLinks({ settings }) {
  const T = useT()
  const links = [
    settings.facebook && { href: settings.facebook, label: 'Facebook', Icon: FacebookIcon },
    settings.instagram && { href: settings.instagram, label: 'Instagram', Icon: InstagramIcon },
    settings.youtube && { href: settings.youtube, label: 'YouTube', Icon: YoutubeIcon },
  ].filter(Boolean)
  if (!links.length) return null
  return (
    <ul className="social">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${label} ${T.a11y.newTab}`}>
            <Icon size={20} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function Footer() {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const settings = useSettings()
  const tree = navTree(T)
  const year = 2026
  return (
    <footer className="site-footer">
      <div className="container footer-newsletter">
        <div>
          <h2 className="h3">{T.newsletter.title}</h2>
          <p>{T.newsletter.text}</p>
        </div>
        <NewsletterForm variant="footer" />
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to={lp('')} className="brand brand-footer">
            <img src={asset('img/logo.png')} alt="" width="44" height="66" loading="lazy" />
            <span className="brand-text">
              <span className="brand-name">{T.meta.siteName}</span>
            </span>
          </Link>
          <p>{T.footer.about}</p>
          <SocialLinks settings={settings} />
        </div>
        <nav aria-label={T.footer.navigation}>
          <h2 className="footer-title">{T.footer.navigation}</h2>
          <ul className="footer-links">
            {tree.map((i) => (
              <li key={i.key}>
                <Link to={lp(i.to)}>{i.label}</Link>
              </li>
            ))}
            <li>
              <Link to={lp('galerie')}>{T.nav.actionsItems.gallery}</Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="footer-title">{T.nav.contact}</h2>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} aria-hidden="true" /> <span>{L(settings.address)}</span>
            </li>
            {settings.phone && (
              <li>
                <Phone size={18} aria-hidden="true" />
                <a href={telHref(settings.phone)} dir="ltr">
                  {settings.phone}
                </a>
              </li>
            )}
            {settings.email && (
              <li>
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
            )}
          </ul>
          <Link to={lp('solidarite')} className="btn btn-cta">
            <Heart size={18} aria-hidden="true" /> {T.nav.cta}
          </Link>
        </div>
        <div>
          <h2 className="footer-title">{T.footer.info}</h2>
          <ul className="footer-links">
            <li>
              <Link to={lp('mentions-legales')}>{T.footer.legal}</Link>
            </li>
            <li>
              <Link to={lp('confidentialite')}>{T.footer.privacy}</Link>
            </li>
            <li>
              <Link to={lp('conditions-utilisation')}>{T.footer.terms}</Link>
            </li>
            <li>
              <Link to={lp('cookies')}>{T.footer.cookies}</Link>
            </li>
          </ul>
          <LangSwitcher className="footer-lang" />
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            © {year} {T.meta.siteName}. {T.footer.rights}
          </p>
          <p className="muted-inverse">{T.common.disclaimer}</p>
          <p className="footer-credit" dir="ltr">
            Powered by <strong>Virtual Art Production</strong>
          </p>
        </div>
      </div>
    </footer>
  )
}

function MobileBar() {
  const T = useT()
  const lp = useLocalPath()
  const settings = useSettings()
  return (
    <nav className="mobile-bar" aria-label={T.nav.contact}>
      {settings.phone && (
        <a href={telHref(settings.phone)}>
          <Phone size={20} aria-hidden="true" />
          <span>{T.mobileBar.call}</span>
        </a>
      )}
      <Link to={lp('accompagnement#demande')}>
        <HandHeart size={20} aria-hidden="true" />
        <span>{T.mobileBar.support}</span>
      </Link>
      <Link to={lp('solidarite')} className="mobile-bar-cta">
        <Heart size={20} aria-hidden="true" />
        <span>{T.mobileBar.donate}</span>
      </Link>
    </nav>
  )
}

function CookieBanner() {
  const T = useT()
  const lp = useLocalPath()
  const [show, setShow] = useState(false)
  useEffect(() => {
    try {
      setShow(!localStorage.getItem('elamel-cookies'))
    } catch {
      /* ignore */
    }
  }, [])
  if (!show) return null
  const ok = () => {
    try {
      localStorage.setItem('elamel-cookies', new Date().toISOString())
    } catch {
      /* ignore */
    }
    setShow(false)
  }
  return (
    <div className="cookie-banner" role="region" aria-label={T.footer.cookies}>
      <Cookie size={22} aria-hidden="true" />
      <p>
        {T.cookies.text} <Link to={lp('cookies')}>{T.cookies.more}</Link>
      </p>
      <button type="button" className="btn btn-primary btn-sm" onClick={ok}>
        {T.cookies.ok}
      </button>
    </div>
  )
}

/** Gère le défilement : haut de page à chaque navigation, ou ancre si présente. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const t = setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
          if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
          el.focus({ preventScroll: true })
        }
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const T = useT()
  const lang = useLang()
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])
  return (
    <>
      <a href="#main" className="skip-link">
        {T.a11y.skip}
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <MobileBar />
      <CookieBanner />
    </>
  )
}
