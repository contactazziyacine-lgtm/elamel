import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Plus, Pencil, Trash2, Eye, Save, Send, Archive, Copy, ArrowLeft, Search, TriangleAlert, Upload, X } from 'lucide-react'
import { COLLECTIONS, STATUSES } from './schema.js'
import { can } from './auth.js'
import { useStore, upsertItem, removeItem, uid, isLive } from '../lib/store.js'
import { LANGS, LANG_META, BASE } from '../config.js'

/* ---------- utilitaires ---------- */
export const getPath = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj)
export function setPath(obj, path, value) {
  const keys = path.split('.')
  const out = { ...obj }
  let cur = out
  keys.slice(0, -1).forEach((k) => {
    cur[k] = { ...(cur[k] || {}) }
    cur = cur[k]
  })
  cur[keys[keys.length - 1]] = value
  return out
}
export const slugify = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

const titleOf = (col, item) => {
  const v = getPath(item, col.titleField)
  return typeof v === 'string' ? v : v?.fr || v?.en || v?.ar || '(sans titre)'
}

function completeness(col, item) {
  const i18n = col.fields.filter((f) => f.type.startsWith('i18n') && f.required)
  return Object.fromEntries(LANGS.map((l) => [l, i18n.every((f) => String(getPath(item, f.name)?.[l] || '').trim())]))
}

export function StatusPill({ item }) {
  const s = STATUSES.find((x) => x.value === item.status) || STATUSES[0]
  const live = isLive(item)
  const label = item.status === 'scheduled' ? (live ? 'Programmé (en ligne)' : `Programmé · ${String(item.publishAt || '').replace('T', ' ').slice(0, 16)}`) : s.label
  return <span className={`a-pill a-pill-${item.status || 'draft'}`}>{label}</span>
}

/* ---------- Liste ---------- */
export function CollectionList({ session }) {
  const { collection } = useParams()
  const col = COLLECTIONS[collection]
  const items = useStore((s) => s.content[collection]) || []
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')
  const [confirm, setConfirm] = useState(null)
  const navigate = useNavigate()

  const list = useMemo(
    () =>
      items.filter((i) => (status === 'all' || (i.status || 'draft') === status) && (!q || JSON.stringify(i).toLowerCase().includes(q.toLowerCase()))),
    [items, q, status]
  )

  if (!col) return <p>Collection inconnue.</p>
  if (!can(session.role, `content:${col.perm}`)) return <Forbidden />

  const duplicate = (item) => {
    const copy = { ...structuredClone(item), id: uid(collection), status: 'draft', slug: item.slug ? `${item.slug}-copie` : undefined }
    upsertItem(collection, copy, session.name)
    navigate(`/admin/contenus/${collection}/${copy.id}`)
  }

  return (
    <div>
      <div className="a-head">
        <div>
          <h1>{col.label}</h1>
          <p className="a-muted">{items.length} élément(s)</p>
        </div>
        <Link to={`/admin/contenus/${collection}/nouveau`} className="a-btn a-btn-primary">
          <Plus size={18} aria-hidden="true" /> Ajouter {col.singular === 'actualité' || col.singular === 'action' || col.singular === 'ressource' || col.singular === 'question' || col.singular === 'étape' ? 'une' : 'un'} {col.singular}
        </Link>
      </div>
      {col.warning && (
        <p className="a-warning">
          <TriangleAlert size={18} aria-hidden="true" /> {col.warning}
        </p>
      )}
      <div className="a-toolbar">
        <label className="a-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Rechercher</span>
          <input type="search" placeholder="Rechercher…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <label>
          <span className="sr-only">Statut</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Tous les statuts</option>
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {list.length === 0 ? (
        <div className="a-empty">Aucun élément. Cliquez sur « Ajouter » pour créer le premier.</div>
      ) : (
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr>
                <th scope="col">Titre</th>
                <th scope="col">Statut</th>
                <th scope="col">Langues</th>
                <th scope="col">Date</th>
                <th scope="col">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => {
                const comp = completeness(col, item)
                return (
                  <tr key={item.id}>
                    <td>
                      <Link to={`/admin/contenus/${collection}/${item.id}`} className="a-title-link">
                        {titleOf(col, item)}
                      </Link>
                      {item.medicalReview === 'pending' && <span className="a-tag">Relecture médicale</span>}
                      {(collection === 'testimonials' || collection === 'gallery') && !item.consent && <span className="a-tag a-tag-warn">Sans consentement</span>}
                    </td>
                    <td>
                      <StatusPill item={item} />
                    </td>
                    <td>
                      <span className="a-langs">
                        {LANGS.map((l) => (
                          <span key={l} className={comp[l] ? 'ok' : 'ko'} title={comp[l] ? 'Traduction complète' : 'Traduction incomplète'}>
                            {LANG_META[l].short}
                          </span>
                        ))}
                      </span>
                    </td>
                    <td className="a-nowrap">{item.date || '—'}</td>
                    <td className="a-actions">
                      <Link to={`/admin/contenus/${collection}/${item.id}`} className="a-icon" aria-label="Modifier" title="Modifier">
                        <Pencil size={16} aria-hidden="true" />
                      </Link>
                      {col.publicPath && item.slug && (
                        <a href={`${BASE}fr/${col.publicPath}/${item.slug}`} target="_blank" rel="noopener noreferrer" className="a-icon" aria-label="Voir sur le site" title="Voir sur le site">
                          <Eye size={16} aria-hidden="true" />
                        </a>
                      )}
                      <button type="button" className="a-icon" onClick={() => duplicate(item)} aria-label="Dupliquer" title="Dupliquer">
                        <Copy size={16} aria-hidden="true" />
                      </button>
                      {confirm === item.id ? (
                        <button
                          type="button"
                          className="a-btn a-btn-danger a-btn-sm"
                          onClick={() => {
                            removeItem(collection, item.id, session.name)
                            setConfirm(null)
                          }}
                        >
                          Confirmer la suppression
                        </button>
                      ) : (
                        <button type="button" className="a-icon a-icon-danger" onClick={() => setConfirm(item.id)} aria-label="Supprimer" title="Supprimer">
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export function Forbidden() {
  return (
    <div className="a-empty">
      <TriangleAlert size={22} aria-hidden="true" /> Votre rôle ne permet pas d’accéder à cette section.
    </div>
  )
}

/* ---------- Champs ---------- */
async function fileToDataUrl(file) {
  const raw = await new Promise((res, rej) => {
    const r = new FileReader()
    r.onload = () => res(r.result)
    r.onerror = rej
    r.readAsDataURL(file)
  })
  if (!file.type.startsWith('image/') || file.type === 'image/svg+xml') return raw
  // Redimensionnement (max 1600 px) et compression JPEG pour limiter le poids
  const img = await new Promise((res, rej) => {
    const i = new Image()
    i.onload = () => res(i)
    i.onerror = rej
    i.src = raw
  })
  const scale = Math.min(1, 1600 / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(img.width * scale)
  canvas.height = Math.round(img.height * scale)
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.82)
}

function ImageField({ id, value, onChange }) {
  const [err, setErr] = useState('')
  const preview = value && !/youtu/.test(value) ? (value.startsWith('data:') || /^https?:/.test(value) ? value : BASE + value.replace(/^\//, '')) : ''
  return (
    <div className="a-image">
      {preview && <img src={preview} alt="" />}
      <div className="a-image-ctrl">
        <input id={id} type="text" value={value?.startsWith('data:') ? '(image importée)' : value || ''} onChange={(e) => onChange(e.target.value)} placeholder="URL ou chemin (ex. img/photo.jpg)" readOnly={value?.startsWith('data:')} />
        <label className="a-btn a-btn-ghost a-btn-sm">
          <Upload size={16} aria-hidden="true" /> Importer
          <input
            type="file"
            accept="image/*,video/mp4"
            className="sr-only"
            onChange={async (e) => {
              const f = e.target.files?.[0]
              if (!f) return
              if (f.size > 8 * 1024 * 1024) return setErr('Fichier trop lourd (max. 8 Mo).')
              setErr('')
              onChange(await fileToDataUrl(f))
            }}
          />
        </label>
        {value && (
          <button type="button" className="a-btn a-btn-ghost a-btn-sm" onClick={() => onChange('')}>
            <X size={16} aria-hidden="true" /> Retirer
          </button>
        )}
      </div>
      {err && <p className="a-error">{err}</p>}
    </div>
  )
}

function SourcesField({ value = [], onChange }) {
  const update = (i, k, v) => onChange(value.map((s, j) => (j === i ? { ...s, [k]: v } : s)))
  return (
    <div className="a-sources">
      {value.map((s, i) => (
        <div key={i} className="a-source-row">
          <input aria-label="Libellé de la source" placeholder="Libellé (ex. OMS – Cancer du sein)" value={s.label} onChange={(e) => update(i, 'label', e.target.value)} />
          <input aria-label="URL de la source" placeholder="https://…" value={s.url} dir="ltr" onChange={(e) => update(i, 'url', e.target.value)} />
          <button type="button" className="a-icon a-icon-danger" aria-label="Retirer la source" onClick={() => onChange(value.filter((_, j) => j !== i))}>
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
      <button type="button" className="a-btn a-btn-ghost a-btn-sm" onClick={() => onChange([...value, { label: '', url: '' }])}>
        <Plus size={16} aria-hidden="true" /> Ajouter une source
      </button>
    </div>
  )
}

export function Field({ field, item, setItem, lang, error }) {
  const id = `f-${field.name}`
  const value = getPath(item, field.name)
  const set = (v) => setItem((it) => setPath(it, field.name, v))
  const isI18n = field.type.startsWith('i18n')
  const v = isI18n ? value?.[lang] || '' : value
  const setI18n = (val) => set({ ...(value || {}), [lang]: val })
  const dir = isI18n ? LANG_META[lang].dir : undefined

  let control
  switch (field.type) {
    case 'i18n-text':
      control = <input id={id} type="text" dir={dir} lang={lang} value={v} onChange={(e) => setI18n(e.target.value)} />
      break
    case 'i18n-textarea':
      control = <textarea id={id} rows={3} dir={dir} lang={lang} value={v} onChange={(e) => setI18n(e.target.value)} />
      break
    case 'i18n-rich':
      control = (
        <>
          <textarea id={id} rows={14} dir={dir} lang={lang} value={v} onChange={(e) => setI18n(e.target.value)} className="a-rich" />
          <p className="a-help">Mise en forme : ligne vide = nouveau paragraphe · « ## Titre » = intertitre · « - élément » = liste à puces.</p>
        </>
      )
      break
    case 'select':
      control = (
        <select id={id} value={value ?? ''} onChange={(e) => set(e.target.value)}>
          {!field.required && !field.options.some((o) => o.value === '') && <option value="">—</option>}
          {field.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )
      break
    case 'checkbox':
      control = (
        <label className="a-check">
          <input id={id} type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} /> Oui
        </label>
      )
      break
    case 'number':
      control = <input id={id} type="number" value={value ?? ''} onChange={(e) => set(e.target.value === '' ? '' : Number(e.target.value))} />
      break
    case 'date':
      control = <input id={id} type="date" value={value || ''} onChange={(e) => set(e.target.value)} />
      break
    case 'url':
      control = <input id={id} type="url" dir="ltr" value={value || ''} onChange={(e) => set(e.target.value)} placeholder="https://…" />
      break
    case 'slug':
      control = (
        <div className="a-inline">
          <input id={id} type="text" dir="ltr" value={value || ''} onChange={(e) => set(slugify(e.target.value))} />
          <button type="button" className="a-btn a-btn-ghost a-btn-sm" onClick={() => set(slugify(getPath(item, field.from)?.fr || getPath(item, field.from)?.en))}>
            Générer
          </button>
        </div>
      )
      break
    case 'image':
      control = <ImageField id={id} value={value || ''} onChange={set} />
      break
    case 'sources':
      control = <SourcesField value={value || []} onChange={set} />
      break
    default:
      control = <input id={id} type="text" value={value || ''} onChange={(e) => set(e.target.value)} />
  }

  return (
    <div className={`a-field ${error ? 'a-has-error' : ''}`}>
      <label htmlFor={id} className="a-label">
        {field.label}
        {field.required && <span aria-hidden="true"> *</span>}
        {isI18n && <span className="a-lang-tag">{LANG_META[lang].short}</span>}
      </label>
      {control}
      {field.help && <p className="a-help">{field.help}</p>}
      {error && <p className="a-error">{error}</p>}
    </div>
  )
}

/* ---------- Éditeur ---------- */
export function ItemEditor({ session }) {
  const { collection, id } = useParams()
  const navigate = useNavigate()
  const col = COLLECTIONS[collection]
  const items = useStore((s) => s.content[collection]) || []
  const existing = items.find((i) => i.id === id)
  const isNew = id === 'nouveau'
  const [item, setItem] = useState(() =>
    existing ? structuredClone(existing) : { id: uid(collection), status: 'draft', publishAt: null, date: new Date().toISOString().slice(0, 10), ...structuredClone(col?.defaults || {}) }
  )
  const [lang, setLang] = useState('fr')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(null)

  if (!col) return <p>Collection inconnue.</p>
  if (!can(session.role, `content:${col.perm}`)) return <Forbidden />
  if (!isNew && !existing) return <div className="a-empty">Élément introuvable.</div>

  const canPublish = can(session.role, 'publish')
  const comp = completeness(col, item)
  const groups = col.fields.reduce((acc, f) => {
    const g = f.group || 'Contenu'
    ;(acc[g] = acc[g] || []).push(f)
    return acc
  }, {})

  const validate = (status) => {
    const errs = {}
    col.fields.forEach((f) => {
      if (!f.required) return
      const v = getPath(item, f.name)
      if (f.type.startsWith('i18n') ? !String(v?.fr || '').trim() : v == null || v === '') errs[f.name] = f.type.startsWith('i18n') ? 'Obligatoire (au minimum en français).' : 'Obligatoire.'
    })
    if (col.fields.some((f) => f.type === 'slug') && item.slug && items.some((i) => i.id !== item.id && i.slug === item.slug)) errs.slug = 'Ce slug est déjà utilisé.'
    if (status === 'scheduled' && !item.publishAt) errs.publishAt = 'Indiquez la date de publication.'
    if ((collection === 'testimonials' || collection === 'gallery') && status === 'published' && !item.consent)
      errs.consent = 'Impossible de publier sans consentement / autorisation.'
    return errs
  }

  const save = (status) => {
    const next = { ...item, status }
    if (status !== 'scheduled') next.publishAt = status === 'published' ? null : next.publishAt
    const errs = validate(status)
    setErrors(errs)
    if (Object.keys(errs).length) {
      setMessage({ type: 'error', text: 'Certains champs doivent être corrigés.' })
      return
    }
    next.updatedAt = new Date().toISOString()
    next.updatedBy = session.name
    upsertItem(collection, next, session.name)
    setItem(next)
    const warn = status === 'published' && next.medicalReview === 'pending' ? ' Attention : contenu médical publié sans validation.' : ''
    const missing = LANGS.filter((l) => !comp[l]).map((l) => LANG_META[l].label)
    setMessage({
      type: warn ? 'warn' : 'ok',
      text: `Enregistré (${STATUSES.find((s) => s.value === status).label}).${warn}${missing.length ? ` Traductions incomplètes : ${missing.join(', ')}.` : ''}`,
    })
    if (isNew) navigate(`/admin/contenus/${collection}/${next.id}`, { replace: true })
  }

  return (
    <div>
      <Link to={`/admin/contenus/${collection}`} className="a-back">
        <ArrowLeft size={16} aria-hidden="true" /> {col.label}
      </Link>
      <div className="a-head">
        <h1>{isNew ? `Nouveau : ${col.singular}` : titleOf(col, item)}</h1>
        <StatusPill item={item} />
      </div>
      {col.warning && (
        <p className="a-warning">
          <TriangleAlert size={18} aria-hidden="true" /> {col.warning}
        </p>
      )}
      {message && (
        <p className={`a-msg a-msg-${message.type}`} role="status">
          {message.text}
        </p>
      )}
      <div className="a-editor">
        <div className="a-editor-main">
          <div className="a-langtabs" role="tablist" aria-label="Langue de saisie">
            {LANGS.map((l) => (
              <button key={l} type="button" role="tab" aria-selected={lang === l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)}>
                {LANG_META[l].label} <span className={comp[l] ? 'dot ok' : 'dot ko'} aria-label={comp[l] ? 'complet' : 'incomplet'} />
              </button>
            ))}
          </div>
          {Object.entries(groups).map(([g, fields]) => (
            <fieldset key={g} className="a-group">
              <legend>{g}</legend>
              {fields.map((f) => (
                <Field key={f.name} field={f} item={item} setItem={setItem} lang={lang} error={errors[f.name]} />
              ))}
            </fieldset>
          ))}
        </div>
        <aside className="a-editor-side">
          <div className="a-card">
            <h2 className="a-h3">Publication</h2>
            <div className="a-field">
              <label htmlFor="publishAt" className="a-label">
                Publication programmée
              </label>
              <input
                id="publishAt"
                type="datetime-local"
                value={item.publishAt || ''}
                onChange={(e) => setItem((it) => ({ ...it, publishAt: e.target.value || null }))}
              />
              {errors.publishAt && <p className="a-error">{errors.publishAt}</p>}
              {errors.consent && <p className="a-error">{errors.consent}</p>}
            </div>
            <div className="a-stack">
              <button type="button" className="a-btn a-btn-ghost" onClick={() => save('draft')}>
                <Save size={16} aria-hidden="true" /> Enregistrer en brouillon
              </button>
              {canPublish ? (
                <>
                  <button type="button" className="a-btn a-btn-primary" onClick={() => save('published')}>
                    <Send size={16} aria-hidden="true" /> Publier
                  </button>
                  <button type="button" className="a-btn a-btn-ghost" onClick={() => save('scheduled')}>
                    Programmer
                  </button>
                  <button type="button" className="a-btn a-btn-ghost" onClick={() => save('archived')}>
                    <Archive size={16} aria-hidden="true" /> Archiver
                  </button>
                </>
              ) : (
                <p className="a-help">Votre rôle permet d’enregistrer des brouillons. Un administrateur ou le responsable communication publiera le contenu.</p>
              )}
            </div>
            {item.updatedAt && (
              <p className="a-help">
                Modifié le {item.updatedAt.slice(0, 16).replace('T', ' ')} par {item.updatedBy}
              </p>
            )}
            {col.publicPath && item.slug && isLive(item) && (
              <a href={`${BASE}${lang}/${col.publicPath}/${item.slug}`} target="_blank" rel="noopener noreferrer" className="a-btn a-btn-ghost">
                <Eye size={16} aria-hidden="true" /> Voir sur le site
              </a>
            )}
          </div>
          <div className="a-card">
            <h2 className="a-h3">Traductions</h2>
            <ul className="a-checklist">
              {LANGS.map((l) => (
                <li key={l} className={comp[l] ? 'ok' : 'ko'}>
                  {LANG_META[l].label} : {comp[l] ? 'complète' : 'à compléter'}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
