import { useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Calendar, MapPin, Tag, Users, Images } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { PageHero, ActionCard, FilterChips, EmptyState, RichText, Cover, Badge, StatusBadge, ShareButtons, DirArrow } from '../components/ui.jsx'
import { useLoc, useT, useLocalPath } from '../i18n/index.jsx'
import { usePublished } from '../lib/store.js'
import { GalleryGrid } from './Gallery.jsx'
import NotFound from './NotFound.jsx'

export default function Actions() {
  const T = useT()
  const lp = useLocalPath()
  const A = T.actions
  const all = usePublished('actions')
  const [params, setParams] = useSearchParams()
  const type = params.get('type') || 'all'
  const state = params.get('statut') || 'all'

  const list = useMemo(() => all.filter((a) => (type === 'all' || a.type === type) && (state === 'all' || a.state === state)), [all, type, state])

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  return (
    <>
      <Seo title={A.title} description={A.intro} />
      <PageHero title={A.title} intro={A.intro} crumbs={[{ label: A.title }]}>
        <div className="hero-actions">
          <Link to={lp('galerie')} className="btn btn-light">
            <Images size={18} aria-hidden="true" /> {A.galleryCta}
          </Link>
        </div>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="toolbar">
            <FilterChips
              label={T.common.category}
              value={type}
              onChange={(v) => update('type', v)}
              options={[{ value: 'all', label: T.common.all }, ...Object.entries(A.types).map(([value, label]) => ({ value, label }))]}
            />
            <FilterChips
              label={T.common.status}
              value={state}
              onChange={(v) => update('statut', v)}
              options={[{ value: 'all', label: T.common.all }, ...Object.entries(T.common.statuses).map(([value, label]) => ({ value, label }))]}
            />
          </div>
          <p className="result-count" role="status">
            {T.common.resultCount(list.length)}
          </p>
          {list.length ? (
            <div className="card-grid">
              {list.map((a) => (
                <ActionCard key={a.id} item={a} />
              ))}
            </div>
          ) : (
            <EmptyState icon="Calendar">{T.common.noResults}</EmptyState>
          )}
        </div>
      </section>
    </>
  )
}

export function ActionDetail() {
  const { slug } = useParams()
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const all = usePublished('actions')
  const gallery = usePublished('gallery')
  const item = all.find((a) => a.slug === slug)
  if (!item) return <NotFound />
  const title = L(item.title)
  const pics = gallery.filter((g) => g.action === item.slug)
  const related = all.filter((a) => a.id !== item.id).slice(0, 3)
  const participation = L(item.participation)

  return (
    <>
      <Seo title={title} description={L(item.excerpt)} image={item.image} type="article" />
      <PageHero title={title} intro={L(item.excerpt)} crumbs={[{ label: T.actions.title, to: 'actions' }, { label: title }]}>
        <div className="article-meta">
          <Badge tone="light">{T.actions.typeSingular[item.type]}</Badge>
          <StatusBadge state={item.state} />
        </div>
      </PageHero>
      <article className="section">
        <div className="container article-layout">
          <div className="article-main">
            <Cover item={item} ratio="21/9" className="article-cover" eager />
            <RichText text={L(item.body)} />
            {pics.length > 0 && (
              <>
                <h2>{T.common.gallery}</h2>
                <GalleryGrid items={pics} />
              </>
            )}
            <ShareButtons title={title} />
          </div>
          <aside className="article-aside">
            <dl className="facts">
              {L(item.dateLabel) && (
                <div>
                  <dt>
                    <Calendar size={18} aria-hidden="true" /> {T.common.date}
                  </dt>
                  <dd>{L(item.dateLabel)}</dd>
                </div>
              )}
              {L(item.location) && (
                <div>
                  <dt>
                    <MapPin size={18} aria-hidden="true" /> {T.common.location}
                  </dt>
                  <dd>{L(item.location)}</dd>
                </div>
              )}
              <div>
                <dt>
                  <Tag size={18} aria-hidden="true" /> {T.common.category}
                </dt>
                <dd>{T.actions.typeSingular[item.type]}</dd>
              </div>
            </dl>
            <div className="soft-card">
              <h2 className="h4">
                <Users size={18} aria-hidden="true" /> {T.actions.participationTitle}
              </h2>
              <p>{participation || T.common.toComplete}</p>
              <Link to={lp('contact')} className="btn btn-primary btn-block">
                {T.nav.contact}
              </Link>
            </div>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <section className="section section-tint" aria-labelledby="rel-t">
          <div className="container">
            <div className="section-head">
              <h2 id="rel-t">{T.common.related}</h2>
              <Link to={lp('actions')} className="link-arrow">
                {T.common.seeAll} <DirArrow />
              </Link>
            </div>
            <div className="card-grid">
              {related.map((a) => (
                <ActionCard key={a.id} item={a} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
