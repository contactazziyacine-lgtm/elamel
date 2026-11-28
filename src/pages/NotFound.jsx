import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import { useT, useLocalPath } from '../i18n/index.jsx'

export default function NotFound() {
  const T = useT()
  const lp = useLocalPath()
  return (
    <>
      <Seo title={T.notFound.title} noindex />
      <section className="section notfound">
        <div className="container narrow center">
          <p className="notfound-code" aria-hidden="true">
            404
          </p>
          <h1>{T.notFound.title}</h1>
          <p className="lead">{T.notFound.text}</p>
          <Link to={lp('')} className="btn btn-primary">
            {T.notFound.home}
          </Link>
        </div>
      </section>
    </>
  )
}
