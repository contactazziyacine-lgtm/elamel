// Arborescence de navigation (partagée par le header, le menu mobile et le footer)
export function navTree(T) {
  const n = T.nav
  return [
    {
      key: 'about',
      label: n.about,
      to: 'association',
      children: [
        { label: n.aboutItems.presentation, to: 'association#presentation' },
        { label: n.aboutItems.history, to: 'association#histoire' },
        { label: n.aboutItems.mission, to: 'association#mission' },
        { label: n.aboutItems.values, to: 'association#valeurs' },
        { label: n.aboutItems.team, to: 'association#equipe' },
        { label: n.aboutItems.partners, to: 'association#partenaires' },
      ],
    },
    {
      key: 'support',
      label: n.support,
      to: 'accompagnement',
      children: [
        { label: n.supportItems.patients, to: 'accompagnement#patients' },
        { label: n.supportItems.families, to: 'accompagnement#familles' },
        { label: n.supportItems.psy, to: 'accompagnement#soutien-psychologique' },
        { label: n.supportItems.info, to: 'accompagnement#orientation' },
        { label: n.supportItems.services, to: 'accompagnement#services' },
      ],
    },
    {
      key: 'cancer',
      label: n.cancer,
      to: 'cancer-prevention',
      children: [
        { label: n.cancerItems.understand, to: 'cancer-prevention?categorie=understanding' },
        { label: n.cancerItems.prevention, to: 'cancer-prevention?categorie=prevention' },
        { label: n.cancerItems.screening, to: 'cancer-prevention?categorie=screening' },
        { label: n.cancerItems.types, to: 'cancer-prevention#types' },
        { label: n.cancerItems.faq, to: 'cancer-prevention#faq' },
      ],
    },
    {
      key: 'actions',
      label: n.actions,
      to: 'actions',
      children: [
        { label: n.actionsItems.campaigns, to: 'actions?type=campaign' },
        { label: n.actionsItems.events, to: 'actions?type=event' },
        { label: n.actionsItems.activities, to: 'actions?type=activity' },
        { label: n.actionsItems.projects, to: 'actions?type=project' },
        { label: n.actionsItems.gallery, to: 'galerie' },
      ],
    },
    { key: 'news', label: n.news, to: 'actualites' },
    {
      key: 'solidarity',
      label: n.solidarity,
      to: 'solidarite',
      children: [
        { label: n.solidarityItems.donate, to: 'solidarite#don' },
        { label: n.solidarityItems.volunteer, to: 'solidarite#benevole' },
        { label: n.solidarityItems.partner, to: 'solidarite#partenaire' },
      ],
    },
    { key: 'contact', label: n.contact, to: 'contact' },
  ]
}
