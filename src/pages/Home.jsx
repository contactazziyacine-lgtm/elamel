import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { HeartHandshake, Users, BookOpen, HandHeart, Heart, Compass, Megaphone, ShieldCheck, Info, Handshake, Sparkles, MessageCircle, Quote, ExternalLink } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { ActionCard, NewsCard, ResourceCard, SectionHead, DirArrow, EmptyState, Disclaimer } from '../components/ui.jsx'
import { NewsletterForm } from '../components/Forms.jsx'
import { useLoc, useT, useLocalPath } from '../i18n/index.jsx'
import { usePublished, useSettings } from '../lib/store.js'
import { asset } from '../config.js'

const HELP_ICONS = { patient: HeartHandshake, relative: Users, info: BookOpen, support: MessageCircle, give: Heart }
const HELP_LINKS = {
  patient: 'accompagnement#patients',
  relative: 'accompagnement#familles',
  info: 'cancer-prevention',
  support: 'accompagnement#demande',
  give: 'solidarite',
}
const MISSION_ICONS = [HandHeart, HeartHandshake, Megaphone, ShieldCheck, Users, Info, Compass, Sparkles]

function HeroCollage({ settings }) {
  const T = useT()
  const slides = [settings.heroImage, ...(settings.heroSlides || [])].filter(Boolean)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => clearInterval(id)
  }, [slides.length])

  if (!slides.length) {
    return (
      <div className="hero-emblem" aria-hidden="true">
        <span className="ring ring-1" />
        <span className="ring ring-2" />
        <span className="ring ring-3" />
        <img src={asset('img/logo.png')} alt="" width="200" height="300" />
      </div>
    )
  }

  return (
    <div className="hero-collage">
      <span className="hero-ring" aria-hidden="true" />
      <div className="hero-slides" aria-hidden="true">
        {slides.map((src, i) => (
          <img
            key={src}
            src={asset(src)}
            alt=""
            className={i === index ? 'active' : ''}
            width="640"
            height="800"
            loading={i === 0 ? 'eager' : 'lazy'}
            fetchPriority={i === 0 ? 'high' : undefined}
            decoding="async"
          />
        ))}
      </div>
      {settings.heroInset && (
        <div className="hero-inset" aria-hidden="true">
          <img src={asset(settings.heroInset)} alt="" width="240" height="240" loading="lazy" />
        </div>
      )}
      <div className="hero-badge" aria-hidden="true">
        <img src={asset('img/logo.png')} alt="" width="40" height="60" />
      </div>
      {slides.length > 1 && (
        <div className="hero-dots">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              className={i === index ? 'active' : ''}
              aria-label={`${T.common.gallery} ${i + 1} / ${slides.length}`}
              aria-current={i === index ? 'true' : undefined}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function Hero() {
  const T = useT()
  const lp = useLocalPath()
  const settings = useSettings()
  const h = T.home.hero
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light">{h.eyebrow}</p>
          <h1 id="hero-title">{h.title}</h1>
          <p className="hero-sub">{h.subtitle}</p>
          <div className="hero-actions">
            <Link to={lp('accompagnement')} className="btn btn-light">
              {h.ctaHelp}
            </Link>
            <Link to={lp('solidarite')} className="btn btn-cta">
              <Heart size={18} aria-hidden="true" /> {h.ctaSupport}
            </Link>
            <Link to={lp('association')} className="btn btn-outline-light">
              {h.ctaDiscover} <DirArrow />
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <HeroCollage settings={settings} />
        </div>
      </div>
      <div className="container">
        <ul className="hero-facts">
          {T.home.facts.map((f) => (
            <li key={f.value}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Home() {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const actions = usePublished('actions').slice(0, 3)
  const news = usePublished('news').slice(0, 3)
  const resources = usePublished('resources').filter((r) => r.featured).slice(0, 4)
  const testimonials = usePublished('testimonials').slice(0, 3)
  const partners = usePublished('partners')
  const H = T.home

  return (
    <>
      <Seo />
      <Hero />

      {/* Présentation rapide */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container intro-grid">
          <div>
            <p className="eyebrow">{H.intro.eyebrow}</p>
            <h2 id="intro-title">{H.intro.title}</h2>
            <p className="lead">{H.intro.text}</p>
            <Link to={lp('association')} className="btn btn-primary">
              {H.intro.cta} <DirArrow />
            </Link>
          </div>
          <ul className="intro-points">
            {H.intro.points.map((p) => (
              <li key={p.t}>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vous avez besoin d'aide ? */}
      <section className="section section-tint" aria-labelledby="help-title">
        <div className="container">
          <SectionHead eyebrow={H.help.eyebrow} title={H.help.title} subtitle={H.help.subtitle} id="help-title" center />
          <ul className="help-grid">
            {H.help.cards.map((c) => {
              const I = HELP_ICONS[c.key]
              return (
                <li key={c.key}>
                  <Link to={lp(HELP_LINKS[c.key])} className={`help-card help-${c.key}`}>
                    <span className="help-icon">
                      <I size={30} aria-hidden="true" />
                    </span>
                    <span className="help-title">{c.t}</span>
                    <span className="help-text">{c.d}</span>
                    <span className="help-go" aria-hidden="true">
                      <DirArrow size={20} />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Missions */}
      <section className="section" aria-labelledby="missions-title">
        <div className="container">
          <SectionHead eyebrow={H.missions.eyebrow} title={H.missions.title} id="missions-title" />
          <ul className="mission-grid">
            {H.missions.items.map((m, i) => {
              const I = MISSION_ICONS[i]
              return (
                <li key={m.t} className="mission">
                  <span className="mission-icon">
                    <I size={24} aria-hidden="true" />
                  </span>
                  <h3>{m.t}</h3>
                  <p>{m.d}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Campagnes et actions */}
      <section className="section section-tint" aria-labelledby="campaigns-title">
        <div className="container">
          <SectionHead
            eyebrow={H.campaigns.eyebrow}
            title={H.campaigns.title}
            id="campaigns-title"
            action={
              <Link to={lp('actions')} className="link-arrow">
                {H.campaigns.all} <DirArrow />
              </Link>
            }
          />
          <div className="card-grid">
            {actions.map((a) => (
              <ActionCard key={a.id} item={a} />
            ))}
          </div>
        </div>
      </section>

      {/* Sensibilisation et prévention */}
      <section className="section" aria-labelledby="prev-title">
        <div className="container">
          <SectionHead
            eyebrow={H.prevention.eyebrow}
            title={H.prevention.title}
            subtitle={H.prevention.subtitle}
            id="prev-title"
            action={
              <Link to={lp('cancer-prevention')} className="link-arrow">
                {H.prevention.cta} <DirArrow />
              </Link>
            }
          />
          <div className="card-grid card-grid-4">
            {resources.map((r) => (
              <ResourceCard key={r.id} item={r} />
            ))}
          </div>
          <Disclaimer />
        </div>
      </section>

      {/* Actualités */}
      <section className="section section-tint" aria-labelledby="news-title">
        <div className="container">
          <SectionHead
            eyebrow={H.news.eyebrow}
            title={H.news.title}
            id="news-title"
            action={
              <Link to={lp('actualites')} className="link-arrow">
                {H.news.all} <DirArrow />
              </Link>
            }
          />
          <div className="card-grid">
            {news.map((n) => (
              <NewsCard key={n.id} item={n} />
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="section" aria-labelledby="testi-title">
        <div className="container">
          <SectionHead eyebrow={H.testimonials.eyebrow} title={H.testimonials.title} id="testi-title" />
          {testimonials.length ? (
            <ul className="testimonials">
              {testimonials.map((t) => (
                <li key={t.id} className="testimonial">
                  <Quote size={28} aria-hidden="true" className="quote-mark" />
                  <blockquote>
                    <p>{L(t.text)}</p>
                  </blockquote>
                  <div className="testimonial-author">
                    {t.photo && <img src={asset(t.photo)} alt="" width="48" height="48" loading="lazy" />}
                    <span>{L(t.author) || '—'}</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon="MessageCircle"
              action={
                <Link to={lp('contact')} className="btn btn-ghost">
                  {H.testimonials.share}
                </Link>
              }
            >
              {H.testimonials.empty}
            </EmptyState>
          )}
        </div>
      </section>

      {/* Solidarité */}
      <section className="solidarity-band" aria-labelledby="soli-title">
        <div className="container solidarity-inner">
          <div>
            <h2 id="soli-title">{H.solidarity.title}</h2>
            <p>{H.solidarity.text}</p>
          </div>
          <div className="solidarity-actions">
            <Link to={lp('solidarite#don')} className="btn btn-cta">
              <Heart size={18} aria-hidden="true" /> {H.solidarity.donate}
            </Link>
            <Link to={lp('solidarite#benevole')} className="btn btn-light">
              <HandHeart size={18} aria-hidden="true" /> {H.solidarity.volunteer}
            </Link>
            <Link to={lp('solidarite#partenaire')} className="btn btn-outline-light">
              <Handshake size={18} aria-hidden="true" /> {H.solidarity.partner}
            </Link>
            <Link to={lp('actions')} className="btn btn-outline-light">
              {H.solidarity.participate} <DirArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Partenaires */}
      {partners.length > 0 && (
        <section className="section" aria-labelledby="partners-title">
          <div className="container">
            <SectionHead eyebrow={H.partners.eyebrow} title={H.partners.title} id="partners-title" center />
            <PartnerList partners={partners} />
          </div>
        </section>
      )}

      {/* Spot de sensibilisation */}
      <SpotSection />

      {/* Newsletter */}
      <section className="section section-tint" aria-labelledby="nl-title">
        <div className="container newsletter-block">
          <div>
            <h2 id="nl-title">{T.newsletter.title}</h2>
            <p className="lead">{T.newsletter.text}</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  )
}

function SpotSection() {
  const T = useT()
  const settings = useSettings()
  if (!settings.spotVideo) return null
  const S = T.home.spot
  return (
    <section className="spot" aria-labelledby="spot-title">
      <div className="container spot-inner">
        <div className="spot-copy">
          <p className="eyebrow eyebrow-light">{S.eyebrow}</p>
          <h2 id="spot-title">{S.title}</h2>
          <p>{S.text}</p>
        </div>
        <div className="spot-player">
          <video
            controls
            playsInline
            preload="none"
            poster={settings.spotPoster ? asset(settings.spotPoster) : undefined}
            aria-label={S.label}
          >
            <source src={asset(settings.spotVideo)} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}

export function PartnerList({ partners }) {
  const L = useLoc()
  const T = useT()
  return (
    <ul className="partners">
      {partners.map((p) => {
        const inner = (
          <>
            <span className="partner-logo">{p.logo ? <img src={asset(p.logo)} alt="" loading="lazy" /> : <Handshake size={28} aria-hidden="true" />}</span>
            <span className="partner-name">{p.name}</span>
            <span className="partner-kind">{L(p.kind)}</span>
            {p.url && <ExternalLink size={14} aria-hidden="true" className="partner-ext" />}
          </>
        )
        return (
          <li key={p.id}>
            {p.url ? (
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="partner">
                {inner}
                <span className="sr-only">{T.a11y.newTab}</span>
              </a>
            ) : (
              <div className="partner">{inner}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
