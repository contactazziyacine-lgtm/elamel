import { useLocation } from 'react-router'
import Seo, { stripLang } from '../components/Seo.jsx'
import { PageHero, RichText } from '../components/ui.jsx'
import { useLoc } from '../i18n/index.jsx'
import { legalPages } from '../data/legal.js'
import NotFound from './NotFound.jsx'

export default function Legal() {
  const L = useLoc()
  const { pathname } = useLocation()
  const page = legalPages[stripLang(pathname)]
  if (!page) return <NotFound />
  const title = L(page.title)
  return (
    <>
      <Seo title={title} />
      <PageHero title={title} crumbs={[{ label: title }]} />
      <section className="section">
        <div className="container article-narrow">
          <RichText text={L(page.body)} />
        </div>
      </section>
    </>
  )
}
