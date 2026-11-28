import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { Calendar, PenLine } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import {
  PageHero, NewsCard, SearchBox, FilterChips, Pagination, EmptyState, normalize, RichText, Cover, Badge, ShareButtons,
  Sources, MedicalReviewNote, Disclaimer, DirArrow,
} from '../components/ui.jsx'
import { useLang, useLoc, useT, useLocalPath, formatDate } from '../i18n/index.jsx'
import { usePublished } from '../lib/store.js'
import NotFound from './NotFound.jsx'

const PER_PAGE = 6

export default function News() {
  const T = useT()
  const L = useLoc()
  const N = T.news
  const all = usePublished('news')
  const [params, setParams] = useSearchParams()
  const cat = params.get('categorie') || 'all'
  const [q, setQ] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const nq = normalize(q)
    return all.filter((n) => (cat === 'all' || n.category === cat) && (!nq || normalize(`${L(n.title)} ${L(n.excerpt)} ${L(n.body)}`).includes(nq)))
  }, [all, cat, q, L])
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, pages)
  const list = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const setCat = (c) => {
    const next = new URLSearchParams(params)
    if (c === 'all') next.delete('categorie')
    else next.set('categorie', c)
    setParams(next, { replace: true, preventScrollReset: true })
    setPage(1)
  }

  const goPage = (p) => {
    setPage(p)
    document.getElementById('news-list')?.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <Seo title={N.title} description={N.intro} />
      <PageHero title={N.title} intro={N.intro} crumbs={[{ label: N.title }]} />
      <section className="section">
        <div className="container">
          <div className="toolbar">
            <SearchBox
              value={q}
              onChange={(v) => {
                setQ(v)
                setPage(1)
              }}
              label={T.common.search}
              placeholder={T.common.searchPlaceholder}
            />
            <FilterChips
              label={T.common.category}
              value={cat}
              onChange={setCat}
              options={[{ value: 'all', label: T.common.all }, ...Object.entries(N.categories).map(([value, label]) => ({ value, label }))]}
            />
          </div>
          <p className="result-count" role="status" id="news-list" tabIndex={-1}>
            {T.common.resultCount(filtered.length)}
          </p>
          {list.length ? (
            <div className="card-grid">
              {list.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          ) : (
            <EmptyState icon="Search">{T.common.noResults}</EmptyState>
          )}
          <Pagination page={current} pages={pages} onChange={goPage} />
        </div>
      </section>
    </>
  )
}

export function NewsArticle() {
  const { slug } = useParams()
  const T = useT()
  const L = useLoc()
  const lang = useLang()
  const lp = useLocalPath()
  const all = usePublished('news')
  const item = all.find((n) => n.slug === slug)
  if (!item) return <NotFound />
  const title = L(item.title)
  const related = [...all.filter((n) => n.id !== item.id && n.category === item.category), ...all.filter((n) => n.id !== item.id && n.category !== item.category)].slice(0, 3)
  return (
    <>
      <Seo title={L(item.seo?.title) || title} description={L(item.seo?.description) || L(item.excerpt)} image={item.image} type="article" />
      <PageHero title={title} crumbs={[{ label: T.news.title, to: 'actualites' }, { label: title }]}>
        <div className="article-meta">
          <Badge tone="light">{T.news.categories[item.category]}</Badge>
          <span>
            <Calendar size={16} aria-hidden="true" /> <time dateTime={item.date}>{formatDate(item.date, lang)}</time>
          </span>
          {item.author && (
            <span>
              <PenLine size={16} aria-hidden="true" /> {T.common.by} {item.author}
            </span>
          )}
        </div>
      </PageHero>
      <article className="section">
        <div className="container article-narrow">
          <Cover item={item} ratio="21/9" className="article-cover" eager />
          <p className="lead">{L(item.excerpt)}</p>
          {item.medicalReview === 'pending' && <MedicalReviewNote />}
          <RichText text={L(item.body)} />
          {item.medicalReview && <Disclaimer />}
          <Sources sources={item.sources} />
          <ShareButtons title={title} />
        </div>
      </article>
      {related.length > 0 && (
        <section className="section section-tint" aria-labelledby="rel-t">
          <div className="container">
            <div className="section-head">
              <h2 id="rel-t">{T.common.related}</h2>
              <Link to={lp('actualites')} className="link-arrow">
                {T.home.news.all} <DirArrow />
              </Link>
            </div>
            <div className="card-grid">
              {related.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
