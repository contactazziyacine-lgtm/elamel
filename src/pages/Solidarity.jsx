import { Heart, HandHeart, Handshake, CheckCircle2, Landmark, ShieldCheck, Phone } from 'lucide-react'
import { Link } from 'react-router'
import { telHref } from '../config.js'
import Seo from '../components/Seo.jsx'
import { PageHero } from '../components/ui.jsx'
import { VolunteerForm, PartnerForm } from '../components/Forms.jsx'
import { useLoc, useT, useLocalPath } from '../i18n/index.jsx'
import { useSettings } from '../lib/store.js'

export default function Solidarity() {
  const T = useT()
  const L = useLoc()
  const lp = useLocalPath()
  const S = T.solidarity
  const settings = useSettings()
  const d = settings.donation || {}
  const hasDonation = d.enabled && (d.rib || d.ccp)

  return (
    <>
      <Seo title={S.title} description={S.intro} />
      <PageHero title={S.title} intro={S.intro} crumbs={[{ label: S.title }]} tone="warm">
        <div className="hero-actions">
          <a href="#don" className="btn btn-cta">
            <Heart size={18} aria-hidden="true" /> {S.donate.title}
          </a>
          <a href="#benevole" className="btn btn-light">
            <HandHeart size={18} aria-hidden="true" /> {S.volunteer.title}
          </a>
          <a href="#partenaire" className="btn btn-outline-light">
            <Handshake size={18} aria-hidden="true" /> {S.partner.title}
          </a>
        </div>
      </PageHero>

      <section className="section" id="don" aria-labelledby="don-t">
        <div className="container">
          <h2 id="don-t">{S.donate.title}</h2>
          <div className="donate-grid">
            <div className="soft-card">
              <h3>{S.donate.why}</h3>
              <p>{S.donate.whyText}</p>
            </div>
            <div className="soft-card">
              <h3>{S.donate.how}</h3>
              <ul className="check-list">
                {S.donate.howItems.map((i) => (
                  <li key={i}>
                    <CheckCircle2 size={20} aria-hidden="true" /> <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="soft-card donate-official">
              <h3>
                <Landmark size={20} aria-hidden="true" /> {hasDonation ? S.donate.official : S.donate.means}
              </h3>
              {hasDonation ? (
                <dl className="bank">
                  {d.accountHolder && (
                    <div>
                      <dt>Titulaire / الحامل / Holder</dt>
                      <dd>{d.accountHolder}</dd>
                    </div>
                  )}
                  {d.bank && (
                    <div>
                      <dt>Banque / البنك / Bank</dt>
                      <dd>{d.bank}</dd>
                    </div>
                  )}
                  {d.rib && (
                    <div>
                      <dt>RIB</dt>
                      <dd dir="ltr" className="mono">
                        {d.rib}
                      </dd>
                    </div>
                  )}
                  {d.ccp && (
                    <div>
                      <dt>CCP</dt>
                      <dd dir="ltr" className="mono">
                        {d.ccp}
                      </dd>
                    </div>
                  )}
                  {L(d.note) && <p>{L(d.note)}</p>}
                </dl>
              ) : (
                <>
                  <p>{S.donate.pending}</p>
                  <div className="btn-row">
                    <Link to={lp('contact')} className="btn btn-primary">
                      {T.nav.contact}
                    </Link>
                    {settings.phone && (
                      <a href={telHref(settings.phone)} className="btn btn-ghost">
                        <Phone size={18} aria-hidden="true" /> <span dir="ltr">{settings.phone}</span>
                      </a>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
          <p className="notice">
            <ShieldCheck size={20} aria-hidden="true" /> <span>{S.donate.transparency}</span>
          </p>
        </div>
      </section>

      <section className="section section-tint" id="benevole" aria-labelledby="vol-t">
        <div className="container form-layout">
          <div>
            <h2 id="vol-t">{S.volunteer.title}</h2>
            <p className="lead">{S.volunteer.text}</p>
          </div>
          <div className="form-card">
            <VolunteerForm />
          </div>
        </div>
      </section>

      <section className="section" id="partenaire" aria-labelledby="par-t">
        <div className="container form-layout">
          <div>
            <h2 id="par-t">{S.partner.title}</h2>
            <p className="lead">{S.partner.text}</p>
          </div>
          <div className="form-card">
            <PartnerForm />
          </div>
        </div>
      </section>
    </>
  )
}
