import { useState } from 'react'
import { telHref } from '../config.js'
import { MapPin, Phone, Mail, Clock, Map, ExternalLink } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { PageHero, ContactLine } from '../components/ui.jsx'
import { ContactForm } from '../components/Forms.jsx'
import { SocialLinks } from '../components/Layout.jsx'
import { useLoc, useT } from '../i18n/index.jsx'
import { useSettings } from '../lib/store.js'

export default function Contact() {
  const T = useT()
  const L = useLoc()
  const C = T.contact
  const s = useSettings()
  const [showMap, setShowMap] = useState(false)
  const q = encodeURIComponent(s.mapQuery || '')

  return (
    <>
      <Seo title={C.title} description={C.intro} />
      <PageHero title={C.title} intro={C.intro} crumbs={[{ label: C.title }]} />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <ContactLine icon={MapPin} label={C.address}>
              <address>{L(s.address)}</address>
            </ContactLine>
            {s.phone && (
              <ContactLine icon={Phone} label={C.phone}>
                <a href={telHref(s.phone)} dir="ltr">
                  {s.phone}
                </a>
              </ContactLine>
            )}
            {s.email && (
              <ContactLine icon={Mail} label={C.email}>
                <a href={`mailto:${s.email}`}>{s.email}</a>
              </ContactLine>
            )}
            {L(s.hours) && (
              <ContactLine icon={Clock} label={C.hours}>
                <p className="pre">{L(s.hours)}</p>
              </ContactLine>
            )}
            <div className="contact-social">
              <p className="contact-label">{C.social}</p>
              <SocialLinks settings={s} />
            </div>

            {s.mapQuery && (
              <div className="map-box">
                <h2 className="h4">
                  <Map size={18} aria-hidden="true" /> {C.map}
                </h2>
                {showMap ? (
                  <iframe
                    title={C.map}
                    src={`https://www.google.com/maps?q=${q}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="map-placeholder">
                    <p className="muted">{C.mapNotice}</p>
                    <div className="btn-row">
                      <button type="button" className="btn btn-primary" onClick={() => setShowMap(true)}>
                        {C.showMap}
                      </button>
                      <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                        {C.openMap} <ExternalLink size={16} aria-hidden="true" />
                        <span className="sr-only">{T.a11y.newTab}</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="form-card">
            <h2>{C.formTitle}</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
