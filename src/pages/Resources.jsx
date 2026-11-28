import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ExternalLink, Ribbon, Activity, Wind, User, Flower2, Layers } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import {
  PageHero, SectionHead, ResourceCard, FaqList, Disclaimer, SearchBox, FilterChips, normalize, RichText, Sources,
  MedicalReviewNote, ShareButtons, Cover, Badge, DirArrow, EmptyState,
} from '../components/ui.jsx'
import { useLoc, useT, useLocalPath, useLang, formatDate } from '../i18n/index.jsx'
import { usePublished } from '../lib/store.js'
import { externalLinks } from '../data/resources.js'
import NotFound from './NotFound.jsx'

const TYPES = [
  ['breast', Ribbon],
  ['colorectal', Activity],
  ['lung', Wind],
  ['prostate', User],
  ['cervical', Flower2],
  ['other', Layers],
]

export default function Resources() {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const R = T.resources
  const all = usePublished('resources')
  const faq = usePublished('faq').filter((f) => f.category === 'cancer' || f.category === 'support')
  const [params, setParams] = useSearchParams()
  const cat = params.get('categorie') || 'all'
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const nq = normalize(q)
    return all.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false
      if (!nq) return true
      return normalize(`${L(r.title)} ${L(r.excerpt)} ${L(r.body)}`).includes(nq)
    })
  }, [all, cat, q, L])

  const setCat = (c) => {
    const next = new URLSearchParams(params)
    if (c === 'all') next.delete('categorie')
    else next.set('categorie', c)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const usedCats = Object.keys(R.categories).filter((c) => all.some((r) => r.category === c))

  return (
    <>
      <Seo title={R.title} description={R.intro} />
      <PageHero title={R.title} intro={R.intro} crumbs={[{ label: R.title }]} tone="teal" />

      <section className="section" aria-labelledby="lib-t">
        <div className="container">
          <h2 id="lib-t" className="sr-only">
            {R.title}
          </h2>
          <div className="toolbar">
            <SearchBox value={q} onChange={setQ} label={T.common.search} placeholder={T.common.searchPlaceholder} />
            <FilterChips
              label={T.common.category}
              value={cat}
              onChange={setCat}
              options={[{ value: 'all', label: T.common.all }, ...usedCats.map((c) => ({ value: c, label: R.categories[c] }))]}
            />
          </div>
          <p className="result-count" role="status">
            {T.common.resultCount(list.length)}
          </p>
          {list.length ? (
            <div className="card-grid">
              {list.map((r) => (
                <ResourceCard key={r.id} item={r} />
              ))}
            </div>
          ) : (
            <EmptyState icon="Search">{T.common.noResults}</EmptyState>
          )}
          <Disclaimer />
        </div>
      </section>

      <section className="section section-tint" id="types" aria-labelledby="types-t">
        <div className="container">
          <SectionHead title={R.typesTitle} id="types-t" />
          <ul className="type-grid">
            {TYPES.map(([key, I]) => {
              const art = all.find((r) => r.category === key)
              const content = (
                <>
                  <span className="mission-icon">
                    <I size={24} aria-hidden="true" />
                  </span>
                  <span className="type-name">{R.categories[key]}</span>
                  <DirArrow />
                </>
              )
              return (
                <li key={key}>
                  {art ? (
                    <Link to={lp(`cancer-prevention/${art.slug}`)} className="type-card">
                      {content}
                    </Link>
                  ) : (
                    <button type="button" className="type-card" onClick={() => setCat(key)}>
                      {content}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-t">
        <div className="container two-col">
          <div>
            <SectionHead title={R.faqTitle} id="faq-t" />
            <FaqList items={faq} />
          </div>
          <aside className="soft-card" aria-labelledby="ext-t">
            <h2 className="h3" id="ext-t">
              {R.externalTitle}
            </h2>
            <ul className="ext-links stacked">
              {externalLinks.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {L(l.label)} <ExternalLink size={14} aria-hidden="true" />
                    <span className="sr-only">{T.a11y.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}

export function ResourceArticle() {
  const { slug } = useParams()
  const T = useT()
  const L = useLoc()
  const lang = useLang()
  const lp = useLocalPath()
  const all = usePublished('resources')
  const item = all.find((r) => r.slug === slug)
  if (!item) return <NotFound />
  const related = all.filter((r) => r.id !== item.id && (r.featured || r.category === item.category)).slice(0, 3)
  const title = L(item.title)
  return (
    <>
      <Seo title={L(item.seo?.title) || title} description={L(item.seo?.description) || L(item.excerpt)} image={item.image} type="article" />
      <PageHero title={title} intro={L(item.excerpt)} crumbs={[{ label: T.resources.title, to: 'cancer-prevention' }, { label: title }]} tone="teal">
        <div className="article-meta">
          <Badge tone="light">{T.resources.categories[item.category]}</Badge>
          <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
        </div>
      </PageHero>
      <article className="section">
        <div className="container article-layout">
          <div className="article-main">
            <Cover item={item} ratio="21/9" className="article-cover" eager />
            {item.medicalReview === 'pending' && <MedicalReviewNote />}
            <RichText text={L(item.body)} />
            <Disclaimer />
            <Sources sources={item.sources} />
            <ShareButtons title={title} />
          </div>
          <aside className="article-aside">
            <h2 className="h4">{T.resources.recommended}</h2>
            <ul className="aside-list">
              {related.map((r) => (
                <li key={r.id}>
                  <Link to={lp(`cancer-prevention/${r.slug}`)}>{L(r.title)}</Link>
                </li>
              ))}
            </ul>
            <Link to={lp('accompagnement#demande')} className="btn btn-cta btn-block">
              {T.support.contactCta}
            </Link>
          </aside>
        </div>
      </article>
    </>
  )
}
