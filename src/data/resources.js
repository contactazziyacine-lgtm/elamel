// Centre d'information Cancer & prévention.
// ⚠️ Contenus rédigés à partir des fiches de l'OMS/CIRC. Ils DOIVENT être relus et validés par
// un professionnel de santé avant d'être considérés comme définitifs (champ medicalReview).
const t = (fr, ar, en) => ({ fr, ar, en })

const WHO = {
  cancer: { label: 'OMS – Cancer (aide-mémoire)', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/cancer' },
  breast: { label: 'OMS – Cancer du sein', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/breast-cancer' },
  cervical: { label: "OMS – Cancer du col de l'utérus", url: 'https://www.who.int/fr/news-room/fact-sheets/detail/cervical-cancer' },
  colorectal: { label: 'OMS – Cancer colorectal', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/colorectal-cancer' },
  lung: { label: 'OMS – Cancer du poumon', url: 'https://www.who.int/fr/news-room/fact-sheets/detail/lung-cancer' },
  iarc: { label: 'CIRC – Global Cancer Observatory', url: 'https://gco.iarc.who.int/' },
  code: { label: 'CIRC – Code mondial contre le cancer', url: 'https://cancer-code-world.iarc.who.int/' },
}

const base = { status: 'published', publishAt: null, author: 'Association El Amel CPMC', medicalReview: 'pending', image: '' }

export const resources = [
  {
    ...base,
    id: 'r1',
    slug: 'comprendre-le-cancer',
    category: 'understanding',
    date: '2026-11-20',
    cover: { tone: 'violet', icon: 'BookOpen' },
    image: 'img/videos/WOPD0IPmTTg.jpg',
    featured: true,
    title: t('Comprendre le cancer', 'فهم السرطان', 'Understanding cancer'),
    excerpt: t(
      "Qu'est-ce qu'un cancer, comment se développe-t-il et pourquoi un diagnostic précoce change-t-il les choses ?",
      'ما هو السرطان، وكيف يتطوّر، ولماذا يُحدث التشخيص المبكر الفرق؟',
      'What is cancer, how does it develop and why does early diagnosis make a difference?'
    ),
    body: t(
      "Le cancer désigne un large groupe de maladies caractérisées par la multiplication anarchique de cellules anormales, qui peuvent envahir les tissus voisins et se propager à d'autres organes (métastases).\n\n## Une maladie fréquente, mais pas une fatalité\nSelon l'Organisation mondiale de la Santé (OMS), le cancer est l'une des premières causes de décès dans le monde. Pourtant, de nombreux cancers peuvent être guéris s'ils sont diagnostiqués tôt et traités de manière appropriée.\n\n## Pourquoi agir tôt ?\n- Un cancer détecté à un stade précoce est généralement plus facile à traiter.\n- Les traitements sont souvent moins lourds.\n- Les chances de guérison sont plus élevées.\n\n## Que faire en cas de doute ?\nTout symptôme inhabituel qui persiste (grosseur, saignement inexpliqué, toux persistante, perte de poids sans raison…) doit amener à consulter un médecin. Seul un professionnel de santé peut poser un diagnostic.",
      'يُطلق اسم السرطان على مجموعة واسعة من الأمراض تتميّز بتكاثر غير منتظم لخلايا غير طبيعية، يمكنها أن تغزو الأنسجة المجاورة وأن تنتشر إلى أعضاء أخرى (النقائل).\n\n## مرض شائع لكنه ليس قدرًا محتومًا\nحسب منظمة الصحة العالمية، يُعدّ السرطان من الأسباب الرئيسية للوفاة في العالم. ومع ذلك، يمكن شفاء العديد من السرطانات إذا شُخّصت مبكرًا وعولجت بشكل مناسب.\n\n## لماذا التحرك مبكرًا؟\n- السرطان المكتشف في مرحلة مبكرة يكون عادةً أسهل علاجًا.\n- غالبًا ما تكون العلاجات أخفّ.\n- تكون فرص الشفاء أعلى.\n\n## ماذا أفعل في حال الشك؟\nكل عَرَض غير معتاد يستمر (كتلة، نزيف غير مبرر، سعال مستمر، فقدان وزن دون سبب…) يستدعي استشارة الطبيب. وحده مهني الصحة يمكنه وضع التشخيص.',
      'Cancer is a large group of diseases in which abnormal cells grow uncontrollably, can invade nearby tissues and spread to other organs (metastases).\n\n## Common, but not inevitable\nAccording to the World Health Organization (WHO), cancer is one of the leading causes of death worldwide. Yet many cancers can be cured if they are diagnosed early and treated appropriately.\n\n## Why act early?\n- Cancer detected at an early stage is usually easier to treat.\n- Treatments are often less demanding.\n- Chances of cure are higher.\n\n## What if I am worried?\nAny unusual symptom that persists (a lump, unexplained bleeding, a lasting cough, unexplained weight loss…) should lead you to see a doctor. Only a health professional can make a diagnosis.'
    ),
    sources: [WHO.cancer, WHO.iarc],
  },
  {
    ...base,
    id: 'r2',
    slug: 'prevention-facteurs-de-risque',
    category: 'prevention',
    date: '2026-11-20',
    cover: { tone: 'teal', icon: 'ShieldCheck' },
    image: 'img/resources/prevention.jpg',
    featured: true,
    title: t('Prévention : réduire les facteurs de risque', 'الوقاية: الحدّ من عوامل الخطر', 'Prevention: reducing risk factors'),
    excerpt: t(
      "Selon l'OMS, 30 à 50 % des cancers pourraient être évités. Voici les principaux leviers de prévention.",
      'حسب منظمة الصحة العالمية، يمكن تفادي ما بين 30 و50٪ من السرطانات. إليك أهم سبل الوقاية.',
      'According to WHO, 30 to 50% of cancers could be prevented. Here are the main prevention levers.'
    ),
    body: t(
      "D'après l'OMS, entre 30 et 50 % des cancers pourraient être évités en réduisant les facteurs de risque et en appliquant des stratégies de prévention reconnues.\n\n## Les principaux leviers\n- Ne pas fumer et éviter l'exposition à la fumée des autres.\n- Éviter la consommation d'alcool.\n- Adopter une alimentation équilibrée, riche en fruits, légumes et fibres.\n- Pratiquer une activité physique régulière et maintenir un poids de forme.\n- Se protéger du soleil.\n- Se faire vacciner selon les recommandations (hépatite B, papillomavirus/HPV).\n- Limiter l'exposition à la pollution de l'air et aux substances cancérogènes au travail.\n\n## Et le dépistage ?\nLa prévention se complète par le dépistage, qui permet de détecter certains cancers à un stade précoce. Parlez-en à votre médecin.",
      'حسب منظمة الصحة العالمية، يمكن تفادي ما بين 30 و50٪ من السرطانات بالحد من عوامل الخطر وتطبيق استراتيجيات وقائية مثبتة.\n\n## أهم سبل الوقاية\n- الامتناع عن التدخين وتجنّب التعرض لدخان الآخرين.\n- تجنّب استهلاك الكحول.\n- اعتماد نظام غذائي متوازن غني بالخضر والفواكه والألياف.\n- ممارسة نشاط بدني منتظم والمحافظة على وزن صحي.\n- الوقاية من أشعة الشمس.\n- التلقيح وفق التوصيات (التهاب الكبد ب، فيروس الورم الحليمي البشري).\n- الحد من التعرض لتلوث الهواء وللمواد المسرطنة في العمل.\n\n## وماذا عن الكشف المبكر؟\nتكتمل الوقاية بالكشف المبكر الذي يسمح باكتشاف بعض السرطانات في مرحلة مبكرة. تحدّث مع طبيبك.',
      'According to WHO, between 30 and 50% of cancers could be prevented by reducing risk factors and implementing proven prevention strategies.\n\n## Key levers\n- Do not smoke and avoid second-hand smoke.\n- Avoid alcohol.\n- Eat a balanced diet rich in fruit, vegetables and fibre.\n- Be physically active and maintain a healthy weight.\n- Protect yourself from the sun.\n- Get vaccinated as recommended (hepatitis B, HPV).\n- Limit exposure to air pollution and to carcinogens at work.\n\n## What about screening?\nPrevention goes hand in hand with screening, which can detect some cancers at an early stage. Talk to your doctor.'
    ),
    sources: [WHO.cancer, WHO.code],
  },
  {
    ...base,
    id: 'r3',
    slug: 'depistage-precoce',
    category: 'screening',
    date: '2026-11-20',
    cover: { tone: 'blue', icon: 'Search' },
    image: 'img/resources/depistage.jpg',
    featured: true,
    title: t('Le dépistage précoce', 'الكشف المبكر', 'Early detection and screening'),
    excerpt: t(
      'Dépister, c’est rechercher un cancer avant l’apparition de symptômes. Une démarche simple qui peut sauver des vies.',
      'الكشف المبكر هو البحث عن السرطان قبل ظهور الأعراض. خطوة بسيطة قد تنقذ الأرواح.',
      'Screening means looking for cancer before symptoms appear. A simple step that can save lives.'
    ),
    body: t(
      "Le dépistage consiste à rechercher un cancer, ou une lésion susceptible d'évoluer en cancer, chez des personnes qui ne présentent pas de symptômes.\n\n## Quels cancers peuvent être dépistés ?\nPour certains cancers, des examens de dépistage ont fait la preuve de leur utilité, notamment :\n- le cancer du sein ;\n- le cancer du col de l'utérus ;\n- le cancer colorectal.\n\n## Qui est concerné ?\nLes âges et la fréquence recommandés dépendent du type de cancer, de vos antécédents personnels et familiaux et des recommandations des autorités sanitaires. Votre médecin est la meilleure personne pour vous conseiller.\n\n## Le diagnostic précoce\nEn dehors du dépistage, il est important de connaître les signes d'alerte et de consulter rapidement en cas de symptôme inhabituel et persistant.\n\nDepuis 2013, l'Association El Amel mène un programme mobile de dépistage du cancer du sein pour rapprocher le dépistage de la population.",
      'يتمثل الكشف المبكر في البحث عن السرطان، أو عن آفة قد تتطور إلى سرطان، لدى أشخاص لا تظهر عليهم أعراض.\n\n## ما السرطانات التي يمكن الكشف عنها؟\nأثبتت فحوص الكشف جدواها بالنسبة لبعض السرطانات، لا سيما:\n- سرطان الثدي؛\n- سرطان عنق الرحم؛\n- سرطان القولون والمستقيم.\n\n## من المعني؟\nتتوقف الأعمار وتواتر الفحوص الموصى بها على نوع السرطان، وعلى سوابقك الشخصية والعائلية، وعلى توصيات السلطات الصحية. طبيبك هو أفضل من ينصحك.\n\n## التشخيص المبكر\nإلى جانب الكشف، من المهم معرفة علامات الإنذار واستشارة الطبيب بسرعة عند ظهور أي عَرَض غير معتاد ومستمر.\n\nمنذ 2013، تقود جمعية الأمل برنامجًا متنقلًا للكشف عن سرطان الثدي لتقريب الكشف من المواطنين.',
      'Screening means looking for cancer, or for a lesion that could become cancer, in people who have no symptoms.\n\n## Which cancers can be screened for?\nFor some cancers, screening tests have proven useful, including:\n- breast cancer;\n- cervical cancer;\n- colorectal cancer.\n\n## Who should be screened?\nRecommended ages and frequency depend on the type of cancer, your personal and family history and health authority guidelines. Your doctor is the best person to advise you.\n\n## Early diagnosis\nBeyond screening, it is important to know the warning signs and to see a doctor promptly about any unusual, persistent symptom.\n\nSince 2013, the El Amel Association has run a mobile breast cancer screening programme to bring screening closer to people.'
    ),
    sources: [WHO.cancer, WHO.breast, WHO.cervical],
  },
  {
    ...base,
    id: 'r4',
    slug: 'cancer-du-sein',
    category: 'breast',
    date: '2026-11-20',
    cover: { tone: 'rose', icon: 'Ribbon' },
    image: 'img/resources/cancer-du-sein.jpg',
    featured: true,
    title: t('Le cancer du sein', 'سرطان الثدي', 'Breast cancer'),
    excerpt: t(
      'Le cancer le plus fréquent chez la femme. Connaître les signes et se faire dépister augmente les chances de guérison.',
      'السرطان الأكثر انتشارًا لدى النساء. معرفة العلامات والخضوع للكشف يرفعان فرص الشفاء.',
      'The most common cancer in women. Knowing the signs and getting screened improves the chances of cure.'
    ),
    body: t(
      "Le cancer du sein est le cancer le plus fréquent chez la femme dans le monde. Détecté tôt, il se soigne beaucoup mieux.\n\n## Signes qui doivent amener à consulter\n- Une grosseur ou un épaississement dans le sein ou sous l'aisselle.\n- Une modification de la taille, de la forme ou de l'aspect du sein.\n- Une peau qui se rétracte, rougit ou prend un aspect « peau d'orange ».\n- Un changement du mamelon ou un écoulement inhabituel.\n\nCes signes ne signifient pas forcément un cancer, mais ils justifient un avis médical.\n\n## Le dépistage\nLa mammographie est l'examen de référence pour le dépistage. Le médecin indique à partir de quel âge et à quelle fréquence la réaliser, selon votre situation.\n\n## Notre engagement\nL'Association El Amel mène depuis 2013 un programme mobile de dépistage du cancer du sein.",
      'سرطان الثدي هو السرطان الأكثر انتشارًا لدى النساء في العالم. وإذا اكتُشف مبكرًا كان علاجه أنجع بكثير.\n\n## علامات تستدعي استشارة الطبيب\n- كتلة أو سماكة في الثدي أو تحت الإبط.\n- تغيّر في حجم الثدي أو شكله أو مظهره.\n- انكماش الجلد أو احمراره أو ظهوره بمظهر «قشرة البرتقال».\n- تغيّر في حلمة الثدي أو إفرازات غير معتادة.\n\nلا تعني هذه العلامات بالضرورة وجود سرطان، لكنها تستوجب رأيًا طبيًا.\n\n## الكشف المبكر\nالتصوير الشعاعي للثدي (الماموغرافيا) هو الفحص المرجعي للكشف. يحدد الطبيب السن والتواتر المناسبين لإجرائه حسب حالتك.\n\n## التزامنا\nتقود جمعية الأمل منذ 2013 برنامجًا متنقلًا للكشف عن سرطان الثدي.',
      'Breast cancer is the most common cancer among women worldwide. Detected early, it is far more treatable.\n\n## Signs that should prompt a visit to the doctor\n- A lump or thickening in the breast or armpit.\n- A change in the size, shape or appearance of the breast.\n- Skin that puckers, reddens or looks like “orange peel”.\n- A change in the nipple or unusual discharge.\n\nThese signs do not necessarily mean cancer, but they warrant medical advice.\n\n## Screening\nMammography is the reference screening test. Your doctor will tell you from what age and how often to have one, depending on your situation.\n\n## Our commitment\nSince 2013, the El Amel Association has run a mobile breast cancer screening programme.'
    ),
    sources: [WHO.breast],
  },
  {
    ...base,
    id: 'r5',
    slug: 'cancer-colorectal',
    category: 'colorectal',
    date: '2026-11-20',
    cover: { tone: 'blue', icon: 'Activity' },
    title: t('Le cancer colorectal', 'سرطان القولون والمستقيم', 'Colorectal cancer'),
    excerpt: t(
      'Un cancer fréquent qui peut être dépisté par un test simple. Les signes à connaître.',
      'سرطان شائع يمكن الكشف عنه بفحص بسيط. العلامات التي يجب معرفتها.',
      'A common cancer that can be detected with a simple test. Signs to know.'
    ),
    body: t(
      "Le cancer colorectal touche le côlon ou le rectum. Il se développe souvent lentement, à partir de petites lésions (polypes) qui peuvent être détectées et retirées avant de devenir cancéreuses.\n\n## Signes d'alerte\n- Présence de sang dans les selles.\n- Changement durable du transit (diarrhée, constipation).\n- Douleurs abdominales persistantes.\n- Fatigue ou perte de poids inexpliquées.\n\n## Facteurs de risque\nL'âge, les antécédents familiaux, une alimentation pauvre en fibres et riche en viandes transformées, la sédentarité, le tabac et l'alcool augmentent le risque.\n\n## Le dépistage\nUn test de recherche de sang dans les selles et, si nécessaire, une coloscopie permettent de détecter la maladie tôt. L'association a participé au programme pilote de dépistage du cancer colorectal.",
      'يصيب سرطان القولون والمستقيم القولون أو المستقيم. وغالبًا ما يتطور ببطء انطلاقًا من آفات صغيرة (سلائل) يمكن اكتشافها وإزالتها قبل أن تصبح سرطانية.\n\n## علامات الإنذار\n- وجود دم في البراز.\n- تغيّر مستمر في عملية الإخراج (إسهال، إمساك).\n- آلام بطنية مستمرة.\n- تعب أو فقدان وزن غير مبرَّرين.\n\n## عوامل الخطر\nيزداد الخطر مع التقدم في السن، والسوابق العائلية، والنظام الغذائي الفقير بالألياف والغني باللحوم المصنّعة، وقلة الحركة، والتدخين والكحول.\n\n## الكشف المبكر\nيسمح فحص البحث عن الدم في البراز، وعند الحاجة تنظير القولون، باكتشاف المرض مبكرًا. وقد شاركت الجمعية في البرنامج التجريبي للكشف عن سرطان القولون والمستقيم.',
      'Colorectal cancer affects the colon or rectum. It often develops slowly from small growths (polyps) that can be detected and removed before they become cancerous.\n\n## Warning signs\n- Blood in the stool.\n- A lasting change in bowel habits (diarrhoea, constipation).\n- Persistent abdominal pain.\n- Unexplained fatigue or weight loss.\n\n## Risk factors\nAge, family history, a diet low in fibre and high in processed meat, physical inactivity, tobacco and alcohol increase the risk.\n\n## Screening\nA stool test for hidden blood and, if needed, a colonoscopy can detect the disease early. The association took part in the colorectal cancer screening pilot programme.'
    ),
    sources: [WHO.colorectal],
  },
  {
    ...base,
    id: 'r6',
    slug: 'cancer-du-poumon',
    category: 'lung',
    date: '2026-11-20',
    cover: { tone: 'teal', icon: 'Wind' },
    title: t('Le cancer du poumon', 'سرطان الرئة', 'Lung cancer'),
    excerpt: t(
      'Le tabagisme en est la première cause. Arrêter de fumer, à tout âge, réduit le risque.',
      'التدخين هو سببه الأول. والإقلاع عنه، في أي سن، يقلّل الخطر.',
      'Smoking is its leading cause. Quitting, at any age, reduces the risk.'
    ),
    body: t(
      "Le cancer du poumon fait partie des cancers les plus meurtriers dans le monde. Le tabagisme en est de loin la première cause.\n\n## Facteurs de risque\n- Le tabac, y compris le tabagisme passif.\n- La pollution de l'air.\n- L'exposition professionnelle à certaines substances (amiante, radon…).\n\n## Signes qui doivent alerter\n- Une toux qui persiste ou change.\n- Des crachats de sang.\n- Un essoufflement ou des douleurs thoraciques.\n- Une fatigue ou une perte de poids inexpliquées.\n\n## Arrêter de fumer\nIl n'est jamais trop tard : arrêter de fumer réduit le risque de cancer du poumon et améliore la santé globale. Votre médecin peut vous accompagner dans cette démarche.",
      'يُعدّ سرطان الرئة من أكثر السرطانات فتكًا في العالم، والتدخين هو سببه الأول بفارق كبير.\n\n## عوامل الخطر\n- التبغ، بما في ذلك التدخين السلبي.\n- تلوث الهواء.\n- التعرض المهني لبعض المواد (الأميانت، الرادون…).\n\n## علامات تستدعي الانتباه\n- سعال مستمر أو متغيّر.\n- بصق الدم.\n- ضيق في التنفس أو آلام في الصدر.\n- تعب أو فقدان وزن غير مبرَّرين.\n\n## الإقلاع عن التدخين\nلم يفت الأوان أبدًا: الإقلاع عن التدخين يقلّل خطر الإصابة بسرطان الرئة ويحسّن الصحة عمومًا. يمكن لطبيبك مرافقتك في ذلك.',
      'Lung cancer is among the deadliest cancers worldwide. Smoking is by far its leading cause.\n\n## Risk factors\n- Tobacco, including second-hand smoke.\n- Air pollution.\n- Occupational exposure to certain substances (asbestos, radon…).\n\n## Warning signs\n- A cough that persists or changes.\n- Coughing up blood.\n- Breathlessness or chest pain.\n- Unexplained fatigue or weight loss.\n\n## Quitting smoking\nIt is never too late: quitting reduces the risk of lung cancer and improves overall health. Your doctor can support you.'
    ),
    sources: [WHO.lung],
  },
  {
    ...base,
    id: 'r7',
    slug: 'cancer-de-la-prostate',
    category: 'prostate',
    date: '2026-11-20',
    cover: { tone: 'blue', icon: 'User' },
    title: t('Le cancer de la prostate', 'سرطان البروستات', 'Prostate cancer'),
    excerpt: t(
      "Le cancer le plus fréquent chez l'homme après 50 ans. Parlez du dépistage avec votre médecin.",
      'السرطان الأكثر انتشارًا لدى الرجال بعد سن الخمسين. تحدّث عن الكشف مع طبيبك.',
      'The most common cancer in men over 50. Discuss screening with your doctor.'
    ),
    body: t(
      "Le cancer de la prostate est l'un des cancers les plus fréquents chez l'homme. Le risque augmente avec l'âge, surtout après 50 ans, et en cas d'antécédents familiaux.\n\n## Des symptômes souvent absents au début\nÀ un stade précoce, ce cancer ne donne généralement aucun symptôme. Plus tard, peuvent apparaître :\n- des difficultés ou des envies fréquentes d'uriner ;\n- du sang dans les urines ou le sperme ;\n- des douleurs osseuses.\n\nCes troubles urinaires sont souvent liés à d'autres causes, bénignes, mais ils doivent être signalés au médecin.\n\n## Le dépistage : une décision partagée\nLe dosage du PSA (prise de sang) et l'examen clinique peuvent être proposés. Les bénéfices et les limites de ce dépistage sont à discuter avec votre médecin. L'association a récemment lancé une opération de dépistage du cancer de la prostate.",
      'سرطان البروستات من أكثر السرطانات انتشارًا لدى الرجال. ويزداد الخطر مع التقدم في السن، خاصة بعد الخمسين، وفي حال وجود سوابق عائلية.\n\n## أعراض غائبة غالبًا في البداية\nفي المراحل المبكرة، لا يسبب هذا السرطان عادةً أي أعراض. وقد تظهر لاحقًا:\n- صعوبات في التبول أو رغبة متكررة فيه؛\n- دم في البول أو السائل المنوي؛\n- آلام في العظام.\n\nغالبًا ما ترتبط هذه الاضطرابات البولية بأسباب أخرى حميدة، لكن يجب إبلاغ الطبيب بها.\n\n## الكشف: قرار مشترك\nيمكن اقتراح تحليل PSA (تحليل دم) والفحص السريري. وتُناقش فوائد هذا الكشف وحدوده مع طبيبك. وقد أطلقت الجمعية مؤخرًا عملية للكشف عن سرطان البروستات.',
      'Prostate cancer is one of the most common cancers in men. The risk increases with age, especially after 50, and with a family history.\n\n## Often no symptoms at first\nAt an early stage, this cancer usually causes no symptoms. Later on, there may be:\n- difficulty urinating or a frequent need to urinate;\n- blood in the urine or semen;\n- bone pain.\n\nThese urinary problems often have other, benign causes, but they should be reported to a doctor.\n\n## Screening: a shared decision\nA PSA blood test and a clinical examination may be offered. The benefits and limits of this screening should be discussed with your doctor. The association recently launched a prostate cancer screening operation.'
    ),
    sources: [WHO.cancer, WHO.iarc],
  },
  {
    ...base,
    id: 'r8',
    slug: 'cancer-du-col-de-luterus',
    category: 'cervical',
    date: '2026-11-20',
    cover: { tone: 'rose', icon: 'Flower2' },
    title: t("Le cancer du col de l'utérus", 'سرطان عنق الرحم', 'Cervical cancer'),
    excerpt: t(
      "Un cancer en grande partie évitable grâce à la vaccination contre le HPV et au dépistage.",
      'سرطان يمكن تفاديه إلى حد كبير بفضل التلقيح ضد فيروس الورم الحليمي البشري والكشف المبكر.',
      'A largely preventable cancer thanks to HPV vaccination and screening.'
    ),
    body: t(
      "Le cancer du col de l'utérus est presque toujours dû à une infection persistante par certains papillomavirus humains (HPV). C'est l'un des cancers les plus évitables.\n\n## Deux moyens de prévention efficaces\n- La vaccination contre le HPV, recommandée par l'OMS chez les jeunes filles.\n- Le dépistage régulier (test HPV ou frottis), qui permet de détecter et traiter des lésions avant qu'elles ne deviennent cancéreuses.\n\n## Signes qui doivent amener à consulter\n- Des saignements inhabituels (entre les règles, après les rapports ou après la ménopause).\n- Des pertes inhabituelles.\n- Des douleurs pelviennes.\n\nDemandez à votre médecin ou sage-femme quand et comment vous faire dépister.",
      'يعود سرطان عنق الرحم في أغلب الحالات إلى عدوى مستمرة ببعض أنواع فيروس الورم الحليمي البشري (HPV). وهو من أكثر السرطانات قابلية للتفادي.\n\n## وسيلتان فعّالتان للوقاية\n- التلقيح ضد فيروس الورم الحليمي البشري، الذي توصي به منظمة الصحة العالمية للفتيات.\n- الكشف المنتظم (فحص HPV أو مسحة عنق الرحم) الذي يسمح باكتشاف الآفات ومعالجتها قبل أن تصبح سرطانية.\n\n## علامات تستدعي استشارة الطبيب\n- نزيف غير معتاد (بين فترات الحيض، بعد العلاقة الزوجية أو بعد سن اليأس).\n- إفرازات غير معتادة.\n- آلام في الحوض.\n\nاسألي طبيبك أو القابلة عن موعد الكشف وطريقته.',
      'Cervical cancer is almost always caused by a persistent infection with certain human papillomaviruses (HPV). It is one of the most preventable cancers.\n\n## Two effective means of prevention\n- HPV vaccination, recommended by WHO for girls.\n- Regular screening (HPV test or smear), which detects and treats lesions before they become cancerous.\n\n## Signs that should prompt a visit\n- Unusual bleeding (between periods, after intercourse or after menopause).\n- Unusual discharge.\n- Pelvic pain.\n\nAsk your doctor or midwife when and how to get screened.'
    ),
    sources: [WHO.cervical],
  },
  {
    ...base,
    id: 'r9',
    slug: 'autres-cancers',
    category: 'other',
    date: '2026-11-20',
    cover: { tone: 'violet', icon: 'Layers' },
    title: t('Autres cancers', 'سرطانات أخرى', 'Other cancers'),
    excerpt: t(
      "Cancers de l'enfant, du foie, de l'estomac, de la thyroïde… Où trouver une information fiable.",
      'سرطانات الأطفال، الكبد، المعدة، الغدة الدرقية… أين تجد معلومات موثوقة.',
      'Childhood, liver, stomach, thyroid cancers… Where to find reliable information.'
    ),
    body: t(
      "Il existe plus d'une centaine de types de cancers différents. Chacun a ses particularités, ses facteurs de risque et ses traitements.\n\n## Quelques repères\n- Les cancers de l'enfant sont rares et nécessitent une prise en charge dans des services spécialisés.\n- Certains cancers du foie sont liés aux hépatites B et C, contre lesquelles il existe des moyens de prévention.\n- Certains cancers de l'estomac sont liés à une infection par la bactérie Helicobacter pylori.\n\n## S'informer auprès de sources fiables\nPour toute question sur un cancer particulier, adressez-vous à votre médecin et consultez des sources reconnues comme l'OMS ou le Centre international de recherche sur le cancer (CIRC).\n\nCette rubrique sera enrichie progressivement, après validation par des professionnels de santé.",
      'هناك أكثر من مئة نوع مختلف من السرطان، لكل منها خصوصياته وعوامل خطره وعلاجاته.\n\n## بعض المعالم\n- سرطانات الأطفال نادرة وتتطلب تكفلًا في مصالح متخصصة.\n- ترتبط بعض سرطانات الكبد بالتهاب الكبد الفيروسي ب وج، وتوجد سبل للوقاية منهما.\n- ترتبط بعض سرطانات المعدة بعدوى بكتيريا الملوية البوابية.\n\n## الاستعلام من مصادر موثوقة\nلأي سؤال حول نوع معيّن من السرطان، توجّه إلى طبيبك واطّلع على مصادر معتمدة مثل منظمة الصحة العالمية أو الوكالة الدولية لبحوث السرطان.\n\nسيتم إثراء هذا الركن تدريجيًا بعد مصادقة مهنيي الصحة.',
      'There are more than a hundred different types of cancer, each with its own features, risk factors and treatments.\n\n## A few landmarks\n- Childhood cancers are rare and require care in specialised units.\n- Some liver cancers are linked to hepatitis B and C, which can be prevented.\n- Some stomach cancers are linked to infection with the Helicobacter pylori bacterium.\n\n## Get information from reliable sources\nFor any question about a specific cancer, ask your doctor and consult recognised sources such as WHO or the International Agency for Research on Cancer (IARC).\n\nThis section will be expanded gradually, after review by health professionals.'
    ),
    sources: [WHO.cancer, WHO.iarc],
  },
  {
    ...base,
    id: 'r10',
    slug: 'soutien-psychologique',
    category: 'psychological',
    date: '2026-11-20',
    cover: { tone: 'amber', icon: 'HeartHandshake' },
    featured: true,
    title: t('Le soutien psychologique', 'الدعم النفسي', 'Emotional and psychological support'),
    excerpt: t(
      "Peur, colère, fatigue, isolement… Ce que vous ressentez est normal. En parler aide.",
      'الخوف، الغضب، التعب، العزلة… ما تشعر به أمر طبيعي. والحديث عنه يساعد.',
      'Fear, anger, fatigue, isolation… What you feel is normal. Talking helps.'
    ),
    body: t(
      "L'annonce d'un cancer et les traitements bouleversent la vie du patient et de son entourage. Les émotions ressenties — peur, colère, tristesse, sentiment d'injustice — sont des réactions normales.\n\n## Quelques repères\n- Accordez-vous le droit de ne pas aller bien.\n- Parlez de ce que vous ressentez à une personne de confiance.\n- N'hésitez pas à demander à l'équipe soignante s'il existe un soutien psychologique dans votre établissement.\n- Préservez, autant que possible, des moments de plaisir et de repos.\n\n## Quand demander de l'aide ?\nSi la tristesse, l'angoisse ou les troubles du sommeil persistent et deviennent envahissants, parlez-en à votre médecin.\n\nL'association peut vous écouter et vous aider à identifier les ressources de soutien disponibles.",
      'يقلب الإعلان عن الإصابة بالسرطان والعلاجات حياة المريض ومحيطه. والمشاعر التي تنتابه — الخوف، الغضب، الحزن، الإحساس بالظلم — ردود فعل طبيعية.\n\n## بعض المعالم\n- امنح نفسك الحق في ألا تكون بخير.\n- تحدّث عمّا تشعر به مع شخص تثق به.\n- لا تتردد في سؤال الفريق المعالج عن وجود دعم نفسي في مؤسستك.\n- حافظ قدر الإمكان على لحظات من المتعة والراحة.\n\n## متى أطلب المساعدة؟\nإذا استمر الحزن أو القلق أو اضطرابات النوم وأصبحت تطغى على حياتك، تحدّث مع طبيبك.\n\nيمكن للجمعية أن تصغي إليك وتساعدك على التعرّف على موارد الدعم المتاحة.',
      'A cancer diagnosis and its treatments turn the lives of patients and those close to them upside down. Feelings of fear, anger, sadness or injustice are normal reactions.\n\n## A few tips\n- Allow yourself not to be okay.\n- Talk about how you feel with someone you trust.\n- Ask the care team whether psychological support is available in your facility.\n- Keep, as far as possible, moments of pleasure and rest.\n\n## When to ask for help?\nIf sadness, anxiety or sleep problems persist and become overwhelming, talk to your doctor.\n\nThe association can listen to you and help you identify available support.'
    ),
    sources: [WHO.cancer],
  },
  {
    ...base,
    id: 'r11',
    slug: 'conseils-aux-proches',
    category: 'relatives',
    date: '2026-11-20',
    cover: { tone: 'amber', icon: 'Users' },
    title: t('Conseils aux proches et aidants', 'نصائح للأقارب والمرافقين', 'Advice for relatives and carers'),
    excerpt: t(
      'Accompagner un proche malade est précieux et éprouvant. Quelques conseils pour l’aider… et vous préserver.',
      'مرافقة قريب مريض أمر ثمين ومُرهق. بعض النصائح لمساعدته… وللحفاظ على نفسك.',
      'Supporting a loved one is precious and demanding. Some advice to help them… and look after yourself.'
    ),
    body: t(
      "Les proches jouent un rôle essentiel auprès des personnes malades. Ce rôle peut aussi être lourd à porter.\n\n## Comment aider ?\n- Écouter sans juger, et respecter le rythme de la personne.\n- Proposer une aide concrète : accompagnement aux rendez-vous, courses, repas, garde des enfants.\n- Respecter la confidentialité des informations médicales.\n- Encourager le lien avec l'équipe soignante.\n\n## Prendre soin de soi\n- Accordez-vous des temps de repos.\n- Partagez la charge avec d'autres membres de la famille ou des amis.\n- Parlez de vos difficultés : vous aussi pouvez être soutenu.\n\nL'association est également à l'écoute des familles et des aidants.",
      'يؤدي الأقارب دورًا أساسيًا إلى جانب المرضى، وقد يكون هذا الدور ثقيلًا أيضًا.\n\n## كيف أساعد؟\n- الإصغاء دون إصدار أحكام واحترام وتيرة الشخص.\n- تقديم مساعدة ملموسة: المرافقة إلى المواعيد، التسوق، الوجبات، رعاية الأطفال.\n- احترام سرية المعلومات الطبية.\n- تشجيع التواصل مع الفريق المعالج.\n\n## الاعتناء بنفسك\n- خصّص لنفسك أوقاتًا للراحة.\n- تقاسم العبء مع أفراد آخرين من العائلة أو الأصدقاء.\n- تحدّث عن صعوباتك: أنت أيضًا تستحق الدعم.\n\nالجمعية تصغي كذلك إلى العائلات والمرافقين.',
      'Relatives play an essential role alongside people who are ill. This role can also be heavy to bear.\n\n## How to help?\n- Listen without judging and respect the person’s pace.\n- Offer practical help: going to appointments, shopping, meals, childcare.\n- Respect the confidentiality of medical information.\n- Encourage contact with the care team.\n\n## Look after yourself\n- Take time to rest.\n- Share the load with other family members or friends.\n- Talk about your difficulties: you deserve support too.\n\nThe association also listens to families and carers.'
    ),
    sources: [WHO.cancer],
  },
]

export const externalLinks = [
  { label: t('Organisation mondiale de la Santé – Cancer', 'منظمة الصحة العالمية – السرطان', 'World Health Organization – Cancer'), url: 'https://www.who.int/health-topics/cancer' },
  { label: t('Centre international de recherche sur le cancer (CIRC)', 'الوكالة الدولية لبحوث السرطان', 'International Agency for Research on Cancer (IARC)'), url: 'https://www.iarc.who.int/' },
  { label: t('Union internationale contre le cancer (UICC)', 'الاتحاد الدولي لمكافحة السرطان', 'Union for International Cancer Control (UICC)'), url: 'https://www.uicc.org/' },
  { label: t('Journée mondiale contre le cancer', 'اليوم العالمي لمكافحة السرطان', 'World Cancer Day'), url: 'https://www.worldcancerday.org/' },
]
