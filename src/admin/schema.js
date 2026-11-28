// Schémas des collections gérées dans l'administration
import fr from '../i18n/fr.js'

const opts = (obj) => Object.entries(obj).map(([value, label]) => ({ value, label }))

export const STATUSES = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'published', label: 'Publié' },
  { value: 'scheduled', label: 'Programmé' },
  { value: 'archived', label: 'Archivé' },
]

const TONES = [
  { value: 'violet', label: 'Violet' },
  { value: 'rose', label: 'Rose' },
  { value: 'teal', label: 'Vert d’eau' },
  { value: 'blue', label: 'Bleu' },
  { value: 'amber', label: 'Ambre' },
]

const REVIEW = [
  { value: '', label: 'Non médical' },
  { value: 'pending', label: 'Relecture médicale en attente' },
  { value: 'validated', label: 'Validé par un professionnel de santé' },
]

const seo = [
  { name: 'seo.title', label: 'Titre SEO (meta title)', type: 'i18n-text', group: 'SEO', help: '≈ 60 caractères. Laisser vide pour utiliser le titre.' },
  { name: 'seo.description', label: 'Description SEO (meta description)', type: 'i18n-textarea', group: 'SEO', help: '≈ 155 caractères. Laisser vide pour utiliser le résumé.' },
]

const visual = [
  { name: 'image', label: 'Image de couverture', type: 'image', group: 'Visuel', help: 'Photo officielle uniquement, avec autorisation des personnes visibles.' },
  { name: 'cover.tone', label: 'Couleur du visuel par défaut', type: 'select', options: TONES, group: 'Visuel' },
  { name: 'cover.icon', label: 'Icône du visuel par défaut', type: 'text', group: 'Visuel', help: 'Ex. Ribbon, Megaphone, Activity, Users, BookOpen…' },
]

export const COLLECTIONS = {
  news: {
    label: 'Actualités',
    singular: 'actualité',
    publicPath: 'actualites',
    titleField: 'title',
    perm: 'news',
    fields: [
      { name: 'title', label: 'Titre', type: 'i18n-text', required: true },
      { name: 'slug', label: 'Identifiant d’URL (slug)', type: 'slug', required: true, from: 'title' },
      { name: 'category', label: 'Catégorie', type: 'select', options: opts(fr.news.categories), required: true },
      { name: 'date', label: 'Date', type: 'date', required: true },
      { name: 'author', label: 'Auteur', type: 'text' },
      { name: 'excerpt', label: 'Résumé', type: 'i18n-textarea', required: true },
      { name: 'body', label: 'Contenu', type: 'i18n-rich', required: true },
      { name: 'medicalReview', label: 'Validation médicale', type: 'select', options: REVIEW },
      { name: 'sources', label: 'Sources', type: 'sources' },
      ...visual,
      ...seo,
    ],
    defaults: { category: 'association', author: 'Association El Amel CPMC', cover: { tone: 'violet', icon: 'Newspaper' }, sources: [] },
  },
  actions: {
    label: 'Actions & événements',
    singular: 'action',
    publicPath: 'actions',
    titleField: 'title',
    perm: 'actions',
    fields: [
      { name: 'title', label: 'Titre', type: 'i18n-text', required: true },
      { name: 'slug', label: 'Identifiant d’URL (slug)', type: 'slug', required: true, from: 'title' },
      { name: 'type', label: 'Type', type: 'select', options: opts(fr.actions.typeSingular), required: true },
      { name: 'state', label: 'Statut de l’action', type: 'select', options: [{ value: '', label: '— Non précisé —' }, ...opts(fr.common.statuses)] },
      { name: 'date', label: 'Date (tri)', type: 'date' },
      { name: 'dateLabel', label: 'Date affichée', type: 'i18n-text', help: 'Ex. « 12 octobre 2026 » ou « Depuis 2013 »' },
      { name: 'location', label: 'Lieu', type: 'i18n-text' },
      { name: 'excerpt', label: 'Résumé', type: 'i18n-textarea', required: true },
      { name: 'body', label: 'Description', type: 'i18n-rich', required: true },
      { name: 'participation', label: 'Informations de participation', type: 'i18n-textarea' },
      ...visual,
      ...seo,
    ],
    defaults: { type: 'campaign', state: 'upcoming', cover: { tone: 'violet', icon: 'Megaphone' }, gallery: [] },
  },
  resources: {
    label: 'Ressources médicales',
    singular: 'ressource',
    publicPath: 'cancer-prevention',
    titleField: 'title',
    perm: 'resources',
    fields: [
      { name: 'title', label: 'Titre', type: 'i18n-text', required: true },
      { name: 'slug', label: 'Identifiant d’URL (slug)', type: 'slug', required: true, from: 'title' },
      { name: 'category', label: 'Catégorie', type: 'select', options: opts(fr.resources.categories), required: true },
      { name: 'date', label: 'Date de mise à jour', type: 'date', required: true },
      { name: 'featured', label: 'Mettre en avant (accueil)', type: 'checkbox' },
      { name: 'excerpt', label: 'Résumé', type: 'i18n-textarea', required: true },
      { name: 'body', label: 'Contenu', type: 'i18n-rich', required: true },
      { name: 'medicalReview', label: 'Validation médicale', type: 'select', options: REVIEW, required: true },
      { name: 'sources', label: 'Sources médicales', type: 'sources' },
      ...visual,
      ...seo,
    ],
    defaults: { category: 'prevention', medicalReview: 'pending', cover: { tone: 'teal', icon: 'BookOpen' }, sources: [] },
    warning: 'Les contenus médicaux doivent être validés par un professionnel de santé avant publication. Citez vos sources (OMS, CIRC, autorités sanitaires).',
  },
  faq: {
    label: 'FAQ',
    singular: 'question',
    titleField: 'q',
    perm: 'faq',
    fields: [
      { name: 'q', label: 'Question', type: 'i18n-text', required: true },
      { name: 'a', label: 'Réponse', type: 'i18n-textarea', required: true },
      { name: 'category', label: 'Rubrique', type: 'select', options: [
        { value: 'association', label: 'Association' },
        { value: 'support', label: 'Accompagnement' },
        { value: 'cancer', label: 'Cancer & prévention' },
        { value: 'solidarity', label: 'Solidarité' },
      ], required: true },
      { name: 'order', label: 'Ordre', type: 'number' },
    ],
    defaults: { category: 'cancer', order: 10 },
  },
  testimonials: {
    label: 'Témoignages',
    singular: 'témoignage',
    titleField: 'author',
    perm: 'testimonials',
    fields: [
      { name: 'author', label: 'Prénom ou « Anonyme »', type: 'i18n-text', required: true },
      { name: 'text', label: 'Témoignage', type: 'i18n-textarea', required: true },
      { name: 'photo', label: 'Photo (facultative)', type: 'image' },
      { name: 'consent', label: 'Consentement écrit de la personne obtenu', type: 'checkbox', help: 'Obligatoire : sans consentement, le témoignage n’est jamais affiché.' },
      { name: 'consentDate', label: 'Date du consentement', type: 'date' },
    ],
    defaults: { consent: false },
    warning: 'Ne publiez jamais d’informations médicales personnelles sans autorisation explicite et écrite.',
  },
  partners: {
    label: 'Partenaires',
    singular: 'partenaire',
    titleField: 'name',
    perm: 'partners',
    fields: [
      { name: 'name', label: 'Nom', type: 'text', required: true },
      { name: 'kind', label: 'Type de partenariat', type: 'i18n-text' },
      { name: 'logo', label: 'Logo', type: 'image', help: 'Avec l’accord du partenaire.' },
      { name: 'url', label: 'Site web', type: 'url' },
      { name: 'order', label: 'Ordre', type: 'number' },
    ],
    defaults: { order: 10 },
  },
  team: {
    label: 'Équipe',
    singular: 'membre',
    titleField: 'name',
    perm: 'team',
    fields: [
      { name: 'name', label: 'Nom', type: 'text', required: true },
      { name: 'role', label: 'Fonction', type: 'i18n-text', required: true },
      { name: 'photo', label: 'Photo', type: 'image' },
      { name: 'order', label: 'Ordre', type: 'number' },
    ],
    defaults: { order: 10 },
  },
  gallery: {
    label: 'Galerie',
    singular: 'média',
    titleField: 'caption',
    perm: 'gallery',
    fields: [
      { name: 'type', label: 'Type', type: 'select', options: [{ value: 'photo', label: 'Photo' }, { value: 'video', label: 'Vidéo (YouTube ou fichier)' }], required: true },
      { name: 'src', label: 'Photo / URL de la vidéo', type: 'image', required: true },
      { name: 'thumb', label: 'Miniature (facultative)', type: 'image' },
      { name: 'caption', label: 'Légende', type: 'i18n-text' },
      { name: 'alt', label: 'Texte alternatif (accessibilité)', type: 'i18n-text' },
      { name: 'album', label: 'Album', type: 'i18n-text', help: 'Ex. « Sensibilisation », « Événements ». Écrire « institution » (FR) pour la galerie de la page Association.' },
      { name: 'order', label: 'Ordre d’affichage', type: 'number' },
      { name: 'action', label: 'Action liée (slug)', type: 'text' },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'consent', label: 'Droits et autorisations vérifiés', type: 'checkbox', help: 'Obligatoire pour l’affichage public.' },
    ],
    defaults: { type: 'photo', consent: false },
  },
  milestones: {
    label: 'Historique',
    singular: 'étape',
    titleField: 'title',
    perm: 'milestones',
    fields: [
      { name: 'year', label: 'Année', type: 'text' },
      { name: 'title', label: 'Titre', type: 'i18n-text', required: true },
      { name: 'text', label: 'Description', type: 'i18n-textarea' },
      { name: 'order', label: 'Ordre', type: 'number' },
    ],
    defaults: { order: 10 },
  },
}

export const SUBMISSION_LABELS = {
  contact: 'Contact',
  support: 'Demandes d’accompagnement',
  volunteer: 'Bénévoles',
  partner: 'Partenariats',
  newsletter: 'Newsletter',
}

export const FIELD_LABELS = {
  name: 'Nom', firstName: 'Prénom', lastName: 'Nom', email: 'E-mail', phone: 'Téléphone', subject: 'Sujet', message: 'Message',
  who: 'Profil', need: 'Demande', preferred: 'Recontact', wilaya: 'Wilaya', skills: 'Compétences', availability: 'Disponibilités',
  organisation: 'Organisation', contactName: 'Contact', partnershipType: 'Type', proposal: 'Proposition', consent: 'Consentement',
}
