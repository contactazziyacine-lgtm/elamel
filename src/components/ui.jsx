import { useId, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router'
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, Calendar, Check, ChevronLeft, ChevronRight, Copy, Flower2,
  Globe, HandHeart, HeartHandshake, Info, Landmark, Layers, Mail, MapPin, Megaphone, MessageCircle,
  Ribbon, Search, ShieldCheck, Stethoscope, User, Users, Wind, Sparkles, Compass, HandCoins, Handshake, Heart,
} from 'lucide-react'
import { useLang, useLoc, useT, useLocalPath, formatDate } from '../i18n/index.jsx'
import { asset, SITE_URL, BASENAME } from '../config.js'
import { FacebookIcon, LinkedinIcon, WhatsappIcon } from './brand.jsx'

export const ICONS = {
  Activity, BookOpen, Flower2, Globe, HandHeart, HeartHandshake, Info, Landmark, Layers, Megaphone, Ribbon, Search,
  ShieldCheck, Stethoscope, User, Users, Wind, Sparkles, Compass, HandCoins, Handshake, Heart, MessageCircle, Calendar,
}

export function Icon({ name, size = 22, ...rest }) {
  const C = ICONS[name] || Sparkles
  return <C size={size} aria-hidden="true" focusable="false" {...rest} />
}

/** Flèche directionnelle qui s'inverse automatiquement en RTL. */
export function DirArrow({ back = false, size = 18 }) {
  const lang = useLang()
  const rtl = lang === 'ar'
  const C = back !== rtl ? ArrowLeft : ArrowRight
  return <C size={size} aria-hidden="true" focusable="false" className="dir-arrow" />
}

export function DirChevron({ back = false, size = 18 }) {
  const rtl = useLang() === 'ar'
  const C = back !== rtl ? ChevronLeft : ChevronRight
  return <C size={size} aria-hidden="true" focusable="false" />
}

const TONES = {
  violet: ['#4B2470', '#8A5BC0'],
  rose: ['#9C2F5E', '#D97BA3'],
  teal: ['#0B5F5B', '#3E9E94'],
  blue: ['#174F8F', '#5A93D3'],
  amber: ['#93501A', '#DA9A47'],
}

/** Visuel de couverture : image si fournie, sinon composition graphique originale. */
export function Cover({ item, ratio = '16/10', className = '', eager = false }) {
  const tone = TONES[item?.cover?.tone] || TONES.violet
  const id = 'g' + useId().replace(/[^a-zA-Z0-9]/g, '')
  if (item?.image) {
    return (
      <div className={`cover ${className}`} style={{ aspectRatio: ratio }}>
        <img src={asset(item.image)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
    )
  }
  return (
    <div className={`cover cover-art ${className}`} style={{ aspectRatio: ratio }} aria-hidden="true">
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="presentation">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={tone[0]} />
            <stop offset="1" stopColor={tone[1]} />
          </linearGradient>
        </defs>
        <rect width="320" height="200" fill={`url(#${id})`} />
        <circle cx="270" cy="30" r="90" fill="#fff" opacity=".08" />
        <circle cx="40" cy="190" r="70" fill="#fff" opacity=".07" />
        <path d="M0 150 C 80 120, 160 190, 320 140 L320 200 L0 200Z" fill="#fff" opacity=".08" />
      </svg>
      <span className="cover-icon">
        <Icon name={item?.cover?.icon} size={40} strokeWidth={1.6} />
      </span>
    </div>
  )
}

export function PageHero({ title, intro, crumbs = [], children, tone = 'violet' }) {
  return (
    <header className={`page-hero tone-${tone}`}>
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </header>
  )
}

export function Breadcrumbs({ items }) {
  const T = useT()
  const lp = useLocalPath()
  if (!items?.length) return null
  return (
    <nav aria-label={T.a11y.breadcrumb} className="breadcrumbs">
      <ol>
        <li>
          <Link to={lp('')}>{T.nav.home}</Link>
        </li>
        {items.map((c, i) => (
          <li key={i}>
            {c.to && i < items.length - 1 ? <Link to={lp(c.to)}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function SectionHead({ eyebrow, title, subtitle, action, id, center }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id}>{title}</h2>
        {subtitle && <p className="section-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Badge({ children, tone = 'neutral' }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function StatusBadge({ state }) {
  const T = useT()
  if (!state) return null
  const tone = state === 'upcoming' ? 'amber' : state === 'ongoing' ? 'green' : 'neutral'
  return <Badge tone={tone}>{T.common.statuses[state]}</Badge>
}

/** Liens en ligne [texte](https://…) : seuls les liens http(s) sont rendus. */
function inline(text) {
  const parts = String(text).split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g)
  return parts.map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/)
    return m ? (
      <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer">
        {m[1]}
      </a>
    ) : (
      part
    )
  })
}

/** Rendu Markdown minimal : ## titres, listes "- ", paragraphes, liens. */
export function RichText({ text, className = '' }) {
  const blocks = useMemo(() => {
    const out = []
    let list = null
    String(text || '')
      .split('\n')
      .forEach((raw) => {
        const line = raw.trim()
        if (!line) {
          list = null
          return
        }
        if (line.startsWith('## ')) {
          list = null
          out.push({ t: 'h', v: line.slice(3) })
        } else if (line.startsWith('- ')) {
          if (!list) {
            list = { t: 'ul', v: [] }
            out.push(list)
          }
          list.v.push(line.slice(2))
        } else {
          list = null
          out.push({ t: 'p', v: line })
        }
      })
    return out
  }, [text])
  return (
    <div className={`prose ${className}`}>
      {blocks.map((b, i) =>
        b.t === 'h' ? (
          <h2 key={i}>{b.v}</h2>
        ) : b.t === 'ul' ? (
          <ul key={i}>
            {b.v.map((li, j) => (
              <li key={j}>{inline(li)}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>{inline(b.v)}</p>
        )
      )}
    </div>
  )
}

export function Disclaimer() {
  const T = useT()
  return (
    <aside className="disclaimer" role="note">
      <Stethoscope size={22} aria-hidden="true" />
      <p>{T.common.disclaimer}</p>
    </aside>
  )
}

export function MedicalReviewNote() {
  const T = useT()
  return (
    <p className="review-note">
      <Info size={16} aria-hidden="true" /> {T.common.medicalReview}
    </p>
  )
}

export function Sources({ sources }) {
  const T = useT()
  if (!sources?.length) return null
  return (
    <aside className="sources">
      <h2 className="h4">{T.common.sources}</h2>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label} <span className="sr-only">{T.a11y.newTab}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}

export function Card({ to, item, meta, badge, title, excerpt, cta }) {
  const T = useT()
  return (
    <article className="card">
      <Link to={to} className="card-media" tabIndex={-1} aria-hidden="true">
        <Cover item={item} />
      </Link>
      <div className="card-body">
        <div className="card-meta">
          {badge}
          {meta && <span className="muted">{meta}</span>}
        </div>
        <h3 className="card-title">
          <Link to={to} className="stretched">
            {title}
          </Link>
        </h3>
        {excerpt && <p className="card-text">{excerpt}</p>}
        <span className="card-cta" aria-hidden="true">
          {cta || T.common.readMore} <DirArrow />
        </span>
      </div>
    </article>
  )
}

export function NewsCard({ item }) {
  const T = useT()
  const L = useLoc()
  const lang = useLang()
  const lp = useLocalPath()
  return (
    <Card
      to={lp(`actualites/${item.slug}`)}
      item={item}
      badge={<Badge tone="violet">{T.news.categories[item.category] || item.category}</Badge>}
      meta={<time dateTime={item.date}>{formatDate(item.date, lang)}</time>}
      title={L(item.title)}
      excerpt={L(item.excerpt)}
    />
  )
}

export function ActionCard({ item }) {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  return (
    <Card
      to={lp(`actions/${item.slug}`)}
      item={item}
      badge={
        <>
          <Badge tone="violet">{T.actions.typeSingular[item.type]}</Badge>
          <StatusBadge state={item.state} />
        </>
      }
      meta={L(item.dateLabel)}
      title={L(item.title)}
      excerpt={L(item.excerpt)}
      cta={T.common.discover}
    />
  )
}

export function ResourceCard({ item }) {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  return (
    <Card
      to={lp(`cancer-prevention/${item.slug}`)}
      item={item}
      badge={<Badge tone="teal">{T.resources.categories[item.category]}</Badge>}
      title={L(item.title)}
      excerpt={L(item.excerpt)}
    />
  )
}

export function FaqList({ items }) {
  const L = useLoc()
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.id} className="faq-item">
          <summary>
            <span>{L(f.q)}</span>
          </summary>
          <div className="faq-answer">
            <p>{L(f.a)}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

export function Pagination({ page, pages, onChange }) {
  const T = useT()
  if (pages <= 1) return null
  return (
    <nav className="pagination" aria-label={T.common.page}>
      <button type="button" className="btn btn-ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <DirChevron back /> <span>{T.a11y.previous}</span>
      </button>
      <ol>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <button
              type="button"
              className={`page-num ${n === page ? 'active' : ''}`}
              aria-current={n === page ? 'page' : undefined}
              aria-label={`${T.common.page} ${n}`}
              onClick={() => onChange(n)}
            >
              {n}
            </button>
          </li>
        ))}
      </ol>
      <button type="button" className="btn btn-ghost" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        <span>{T.a11y.next}</span> <DirChevron />
      </button>
    </nav>
  )
}

export function ShareButtons({ title }) {
  const T = useT()
  const { pathname } = useLocation()
  const [copied, setCopied] = useState(false)
  const url = SITE_URL + (BASENAME !== '/' && pathname.startsWith(BASENAME) ? pathname.slice(BASENAME.length) : pathname)
  const enc = encodeURIComponent
  const links = [
    { name: 'Facebook', icon: FacebookIcon, href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}` },
    { name: 'WhatsApp', icon: WhatsappIcon, href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { name: 'LinkedIn', icon: LinkedinIcon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
    { name: 'E-mail', icon: Mail, href: `mailto:?subject=${enc(title)}&body=${enc(url)}` },
  ]
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      /* ignore */
    }
  }
  return (
    <div className="share">
      <span className="share-label">{T.common.share}</span>
      {links.map(({ name, icon: I, href }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${T.common.share} — ${name} ${T.a11y.newTab}`}>
          <I size={18} />
        </a>
      ))}
      <button type="button" className="icon-btn" onClick={copy} aria-label={T.common.copyLink}>
        {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      </button>
      <span role="status" className="sr-only">
        {copied ? T.common.copied : ''}
      </span>
    </div>
  )
}

export function EmptyState({ icon = 'Info', children, action }) {
  return (
    <div className="empty">
      <span className="empty-icon">
        <Icon name={icon} size={28} />
      </span>
      <p>{children}</p>
      {action}
    </div>
  )
}

export function SearchBox({ value, onChange, label, placeholder }) {
  return (
    <div className="searchbox">
      <Search size={20} aria-hidden="true" />
      <label className="sr-only" htmlFor="site-search">
        {label}
      </label>
      <input id="site-search" type="search" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}

export function FilterChips({ options, value, onChange, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" className={`chip ${value === o.value ? 'active' : ''}`} aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  )
}

export function ContactLine({ icon: I = MapPin, label, children }) {
  return (
    <div className="contact-line">
      <span className="contact-icon">
        <I size={20} aria-hidden="true" />
      </span>
      <div>
        <p className="contact-label">{label}</p>
        <div className="contact-value">{children}</div>
      </div>
    </div>
  )
}

/** Normalise un texte pour la recherche (accents, casse, diacritiques arabes). */
export function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ًͯ-ٰٟ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
}
