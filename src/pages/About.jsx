import { Link } from 'react-router'
import { Eye, Target, HeartHandshake, Users, ShieldCheck, BadgeCheck, Sparkles, Scale, Lock, Sun } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { PageHero, RichText, SectionHead, EmptyState, DirArrow } from '../components/ui.jsx'
import { useLoc, useT, useLocalPath } from '../i18n/index.jsx'
import { usePublished } from '../lib/store.js'
import { asset } from '../config.js'
import { PartnerList } from './Home.jsx'
import { GalleryGrid } from './Gallery.jsx'

const VALUE_ICONS = [HeartHandshake, Users, Lock, Scale, Sun]

export default function About() {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const A = T.about
  const milestones = usePublished('milestones')
  const team = usePublished('team')
  const partners = usePublished('partners')
  const gallery = usePublished('gallery').filter((g) => (g.album?.fr ?? g.album) === 'institution').slice(0, 6)

  return (
    <>
      <Seo title={A.title} description={A.intro} />
      <PageHero title={A.title} intro={A.intro} crumbs={[{ label: A.title }]} />

      <nav className="subnav" aria-label={A.title}>
        <div className="container">
          <ul>
            {[
              ['presentation', T.nav.aboutItems.presentation],
              ['histoire', T.nav.aboutItems.history],
              ['mission', T.nav.aboutItems.mission],
              ['valeurs', T.nav.aboutItems.values],
              ['equipe', T.nav.aboutItems.team],
              ['partenaires', T.nav.aboutItems.partners],
            ].map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="section" id="presentation" aria-labelledby="pres-t">
        <div className="container editorial">
          <div className="editorial-media">
            <div className="logo-panel">
              <img src={asset('img/logo.png')} alt={T.meta.siteName} width="200" height="300" loading="lazy" />
            </div>
          </div>
          <div>
            <p className="eyebrow">{T.meta.siteName}</p>
            <h2 id="pres-t">{A.presentation.title}</h2>
            <RichText text={A.presentation.text} className="lead-prose" />
            <div className="pill-row">
              <span className="pill">
                <BadgeCheck size={16} aria-hidden="true" /> FAAPAC
              </span>
              <span className="pill">
                <BadgeCheck size={16} aria-hidden="true" /> UICC
              </span>
              <span className="pill">
                <ShieldCheck size={16} aria-hidden="true" /> CPMC — Alger
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint" id="histoire" aria-labelledby="hist-t">
        <div className="container two-col">
          <div>
            <h2 id="hist-t">{A.history.title}</h2>
            <p className="lead">{A.history.text}</p>
            <div className="vision">
              <Eye size={24} aria-hidden="true" />
              <div>
                <h3>{A.vision.title}</h3>
                <p>{A.vision.text}</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="h4" id="evolution">
              {A.timeline.title}
            </h3>
            <ol className="timeline">
              {milestones.map((m) => (
                <li key={m.id}>
                  <span className="timeline-year">{m.year || '•'}</span>
                  <div>
                    <h4>{L(m.title)}</h4>
                    <p>{L(m.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" id="mission" aria-labelledby="mission-t">
        <div className="container">
          <SectionHead title={A.mission.title} id="mission-t" eyebrow={T.nav.aboutItems.mission} />
          <ol className="steps">
            {A.mission.items.map((m, i) => (
              <li key={m.t} className="step">
                <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>
                  <Target size={20} aria-hidden="true" /> {m.t}
                </h3>
                <p>{m.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint" id="valeurs" aria-labelledby="values-t">
        <div className="container">
          <SectionHead title={A.values.title} id="values-t" />
          <ul className="values">
            {A.values.items.map((v, i) => {
              const I = VALUE_ICONS[i] || Sparkles
              return (
                <li key={v.t}>
                  <span className="mission-icon">
                    <I size={22} aria-hidden="true" />
                  </span>
                  <h3>{v.t}</h3>
                  <p>{v.d}</p>
                </li>
              )
            })}
          </ul>
          <div className="engagement" id="engagement">
            <h3>{A.engagement.title}</h3>
            <p>{A.engagement.text}</p>
          </div>
        </div>
      </section>

      <section className="section" id="equipe" aria-labelledby="team-t">
        <div className="container">
          <SectionHead title={A.team.title} id="team-t" />
          {team.length ? (
            <ul className="team">
              {team.map((m) => (
                <li key={m.id} className="member">
                  <div className="member-photo">{m.photo ? <img src={asset(m.photo)} alt="" loading="lazy" /> : <Users size={32} aria-hidden="true" />}</div>
                  <h3>{m.name}</h3>
                  <p className="muted">{L(m.role)}</p>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon="Users">{A.team.empty}</EmptyState>
          )}
        </div>
      </section>

      <section className="section section-tint" id="partenaires" aria-labelledby="partners-t">
        <div className="container">
          <SectionHead
            title={A.partners.title}
            id="partners-t"
            action={
              <Link to={lp('solidarite#partenaire')} className="link-arrow">
                {T.nav.solidarityItems.partner} <DirArrow />
              </Link>
            }
          />
          <PartnerList partners={partners} />
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="section" id="galerie" aria-labelledby="gal-t">
          <div className="container">
            <SectionHead title={A.gallery.title} id="gal-t" />
            <GalleryGrid items={gallery} />
          </div>
        </section>
      )}
    </>
  )
}
