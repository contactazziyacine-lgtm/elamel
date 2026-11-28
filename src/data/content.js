// Contenus initiaux du site (gérables ensuite depuis /admin).
// Règle éditoriale : uniquement des informations vérifiées (source : annuaire des membres UICC,
// mise à jour 2026) ou des contenus de sensibilisation généraux. Les éléments non confirmés
// (équipe, coordonnées bancaires, témoignages, photos) sont laissés vides volontairement.
import { resources, externalLinks } from './resources.js'

const t = (fr, ar, en) => ({ fr, ar, en })
const pub = { status: 'published', publishAt: null }

export const settings = {
  phone: '0557 72 32 83',
  email: 'association.elamel@yahoo.fr',
  address: t(
    'Centre Pierre et Marie Curie (CPMC), Place du 1er Mai, 16000 Alger',
    'مركز بيار وماري كوري، ساحة أول ماي، 16000 الجزائر العاصمة',
    'Pierre and Marie Curie Centre (CPMC), Place du 1er Mai, 16000 Algiers'
  ),
  hours: t('', '', ''),
  mapQuery: 'Centre Pierre et Marie Curie, Place du 1er Mai, Alger',
  facebook: 'https://www.facebook.com/p/Association-El-Amel-CPMC-100076056212618/',
  instagram: '',
  youtube: 'https://www.youtube.com/@elamelcpmc',
  heroImage: '',
  // Bannière d'accueil : photos en fondu (portrait 4:5) + logo en badge
  heroSlides: ['img/hero/accolade.jpg', 'img/hero/portrait-foulard.jpg', 'img/hero/portrait-jardin.jpg', 'img/hero/sourire-plage.jpg'],
  // Spot de sensibilisation affiché en bas de la page d'accueil
  spotVideo: 'video/spot-el-amel.mp4',
  spotPoster: 'img/spot-miniature.jpg',
  donation: {
    enabled: false,
    accountHolder: '',
    bank: '',
    rib: '',
    ccp: '',
    note: t('', '', ''),
  },
}

export const news = [
  {
    ...pub,
    id: 'n1',
    slug: 'nouveau-site-association-el-amel',
    category: 'association',
    date: '2026-11-28',
    author: 'Association El Amel CPMC',
    cover: { tone: 'violet', icon: 'Globe' },
    image: 'img/spot-miniature.jpg',
    title: t(
      "L'Association El Amel CPMC lance son site web",
      'جمعية الأمل تطلق موقعها الإلكتروني',
      'El Amel CPMC Association launches its website'
    ),
    excerpt: t(
      'Un nouvel espace en français, en arabe et en anglais pour informer, orienter et mobiliser autour de la lutte contre le cancer.',
      'فضاء جديد باللغات العربية والفرنسية والإنجليزية للإعلام والتوجيه والتعبئة في مجال مكافحة السرطان.',
      'A new space in French, Arabic and English to inform, guide and mobilise in the fight against cancer.'
    ),
    body: t(
      "L'Association El Amel d'aide aux personnes atteintes de cancer se dote d'un site web trilingue.\n\nVous y trouverez la présentation de l'association et de ses actions, un centre d'information sur la prévention et le dépistage, les actualités de l'association, ainsi que les moyens de nous contacter, de devenir bénévole ou partenaire.\n\nLe site sera enrichi au fil des semaines avec les campagnes, les événements et les photos de nos activités.",
      'تُطلق جمعية الأمل لمساعدة الأشخاص المصابين بالسرطان موقعًا إلكترونيًا بثلاث لغات.\n\nستجد فيه تعريفًا بالجمعية ونشاطاتها، ومركز معلومات حول الوقاية والكشف المبكر، وأخبار الجمعية، إضافة إلى وسائل التواصل معنا والانضمام كمتطوع أو شريك.\n\nسيتم إثراء الموقع تدريجيًا بالحملات والفعاليات وصور نشاطاتنا.',
      'The El Amel Association for people living with cancer now has a trilingual website.\n\nYou will find information about the association and its work, an information centre on prevention and screening, our latest news, and ways to contact us, volunteer or become a partner.\n\nThe website will be expanded over the coming weeks with campaigns, events and photos of our activities.'
    ),
    sources: [],
  },
  {
    ...pub,
    id: 'n2',
    slug: 'octobre-rose-depistage-cancer-du-sein',
    category: 'awareness',
    date: '2026-10-01',
    author: 'Association El Amel CPMC',
    cover: { tone: 'rose', icon: 'Ribbon' },
    image: 'img/videos/QI5zw8B7xwk.jpg',
    medicalReview: 'pending',
    title: t(
      'Octobre rose : le dépistage précoce du cancer du sein, un geste qui sauve',
      'أكتوبر الوردي: الكشف المبكر عن سرطان الثدي خطوة تنقذ الأرواح',
      'Pink October: early breast cancer detection saves lives'
    ),
    excerpt: t(
      'Chaque mois d’octobre, le monde se mobilise contre le cancer du sein. Rappel des signes à connaître et de l’importance du dépistage.',
      'في كل شهر أكتوبر، يتجنّد العالم ضد سرطان الثدي. تذكير بالعلامات التي يجب معرفتها وبأهمية الكشف المبكر.',
      'Every October, the world mobilises against breast cancer. A reminder of the signs to know and the importance of screening.'
    ),
    body: t(
      "Octobre rose est le mois international de sensibilisation au cancer du sein, le cancer le plus fréquent chez la femme.\n\n## Les bons réflexes\n- Connaître son corps et consulter devant toute modification du sein.\n- Parler du dépistage avec son médecin, en particulier à partir de l'âge recommandé.\n- Ne pas attendre : détecté tôt, le cancer du sein se soigne beaucoup mieux.\n\nDepuis 2013, l'Association El Amel mène un programme mobile de dépistage du cancer du sein pour rapprocher le dépistage de la population.",
      'أكتوبر الوردي هو الشهر الدولي للتوعية بسرطان الثدي، السرطان الأكثر انتشارًا لدى النساء.\n\n## الخطوات الصحيحة\n- معرفة جسمك واستشارة الطبيب عند أي تغيّر في الثدي.\n- الحديث مع طبيبك عن الكشف المبكر، خاصة ابتداءً من السن الموصى به.\n- عدم الانتظار: سرطان الثدي المكتشف مبكرًا يُعالج بنجاعة أكبر.\n\nمنذ 2013، تقود جمعية الأمل برنامجًا متنقلًا للكشف عن سرطان الثدي لتقريب الكشف من المواطنين.',
      'Pink October is the international breast cancer awareness month. Breast cancer is the most common cancer among women.\n\n## Good habits\n- Know your body and see a doctor about any change in the breast.\n- Discuss screening with your doctor, especially from the recommended age.\n- Don’t wait: detected early, breast cancer is far more treatable.\n\nSince 2013, the El Amel Association has run a mobile breast cancer screening programme to bring screening closer to people.'
    ),
    sources: [{ label: 'OMS – Cancer du sein', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer' }],
  },
  {
    ...pub,
    id: 'n3',
    slug: 'novembre-sante-masculine-cancer-prostate',
    category: 'awareness',
    date: '2026-11-03',
    author: 'Association El Amel CPMC',
    cover: { tone: 'blue', icon: 'User' },
    image: 'img/news/sican-2023.jpg',
    medicalReview: 'pending',
    title: t(
      'Novembre : parlons santé masculine et cancer de la prostate',
      'نوفمبر: لنتحدث عن صحة الرجل وسرطان البروستات',
      'November: let’s talk about men’s health and prostate cancer'
    ),
    excerpt: t(
      "Le cancer de la prostate est fréquent après 50 ans. Un échange avec son médecin permet de faire le point.",
      'سرطان البروستات شائع بعد سن الخمسين. والحديث مع الطبيب يسمح بتقييم الوضع.',
      'Prostate cancer is common after 50. A conversation with your doctor helps take stock.'
    ),
    body: t(
      "Le mois de novembre est l'occasion, dans de nombreux pays, de sensibiliser à la santé masculine.\n\nLe cancer de la prostate ne donne souvent aucun symptôme à ses débuts. Après 50 ans — ou plus tôt en cas d'antécédents familiaux — il est utile d'en parler avec son médecin, qui expliquera les bénéfices et les limites du dépistage.\n\nL'association a récemment lancé une opération de dépistage du cancer de la prostate.",
      'يُعدّ شهر نوفمبر في العديد من البلدان مناسبة للتوعية بصحة الرجل.\n\nغالبًا لا يسبب سرطان البروستات أي أعراض في بدايته. وبعد سن الخمسين — أو قبلها في حال وجود سوابق عائلية — من المفيد الحديث عنه مع الطبيب الذي سيشرح فوائد الكشف وحدوده.\n\nوقد أطلقت الجمعية مؤخرًا عملية للكشف عن سرطان البروستات.',
      'In many countries, November is an opportunity to raise awareness of men’s health.\n\nProstate cancer often causes no symptoms at first. After 50 — or earlier with a family history — it is worth talking to your doctor, who will explain the benefits and limits of screening.\n\nThe association recently launched a prostate cancer screening operation.'
    ),
    sources: [],
  },
  {
    ...pub,
    id: 'n4',
    slug: 'mars-bleu-cancer-colorectal',
    category: 'awareness',
    date: '2026-03-02',
    author: 'Association El Amel CPMC',
    cover: { tone: 'teal', icon: 'Activity' },
    image: '',
    medicalReview: 'pending',
    title: t(
      'Mars bleu : le cancer colorectal se dépiste',
      'مارس الأزرق: سرطان القولون والمستقيم يمكن الكشف عنه',
      'Blue March: colorectal cancer can be screened for'
    ),
    excerpt: t(
      'Mars est consacré à la sensibilisation au cancer colorectal. Un test simple peut permettre de le détecter tôt.',
      'يُخصّص شهر مارس للتوعية بسرطان القولون والمستقيم. فحص بسيط قد يسمح باكتشافه مبكرًا.',
      'March is dedicated to colorectal cancer awareness. A simple test can help detect it early.'
    ),
    body: t(
      "Le cancer colorectal est l'un des cancers les plus fréquents. Il évolue souvent lentement, ce qui laisse le temps de le détecter tôt.\n\nSang dans les selles, changement durable du transit, douleurs abdominales persistantes : ces signes doivent amener à consulter.\n\nL'association a participé au programme pilote de dépistage du cancer colorectal.",
      'سرطان القولون والمستقيم من أكثر السرطانات انتشارًا. وغالبًا ما يتطور ببطء، مما يتيح الوقت لاكتشافه مبكرًا.\n\nالدم في البراز، أو تغيّر مستمر في الإخراج، أو آلام بطنية مستمرة: علامات تستدعي استشارة الطبيب.\n\nوقد شاركت الجمعية في البرنامج التجريبي للكشف عن سرطان القولون والمستقيم.',
      'Colorectal cancer is one of the most common cancers. It often progresses slowly, leaving time to detect it early.\n\nBlood in the stool, a lasting change in bowel habits, persistent abdominal pain: these signs should prompt a visit to the doctor.\n\nThe association took part in the colorectal cancer screening pilot programme.'
    ),
    sources: [{ label: 'OMS – Cancer colorectal', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/colorectal-cancer' }],
  },
  {
    ...pub,
    id: 'n5',
    slug: 'journee-mondiale-contre-le-cancer',
    category: 'information',
    date: '2026-02-04',
    author: 'Association El Amel CPMC',
    cover: { tone: 'amber', icon: 'Globe' },
    image: 'img/news/sican-2024.jpg',
    title: t(
      '4 février : Journée mondiale contre le cancer',
      '4 فيفري: اليوم العالمي لمكافحة السرطان',
      '4 February: World Cancer Day'
    ),
    excerpt: t(
      "Chaque 4 février, l'UICC, dont l'association est membre, appelle à une mobilisation mondiale contre le cancer.",
      'في الرابع من فيفري من كل عام، يدعو الاتحاد الدولي لمكافحة السرطان، الذي تنتمي إليه الجمعية، إلى تعبئة عالمية ضد السرطان.',
      'Every 4 February, the UICC, of which the association is a member, calls for global mobilisation against cancer.'
    ),
    body: t(
      "La Journée mondiale contre le cancer est coordonnée par l'Union internationale contre le cancer (UICC), dont l'Association El Amel est membre.\n\nCette journée rappelle que chacun peut agir : en adoptant des habitudes de vie favorables à la santé, en se faisant dépister, en soutenant les personnes malades et en défendant un accès équitable aux soins.",
      'يُنسَّق اليوم العالمي لمكافحة السرطان من طرف الاتحاد الدولي لمكافحة السرطان (UICC) الذي تنتمي إليه جمعية الأمل.\n\nيذكّر هذا اليوم بأن كل واحد منا يستطيع أن يساهم: باعتماد نمط حياة صحي، والخضوع للكشف المبكر، ومساندة المرضى، والدفاع عن حق الجميع في العلاج.',
      'World Cancer Day is coordinated by the Union for International Cancer Control (UICC), of which the El Amel Association is a member.\n\nThe day reminds us that everyone can act: by adopting healthy habits, getting screened, supporting people living with cancer and advocating for equitable access to care.'
    ),
    sources: [{ label: 'World Cancer Day (UICC)', url: 'https://www.worldcancerday.org/' }],
  },
]

export const actions = [
  {
    ...pub,
    id: 'a1',
    slug: 'programme-mobile-depistage-cancer-du-sein',
    type: 'project',
    state: 'ongoing',
    date: '2013-01-01',
    dateLabel: t('Depuis 2013', 'منذ 2013', 'Since 2013'),
    location: t('Algérie', 'الجزائر', 'Algeria'),
    cover: { tone: 'rose', icon: 'Ribbon' },
    image: '',
    gallery: [],
    title: t('Programme mobile de dépistage du cancer du sein', 'البرنامج المتنقل للكشف عن سرطان الثدي', 'Mobile breast cancer screening programme'),
    excerpt: t(
      'Depuis 2013, l’association mène un programme mobile de dépistage du cancer du sein pour aller au-devant des femmes.',
      'منذ 2013، تقود الجمعية برنامجًا متنقلًا للكشف عن سرطان الثدي للوصول إلى النساء حيث هنّ.',
      'Since 2013, the association has run a mobile breast cancer screening programme to reach women where they are.'
    ),
    body: t(
      "Lancé en 2013, le programme mobile de dépistage du cancer du sein est l'une des actions phares de l'Association El Amel.\n\nSon objectif : rapprocher le dépistage des femmes, en particulier de celles qui en sont éloignées, et favoriser un diagnostic précoce.",
      'أُطلق البرنامج المتنقل للكشف عن سرطان الثدي سنة 2013، وهو من أبرز نشاطات جمعية الأمل.\n\nهدفه: تقريب الكشف من النساء، لا سيما البعيدات عنه، وتشجيع التشخيص المبكر.',
      'Launched in 2013, the mobile breast cancer screening programme is one of the El Amel Association’s flagship initiatives.\n\nIts aim: bring screening closer to women, especially those far from it, and encourage early diagnosis.'
    ),
    participation: t(
      "Pour connaître les prochaines étapes du programme ou y contribuer, contactez l'association.",
      'لمعرفة المحطات القادمة للبرنامج أو المساهمة فيه، تواصل مع الجمعية.',
      'To find out about upcoming stops or contribute, contact the association.'
    ),
  },
  {
    ...pub,
    id: 'a2',
    slug: 'campagnes-nationales-de-sensibilisation',
    type: 'campaign',
    state: 'ongoing',
    date: '',
    dateLabel: t('Toute l’année', 'على مدار السنة', 'All year round'),
    location: t('Algérie', 'الجزائر', 'Algeria'),
    cover: { tone: 'violet', icon: 'Megaphone' },
    image: '',
    gallery: [],
    title: t('Campagnes nationales de sensibilisation et de prévention', 'الحملات الوطنية للتوعية والوقاية', 'National awareness and prevention campaigns'),
    excerpt: t(
      'Actions de proximité, médias, réseaux sociaux et supports écrits pour informer le plus grand nombre.',
      'نشاطات جوارية، وسائل إعلام، شبكات التواصل الاجتماعي ومطبوعات لإعلام أكبر عدد من الناس.',
      'Community outreach, media, social networks and printed material to inform as many people as possible.'
    ),
    body: t(
      "L'association mène des campagnes nationales de sensibilisation et de prévention, en combinant plusieurs canaux : actions de terrain, interventions dans les médias, réseaux sociaux et documents écrits.\n\nCes campagnes visent à faire connaître les facteurs de risque, les signes d'alerte et l'importance du dépistage précoce.",
      'تنظّم الجمعية حملات وطنية للتوعية والوقاية، بالجمع بين عدة قنوات: نشاطات ميدانية، مداخلات في وسائل الإعلام، شبكات التواصل الاجتماعي ووثائق مكتوبة.\n\nتهدف هذه الحملات إلى التعريف بعوامل الخطر وعلامات الإنذار وأهمية الكشف المبكر.',
      'The association runs national awareness and prevention campaigns through several channels: field activities, media appearances, social media and printed material.\n\nThese campaigns raise awareness of risk factors, warning signs and the importance of early detection.'
    ),
    participation: t(
      'Bénévoles et partenaires peuvent rejoindre nos campagnes : contactez-nous.',
      'يمكن للمتطوعين والشركاء الانضمام إلى حملاتنا: تواصلوا معنا.',
      'Volunteers and partners can join our campaigns: get in touch.'
    ),
  },
  {
    ...pub,
    id: 'a3',
    slug: 'programme-pilote-depistage-cancer-colorectal',
    type: 'project',
    state: '',
    date: '',
    dateLabel: t('', '', ''),
    location: t('Algérie', 'الجزائر', 'Algeria'),
    cover: { tone: 'teal', icon: 'Activity' },
    image: '',
    gallery: [],
    title: t('Programme pilote de dépistage du cancer colorectal', 'البرنامج التجريبي للكشف عن سرطان القولون والمستقيم', 'Colorectal cancer screening pilot programme'),
    excerpt: t(
      "L'association a participé au programme pilote de dépistage du cancer colorectal.",
      'شاركت الجمعية في البرنامج التجريبي للكشف عن سرطان القولون والمستقيم.',
      'The association took part in the colorectal cancer screening pilot programme.'
    ),
    body: t(
      "L'Association El Amel a pris part au programme pilote de dépistage du cancer colorectal, un cancer fréquent qui peut être détecté tôt grâce à des examens simples.",
      'شاركت جمعية الأمل في البرنامج التجريبي للكشف عن سرطان القولون والمستقيم، وهو سرطان شائع يمكن اكتشافه مبكرًا بفضل فحوص بسيطة.',
      'The El Amel Association took part in the colorectal cancer screening pilot programme. This common cancer can be detected early with simple tests.'
    ),
    participation: t('', '', ''),
  },
  {
    ...pub,
    id: 'a4',
    slug: 'operation-depistage-cancer-prostate',
    type: 'activity',
    state: '',
    date: '',
    dateLabel: t('', '', ''),
    location: t('Algérie', 'الجزائر', 'Algeria'),
    cover: { tone: 'blue', icon: 'User' },
    image: '',
    gallery: [],
    title: t('Opération de dépistage du cancer de la prostate', 'عملية الكشف عن سرطان البروستات', 'Prostate cancer screening operation'),
    excerpt: t(
      "L'association a récemment lancé une opération de dépistage du cancer de la prostate.",
      'أطلقت الجمعية مؤخرًا عملية للكشف عن سرطان البروستات.',
      'The association recently launched a prostate cancer screening operation.'
    ),
    body: t(
      "Pour sensibiliser les hommes au cancer de la prostate, l'association a lancé une opération de dépistage. Les modalités de participation sont communiquées par l'association.",
      'لتوعية الرجال بسرطان البروستات، أطلقت الجمعية عملية للكشف. تُعلن الجمعية عن كيفيات المشاركة.',
      'To raise men’s awareness of prostate cancer, the association launched a screening operation. Participation details are shared by the association.'
    ),
    participation: t(
      "Renseignez-vous auprès de l'association pour connaître les modalités.",
      'استعلم لدى الجمعية لمعرفة الكيفيات.',
      'Contact the association for details.'
    ),
  },
  {
    ...pub,
    id: 'a5',
    slug: 'plaidoyer-prise-en-charge-du-cancer',
    type: 'activity',
    state: 'ongoing',
    date: '',
    dateLabel: t('Action permanente', 'عمل دائم', 'Ongoing work'),
    location: t('Algérie', 'الجزائر', 'Algeria'),
    cover: { tone: 'amber', icon: 'Landmark' },
    image: '',
    gallery: [],
    title: t('Plaidoyer pour une meilleure prise en charge', 'المرافعة من أجل تكفّل أفضل', 'Advocacy for better cancer care'),
    excerpt: t(
      "Porter la voix des patients auprès des responsables publics pour améliorer la prise en charge et l'accompagnement social.",
      'إيصال صوت المرضى إلى المسؤولين العموميين لتحسين التكفل والمرافقة الاجتماعية.',
      'Making patients’ voices heard by public officials to improve care and social support.'
    ),
    body: t(
      "L'association agit auprès des responsables publics impliqués dans la prise en charge du cancer pour améliorer l'environnement des soins et l'accompagnement social des patients.",
      'تعمل الجمعية لدى المسؤولين العموميين المعنيين بالتكفل بالسرطان من أجل تحسين بيئة العلاج والمرافقة الاجتماعية للمرضى.',
      'The association works with public officials involved in cancer care to improve the care environment and social support for patients.'
    ),
    participation: t('', '', ''),
  },
]

export const faq = [
  {
    ...pub, id: 'f1', category: 'association', order: 1,
    q: t("Qu'est-ce que l'Association El Amel CPMC ?", 'ما هي جمعية الأمل؟', 'What is the El Amel CPMC Association?'),
    a: t(
      "C'est une association d'aide aux personnes atteintes de cancer, implantée au Centre Pierre et Marie Curie (CPMC) d'Alger. Elle agit dans la sensibilisation, le dépistage et le plaidoyer pour une meilleure prise en charge.",
      'هي جمعية لمساعدة الأشخاص المصابين بالسرطان، مقرّها مركز بيار وماري كوري بالجزائر العاصمة. تنشط في التوعية والكشف المبكر والمرافعة من أجل تكفل أفضل.',
      'It is an association supporting people living with cancer, based at the Pierre and Marie Curie Centre (CPMC) in Algiers. It works on awareness, screening and advocacy for better care.'
    ),
  },
  {
    ...pub, id: 'f2', category: 'support', order: 2,
    q: t("Comment contacter l'association ?", 'كيف أتواصل مع الجمعية؟', 'How can I contact the association?'),
    a: t(
      'Par téléphone, via le formulaire de la page Contact, ou en remplissant une demande d’accompagnement. Un membre de l’association vous répondra.',
      'عبر الهاتف، أو من خلال استمارة صفحة «اتصل بنا»، أو بملء طلب مرافقة. سيردّ عليك أحد أعضاء الجمعية.',
      'By phone, through the form on the Contact page, or by filling in a support request. A member of the association will get back to you.'
    ),
  },
  {
    ...pub, id: 'f3', category: 'support', order: 3,
    q: t("L'association remplace-t-elle mon médecin ?", 'هل تعوّض الجمعية طبيبي؟', 'Does the association replace my doctor?'),
    a: t(
      'Non. L’association écoute, informe et oriente, mais ne pose pas de diagnostic et ne prescrit pas de traitement. Votre médecin reste votre interlocuteur principal.',
      'لا. تصغي الجمعية وتعلم وتوجّه، لكنها لا تضع تشخيصًا ولا تصف علاجًا. يبقى طبيبك مرجعك الأول.',
      'No. The association listens, informs and guides, but does not diagnose or prescribe treatment. Your doctor remains your main contact.'
    ),
  },
  {
    ...pub, id: 'f4', category: 'support', order: 4,
    q: t('Dois-je transmettre mes informations médicales ?', 'هل يجب أن أرسل معلوماتي الطبية؟', 'Do I need to send my medical information?'),
    a: t(
      'Non. Nos formulaires ne demandent aucune information médicale. Ne transmettez jamais de diagnostic ou de résultats d’examens par un formulaire en ligne.',
      'لا. لا تطلب استماراتنا أي معلومة طبية. لا ترسل أبدًا تشخيصًا أو نتائج تحاليل عبر استمارة إلكترونية.',
      'No. Our forms do not ask for any medical information. Never send a diagnosis or test results through an online form.'
    ),
  },
  {
    ...pub, id: 'f5', category: 'cancer', order: 5,
    q: t('Le cancer est-il contagieux ?', 'هل السرطان معدٍ؟', 'Is cancer contagious?'),
    a: t(
      "Non, le cancer ne se transmet pas d'une personne à une autre. Certaines infections (HPV, hépatites B et C) peuvent en revanche augmenter le risque de certains cancers ; il existe des moyens de s'en protéger.",
      'لا، السرطان لا ينتقل من شخص إلى آخر. غير أن بعض أنواع العدوى (فيروس الورم الحليمي البشري، التهاب الكبد ب وج) قد ترفع خطر الإصابة ببعض السرطانات، وتوجد وسائل للوقاية منها.',
      'No, cancer is not passed from one person to another. However, some infections (HPV, hepatitis B and C) can increase the risk of certain cancers, and there are ways to protect yourself.'
    ),
  },
  {
    ...pub, id: 'f6', category: 'cancer', order: 6,
    q: t('Peut-on prévenir le cancer ?', 'هل يمكن الوقاية من السرطان؟', 'Can cancer be prevented?'),
    a: t(
      "Selon l'OMS, 30 à 50 % des cancers pourraient être évités, notamment en ne fumant pas, en évitant l'alcool, en ayant une alimentation équilibrée et une activité physique régulière, et grâce à certaines vaccinations.",
      'حسب منظمة الصحة العالمية، يمكن تفادي ما بين 30 و50٪ من السرطانات، لا سيما بالامتناع عن التدخين وتجنّب الكحول واعتماد تغذية متوازنة ونشاط بدني منتظم، وبفضل بعض اللقاحات.',
      'According to WHO, 30 to 50% of cancers could be prevented, notably by not smoking, avoiding alcohol, eating a balanced diet, being physically active and through certain vaccinations.'
    ),
  },
  {
    ...pub, id: 'f7', category: 'cancer', order: 7,
    q: t('À partir de quand se faire dépister ?', 'متى يجب الخضوع للكشف؟', 'When should I get screened?'),
    a: t(
      'Cela dépend du type de cancer, de votre âge et de vos antécédents. Parlez-en à votre médecin, qui vous indiquera les examens adaptés.',
      'يتوقف ذلك على نوع السرطان وسنّك وسوابقك. تحدّث مع طبيبك الذي سيدلّك على الفحوص المناسبة.',
      'It depends on the type of cancer, your age and your history. Talk to your doctor, who will recommend the appropriate tests.'
    ),
  },
  {
    ...pub, id: 'f8', category: 'solidarity', order: 8,
    q: t('Comment soutenir l’association ?', 'كيف أدعم الجمعية؟', 'How can I support the association?'),
    a: t(
      'Vous pouvez devenir bénévole, proposer un partenariat ou faire un don. Les coordonnées officielles pour les dons sont communiquées par l’association.',
      'يمكنك أن تصبح متطوعًا، أو أن تقترح شراكة، أو أن تتبرع. تُعلن الجمعية عن المعلومات الرسمية الخاصة بالتبرعات.',
      'You can volunteer, propose a partnership or make a donation. Official donation details are provided by the association.'
    ),
  },
]

export const partners = [
  {
    ...pub,
    id: 'p0',
    name: 'FAAPAC – Fédération algérienne des associations de patients atteints de cancer',
    kind: t('Membre de la fédération', 'عضو في الفيدرالية', 'Member of the federation'),
    logo: 'img/partners/faapac.png',
    url: 'https://www.faapac.com/en',
    order: 0,
  },
  {
    ...pub,
    id: 'p1',
    name: 'UICC – Union for International Cancer Control',
    kind: t('Membre à part entière', 'عضو كامل العضوية', 'Full member'),
    logo: 'img/partners/uicc.png',
    url: 'https://www.uicc.org/',
    order: 1,
  },
  {
    ...pub,
    id: 'p2',
    name: 'Centre Pierre et Marie Curie (CPMC)',
    kind: t("Siège de l'association", 'مقرّ الجمعية', 'Association headquarters'),
    logo: '',
    url: '',
    order: 2,
  },
]

export const milestones = [
  {
    ...pub,
    id: 'm1',
    year: '2013',
    title: t('Lancement du dépistage mobile', 'إطلاق الكشف المتنقل', 'Mobile screening launched'),
    text: t(
      'Lancement du programme mobile de dépistage du cancer du sein.',
      'إطلاق البرنامج المتنقل للكشف عن سرطان الثدي.',
      'Launch of the mobile breast cancer screening programme.'
    ),
    order: 1,
  },
  {
    ...pub,
    id: 'm2',
    year: '',
    title: t('Dépistage colorectal', 'الكشف عن سرطان القولون', 'Colorectal screening'),
    text: t(
      'Participation au programme pilote de dépistage du cancer colorectal.',
      'المشاركة في البرنامج التجريبي للكشف عن سرطان القولون والمستقيم.',
      'Participation in the colorectal cancer screening pilot.'
    ),
    order: 2,
  },
  {
    ...pub,
    id: 'm3',
    year: '',
    title: t('Dépistage du cancer de la prostate', 'الكشف عن سرطان البروستات', 'Prostate cancer screening'),
    text: t(
      'Lancement d’une opération de dépistage du cancer de la prostate.',
      'إطلاق عملية للكشف عن سرطان البروستات.',
      'Launch of a prostate cancer screening operation.'
    ),
    order: 3,
  },
  {
    ...pub,
    id: 'm4',
    year: '2026',
    title: t('Un site web trilingue', 'موقع إلكتروني بثلاث لغات', 'A trilingual website'),
    text: t(
      "Lancement du site officiel de l'association en français, arabe et anglais.",
      'إطلاق الموقع الرسمي للجمعية بالعربية والفرنسية والإنجليزية.',
      'Launch of the association’s official website in French, Arabic and English.'
    ),
    order: 4,
  },
]

// Collections volontairement vides : à compléter depuis l'administration avec des informations confirmées.
export const team = []
export const testimonials = []
// Albums de la galerie (libellés multilingues)
const ALBUMS = {
  awareness: t('Sensibilisation', 'توعية', 'Awareness'),
  events: t('Événements', 'فعاليات', 'Events'),
  shows: t('Émissions et témoignages', 'حصص وشهادات', 'Shows and testimonies'),
}

// Vidéos de la chaîne YouTube officielle (https://www.youtube.com/@elamelcpmc)
export const gallery = [
  {
    ...pub,
    id: 'yt1',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=hOaWQ5v8UhU',
    thumb: 'img/videos/hOaWQ5v8UhU.jpg',
    album: ALBUMS.awareness,
    caption: t("Tous pour elles — l'Association El Amel", 'كلنا من أجلهن — جمعية الأمل', 'All for them — the El Amel Association'),
    consent: true,
    order: 1,
  },
  {
    ...pub,
    id: 'yt2',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=fZdn5W4rlm0',
    thumb: 'img/videos/fZdn5W4rlm0.jpg',
    album: ALBUMS.events,
    caption: t("SICAN 2024 — 7e Salon d'information sur le cancer", 'سيكان 2024 — الصالون السابع للإعلام حول السرطان', 'SICAN 2024 – 7th Cancer Information Fair'),
    consent: true,
    order: 2,
  },
  {
    ...pub,
    id: 'yt3',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=ICTZ2z_hMPc',
    thumb: 'img/videos/ICTZ2z_hMPc.jpg',
    album: ALBUMS.events,
    caption: t("SICAN 2023 en chiffres — 6e Salon d'information sur le cancer", 'سيكان 2023 بالأرقام — الصالون السادس للإعلام حول السرطان', 'SICAN 2023 in figures – 6th Cancer Information Fair'),
    consent: true,
    order: 3,
  },
  {
    ...pub,
    id: 'yt4',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=QI5zw8B7xwk',
    thumb: 'img/videos/QI5zw8B7xwk.jpg',
    album: ALBUMS.events,
    caption: t('7e édition de la course féminine contre le cancer du sein', 'الطبعة السابعة للسباق النسوي ضد سرطان الثدي', "7th women's race against breast cancer"),
    consent: true,
    order: 4,
  },
  {
    ...pub,
    id: 'yt5',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=iwoxPQZT46M',
    thumb: 'img/videos/iwoxPQZT46M.jpg',
    album: ALBUMS.awareness,
    caption: t('Le dépistage précoce sauve des vies… faites-vous dépister', 'الفحص المبكر ينقذ الحياة… افحصي الآن', 'Early screening saves lives… get checked now'),
    consent: true,
    order: 5,
  },
  {
    ...pub,
    id: 'yt6',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=vH8_3Fa6pes',
    thumb: 'img/videos/vH8_3Fa6pes.jpg',
    album: ALBUMS.awareness,
    caption: t('La photo la plus importante : la mammographie', 'الصورة مهمة في حياتك، لكن صورة الماموغرافيا أهم', 'The most important picture: your mammogram'),
    consent: true,
    order: 6,
  },
  {
    ...pub,
    id: 'yt7',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=HjstkS1cTkk',
    thumb: 'img/videos/HjstkS1cTkk.jpg',
    album: ALBUMS.awareness,
    caption: t('Tous contre le cancer du sein', 'كلنا ضد سرطان الثدي', 'All against breast cancer'),
    consent: true,
    order: 7,
  },
  {
    ...pub,
    id: 'yt8',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=IWUePJAd96o',
    thumb: 'img/videos/IWUePJAd96o.jpg',
    album: ALBUMS.shows,
    caption: t('« Mon histoire avec le cancer du sein » : combat, douleur et espoir', '#حكايتي_مع_سرطان_الثدي: كفاح… ألم… وأمل', '“My story with breast cancer”: struggle, pain and hope'),
    consent: true,
    order: 8,
  },
  {
    ...pub,
    id: 'yt9',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=wZ0hin4PGug',
    thumb: 'img/videos/wZ0hin4PGug.jpg',
    album: ALBUMS.shows,
    caption: t('Le cancer du sein héréditaire', 'سرطان الثدي الوراثي', 'Hereditary breast cancer'),
    consent: true,
    order: 9,
  },
  {
    ...pub,
    id: 'yt10',
    type: 'video',
    src: 'https://www.youtube.com/watch?v=WOPD0IPmTTg',
    thumb: 'img/videos/WOPD0IPmTTg.jpg',
    album: ALBUMS.shows,
    caption: t('Questions sur le cancer du sein — épisode 12', 'تساؤلات حول سرطان الثدي — الحلقة 12', 'Questions about breast cancer — episode 12'),
    consent: true,
    order: 10,
  },
]

export { resources, externalLinks }

// Contenus publiés depuis l'administration (Outils > Exporter) : déposer le fichier
// src/data/content.override.json pour qu'il remplace les contenus ci-dessus au prochain build.
const overrides = Object.values(import.meta.glob('./content.override.json', { eager: true, import: 'default' }))[0] || {}

export const seed = {
  settings,
  news,
  actions,
  resources,
  faq,
  partners,
  milestones,
  team,
  testimonials,
  gallery,
  ...overrides,
}
