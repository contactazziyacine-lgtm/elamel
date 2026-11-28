import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { CircleCheck, CircleAlert, ShieldCheck, Send } from 'lucide-react'
import { useLang, useT, useLocalPath } from '../i18n/index.jsx'
import { submitForm, SpamError, EMAIL_RE, PHONE_RE } from '../lib/forms.js'
import { WILAYAS } from '../data/wilayas.js'

/* ---------------- Moteur de formulaire ---------------- */

function validate(spec, values, T) {
  const errors = {}
  spec.forEach((f) => {
    const v = values[f.name]
    const empty = v == null || v === '' || v === false || (Array.isArray(v) && v.length === 0)
    if (f.required && empty) errors[f.name] = f.type === 'consent' ? T.forms.consentRequired : T.forms.required
    else if (!empty && f.type === 'email' && !EMAIL_RE.test(String(v).trim())) errors[f.name] = T.forms.invalidEmail
    else if (!empty && f.type === 'phone' && !PHONE_RE.test(String(v).trim())) errors[f.name] = T.forms.invalidPhone
    else if (!empty && f.min && String(v).trim().length < f.min) errors[f.name] = T.forms.tooShort(f.min)
  })
  return errors
}

function useFormState(type, spec, initial = {}) {
  const T = useT()
  const lang = useLang()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | spam
  const [startedAt, setStartedAt] = useState(() => Date.now())
  const [honeypot, setHoneypot] = useState('')
  const summaryRef = useRef(null)
  const successRef = useRef(null)

  useEffect(() => setStartedAt(Date.now()), [])

  const set = (name) => (value) => {
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(spec, values, T)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setStatus('idle')
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    setStatus('sending')
    try {
      const data = Object.fromEntries(spec.map((f) => [f.name, typeof values[f.name] === 'string' ? values[f.name].trim() : values[f.name]]))
      await submitForm(type, data, { honeypot, startedAt, lang })
      setStatus('success')
      setValues(initial)
      requestAnimationFrame(() => successRef.current?.focus())
    } catch (err) {
      setStatus(err instanceof SpamError ? 'spam' : 'error')
      setStartedAt(Date.now())
    }
  }

  return { values, errors, status, set, onSubmit, honeypot, setHoneypot, summaryRef, successRef, reset: () => setStatus('idle') }
}

function FormShell({ form, children, submitLabel, className = '', compact = false }) {
  const T = useT()
  const errCount = Object.values(form.errors).filter(Boolean).length
  if (form.status === 'success') {
    return (
      <div className="form-success" role="status" tabIndex={-1} ref={form.successRef}>
        <CircleCheck size={28} aria-hidden="true" />
        <p>{form.successText || T.forms.success}</p>
        <button type="button" className="btn btn-ghost" onClick={form.reset}>
          OK
        </button>
      </div>
    )
  }
  return (
    <form className={`form ${className}`} onSubmit={form.onSubmit} noValidate>
      {errCount > 0 && (
        <div className="form-alert" role="alert" tabIndex={-1} ref={form.summaryRef}>
          <CircleAlert size={20} aria-hidden="true" /> {T.forms.errorsTitle}
        </div>
      )}
      {(form.status === 'error' || form.status === 'spam') && (
        <div className="form-alert" role="alert">
          <CircleAlert size={20} aria-hidden="true" /> {form.status === 'spam' ? T.forms.spam : T.forms.error}
        </div>
      )}
      {!compact && <p className="form-legend muted">{T.forms.requiredLegend}</p>}
      {children}
      {/* Pot de miel anti-spam : invisible pour les humains */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={(e) => form.setHoneypot(e.target.value)} />
        </label>
      </div>
      <button type="submit" className="btn btn-primary" disabled={form.status === 'sending'}>
        <Send size={18} aria-hidden="true" /> {form.status === 'sending' ? T.forms.sending : submitLabel || T.forms.submit}
      </button>
    </form>
  )
}

function FieldWrap({ id, label, required, optional, hint, error, children }) {
  const T = useT()
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {optional && <span className="muted"> ({T.forms.optional})</span>}
      </label>
      {hint && (
        <p className="hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  )
}

function describedBy(id, hint, error) {
  return [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(' ') || undefined
}

export function TextField({ form, name, label, type = 'text', required, optional, hint, autoComplete, dir, inputMode }) {
  const id = useId()
  const error = form.errors[name]
  return (
    <FieldWrap id={id} label={label} required={required} optional={optional} hint={hint} error={error}>
      <input
        id={id}
        name={name}
        type={type}
        dir={dir}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={form.values[name] || ''}
        onChange={(e) => form.set(name)(e.target.value)}
        aria-required={required || undefined}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
    </FieldWrap>
  )
}

export function TextArea({ form, name, label, required, optional, hint, rows = 5 }) {
  const id = useId()
  const error = form.errors[name]
  return (
    <FieldWrap id={id} label={label} required={required} optional={optional} hint={hint} error={error}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={form.values[name] || ''}
        onChange={(e) => form.set(name)(e.target.value)}
        aria-required={required || undefined}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
    </FieldWrap>
  )
}

export function SelectField({ form, name, label, options, required, optional }) {
  const T = useT()
  const id = useId()
  const error = form.errors[name]
  return (
    <FieldWrap id={id} label={label} required={required} optional={optional} error={error}>
      <select
        id={id}
        name={name}
        value={form.values[name] || ''}
        onChange={(e) => form.set(name)(e.target.value)}
        aria-required={required || undefined}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy(id, null, error)}
      >
        <option value="">{T.forms.choose}</option>
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </FieldWrap>
  )
}

export function ChoiceGroup({ form, name, label, options, multiple = false, required }) {
  const id = useId()
  const error = form.errors[name]
  const value = form.values[name] || (multiple ? [] : '')
  const toggle = (o) => {
    if (!multiple) return form.set(name)(o)
    form.set(name)(value.includes(o) ? value.filter((x) => x !== o) : [...value, o])
  }
  return (
    <fieldset className={`field choice ${error ? 'has-error' : ''}`} aria-describedby={error ? `${id}-err` : undefined}>
      <legend>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </legend>
      <div className="choice-list">
        {options.map((o, i) => (
          <label key={o} className="choice-item">
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={`${id}-${name}`}
              checked={multiple ? value.includes(o) : value === o}
              onChange={() => toggle(o)}
              id={`${id}-${i}`}
            />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </fieldset>
  )
}

export function Consent({ form, name = 'consent', text }) {
  const T = useT()
  const lp = useLocalPath()
  const id = useId()
  const error = form.errors[name]
  return (
    <div className={`field consent ${error ? 'has-error' : ''}`}>
      <label htmlFor={id} className="choice-item">
        <input
          id={id}
          type="checkbox"
          checked={!!form.values[name]}
          onChange={(e) => form.set(name)(e.target.checked)}
          aria-required="true"
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-err` : undefined}
        />
        <span>
          {text || (
            <>
              {T.forms.consent}{' '}
              <Link to={lp('confidentialite')} target="_blank">
                {T.forms.privacyLink}
              </Link>
              .
            </>
          )}{' '}
          <span aria-hidden="true">*</span>
        </span>
      </label>
      {error && (
        <p className="field-error" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  )
}

function SensitiveNotice() {
  const T = useT()
  return (
    <p className="notice">
      <ShieldCheck size={20} aria-hidden="true" />
      <span>{T.forms.sensitive}</span>
    </p>
  )
}

function useWilayaOptions() {
  const lang = useLang()
  const T = useT()
  return [...WILAYAS.map(([code, latin, arabic]) => ({ value: `${code} ${latin}`, label: `${code} – ${lang === 'ar' ? arabic : latin}` })), { value: 'other', label: T.forms.other }]
}

/* ---------------- Formulaires du site ---------------- */

export function ContactForm({ defaultSubject = '' }) {
  const T = useT()
  const spec = [
    { name: 'name', required: true, min: 2 },
    { name: 'email', required: true, type: 'email' },
    { name: 'phone', type: 'phone' },
    { name: 'subject', required: true },
    { name: 'message', required: true, min: 10 },
    { name: 'consent', required: true, type: 'consent' },
  ]
  const form = useFormState('contact', spec, { subject: defaultSubject })
  return (
    <FormShell form={form}>
      <div className="grid-2">
        <TextField form={form} name="name" label={T.forms.name} required autoComplete="name" />
        <TextField form={form} name="email" label={T.forms.email} type="email" required autoComplete="email" dir="ltr" />
        <TextField form={form} name="phone" label={T.forms.phone} type="tel" optional autoComplete="tel" dir="ltr" inputMode="tel" />
        <SelectField form={form} name="subject" label={T.forms.subject} options={T.forms.subjects} required />
      </div>
      <TextArea form={form} name="message" label={T.forms.message} required />
      <SensitiveNotice />
      <Consent form={form} />
    </FormShell>
  )
}

export function SupportForm() {
  const T = useT()
  const spec = [
    { name: 'name', required: true, min: 2 },
    { name: 'who', required: true },
    { name: 'need', required: true },
    { name: 'preferred', required: true },
    { name: 'phone', type: 'phone' },
    { name: 'email', type: 'email' },
    { name: 'wilaya' },
    { name: 'message' },
    { name: 'consent', required: true, type: 'consent' },
  ]
  const form = useFormState('support', spec)
  // Au moins un moyen de recontact cohérent avec la préférence
  const pref = form.values.preferred
  const needPhone = pref === T.forms.contactOptions[0]
  spec.find((f) => f.name === 'phone').required = needPhone
  spec.find((f) => f.name === 'email').required = !!pref && !needPhone
  return (
    <FormShell form={form}>
      <SensitiveNotice />
      <TextField form={form} name="name" label={T.forms.name} required autoComplete="name" />
      <ChoiceGroup form={form} name="who" label={T.forms.whoAreYou} options={T.forms.whoOptions} required />
      <ChoiceGroup form={form} name="need" label={T.forms.needType} options={T.forms.needOptions} required />
      <ChoiceGroup form={form} name="preferred" label={T.forms.preferredContact} options={T.forms.contactOptions} required />
      <div className="grid-2">
        <TextField form={form} name="phone" label={T.forms.phone} type="tel" required={needPhone} optional={!needPhone} autoComplete="tel" dir="ltr" inputMode="tel" />
        <TextField form={form} name="email" label={T.forms.email} type="email" required={!!pref && !needPhone} optional={!pref || needPhone} autoComplete="email" dir="ltr" />
      </div>
      <SelectField form={form} name="wilaya" label={T.forms.wilaya} options={useWilayaOptions()} optional />
      <TextArea form={form} name="message" label={T.forms.message} optional rows={4} />
      <Consent form={form} />
    </FormShell>
  )
}

export function VolunteerForm() {
  const T = useT()
  const spec = [
    { name: 'firstName', required: true },
    { name: 'lastName', required: true },
    { name: 'email', required: true, type: 'email' },
    { name: 'phone', type: 'phone' },
    { name: 'wilaya', required: true },
    { name: 'skills' },
    { name: 'availability', required: true },
    { name: 'message' },
    { name: 'consent', required: true, type: 'consent' },
  ]
  const form = useFormState('volunteer', spec)
  return (
    <FormShell form={form}>
      <div className="grid-2">
        <TextField form={form} name="firstName" label={T.forms.firstName} required autoComplete="given-name" />
        <TextField form={form} name="lastName" label={T.forms.lastName} required autoComplete="family-name" />
        <TextField form={form} name="email" label={T.forms.email} type="email" required autoComplete="email" dir="ltr" />
        <TextField form={form} name="phone" label={T.forms.phone} type="tel" optional autoComplete="tel" dir="ltr" inputMode="tel" />
      </div>
      <SelectField form={form} name="wilaya" label={T.forms.wilaya} options={useWilayaOptions()} required />
      <TextField form={form} name="skills" label={T.forms.skills} hint={T.forms.skillsHint} optional />
      <ChoiceGroup form={form} name="availability" label={T.forms.availability} options={T.forms.availabilityOptions} multiple required />
      <TextArea form={form} name="message" label={T.forms.message} optional rows={4} />
      <Consent form={form} />
    </FormShell>
  )
}

export function PartnerForm() {
  const T = useT()
  const spec = [
    { name: 'organisation', required: true },
    { name: 'contactName', required: true },
    { name: 'email', required: true, type: 'email' },
    { name: 'phone', required: true, type: 'phone' },
    { name: 'partnershipType', required: true },
    { name: 'proposal', required: true, min: 10 },
    { name: 'message' },
    { name: 'consent', required: true, type: 'consent' },
  ]
  const form = useFormState('partner', spec)
  return (
    <FormShell form={form}>
      <div className="grid-2">
        <TextField form={form} name="organisation" label={T.forms.organisation} required autoComplete="organization" />
        <TextField form={form} name="contactName" label={T.forms.contactName} required autoComplete="name" />
        <TextField form={form} name="email" label={T.forms.email} type="email" required autoComplete="email" dir="ltr" />
        <TextField form={form} name="phone" label={T.forms.phone} type="tel" required autoComplete="tel" dir="ltr" inputMode="tel" />
      </div>
      <SelectField form={form} name="partnershipType" label={T.forms.partnershipType} options={T.forms.partnershipTypes} required />
      <TextArea form={form} name="proposal" label={T.forms.proposal} required rows={4} />
      <TextArea form={form} name="message" label={T.forms.message} optional rows={3} />
      <Consent form={form} />
    </FormShell>
  )
}

export function NewsletterForm({ variant = 'default' }) {
  const T = useT()
  const spec = [
    { name: 'name', required: true },
    { name: 'email', required: true, type: 'email' },
    { name: 'consent', required: true, type: 'consent' },
  ]
  const form = useFormState('newsletter', spec)
  form.successText = T.newsletter.success
  return (
    <FormShell form={form} submitLabel={T.newsletter.submit} className={`newsletter-form ${variant}`} compact>
      <div className="grid-2">
        <TextField form={form} name="name" label={T.forms.name} required autoComplete="name" />
        <TextField form={form} name="email" label={T.forms.email} type="email" required autoComplete="email" dir="ltr" />
      </div>
      <Consent form={form} text={T.newsletter.consent} />
    </FormShell>
  )
}
