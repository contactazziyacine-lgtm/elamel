import { Link } from 'react-router'
import { telHref } from '../config.js'
import { HeartHandshake, Users, Brain, Compass, HandHeart, Phone, CheckCircle2, ExternalLink } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { PageHero, SectionHead, FaqList, ResourceCard, DirArrow, Disclaimer } from '../components/ui.jsx'
import { SupportForm } from '../components/Forms.jsx'
import { useLoc, useT, useLocalPath } from '../i18n/index.jsx'
import { usePublished, useSettings } from '../lib/store.js'
import { externalLinks } from '../data/resources.js'

const ICONS = { patients: HeartHandshake, familles: Users, 'soutien-psychologique': Brain, orientation: Compass, services: HandHeart }

export default function Support() {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const S = T.support
  const settings = useSettings()
  const faq = usePublished('faq').filter((f) => f.category === 'support')
  const res = usePublished('resources').filter((r) => ['psychological', 'relatives', 'understanding'].includes(r.category))

  return (
    <>
      <Seo title={S.title} description={S.intro} />
      <PageHero title={S.title} intro={S.intro} crumbs={[{ label: S.title }]} tone="warm">
        <div className="hero-actions">
          <a href="#demande" className="btn btn-cta">
            <HandHeart size={18} aria-hidden="true" /> {S.contactCta}
          </a>
          {settings.phone && (
            <a href={telHref(settings.phone)} className="btn btn-light">
              <Phone size={18} aria-hidden="true" /> <span dir="ltr">{settings.phone}</span>
            </a>
          )}
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-t">
        <div className="container">
          <SectionHead title={S.howTitle} id="how-t" />
          <ul className="support-list">
            {S.how.map((h) => {
              const I = ICONS[h.id]
              return (
                <li key={h.id} id={h.id} className="support-item">
                  <span className="mission-icon">
                    <I size={24} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{h.t}</h3>
                    <p>{h.d}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="prac-t">
        <div className="container two-col">
          <div>
            <h2 id="prac-t">{S.practicalTitle}</h2>
            <ul className="check-list">
              {S.practical.map((p) => (
                <li key={p}>
                  <CheckCircle2 size={20} aria-hidden="true" /> <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="soft-card">
            <h2 className="h3">{S.familiesTitle}</h2>
            <p>{S.families}</p>
            <Link to={lp('cancer-prevention/conseils-aux-proches')} className="link-arrow">
              {T.common.readMore} <DirArrow />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="res-t">
        <div className="container">
          <SectionHead title={S.resourcesTitle} id="res-t" />
          <div className="card-grid">
            {res.map((r) => (
              <ResourceCard key={r.id} item={r} />
            ))}
          </div>
          <ul className="ext-links">
            {externalLinks.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noopener noreferrer">
                  {L(l.label)} <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">{T.a11y.newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="faq-t">
        <div className="container narrow">
          <SectionHead title={S.faqTitle} id="faq-t" />
          <FaqList items={faq} />
        </div>
      </section>

      <section className="section" id="demande" aria-labelledby="form-t">
        <div className="container form-layout">
          <div>
            <h2 id="form-t">{S.formTitle}</h2>
            <p className="lead">{S.formIntro}</p>
            <Disclaimer />
          </div>
          <div className="form-card">
            <SupportForm />
          </div>
        </div>
      </section>
    </>
  )
}
