// Texte fuer /webinar (Executive Briefing). EN ist die Vorlage; weitere Sprachen (bg, de) kommen als eigene Objekte mit GLEICHEN Schluesseln dazu.
const en = {
  seo: {
    title: 'Executive Briefing: Shadow AI & AI Literacy for Hotels | Peak Care AI Consulting',
    description: 'A focused conversation for hotel operators — where AI is already in your operation, how to bring staff tool usage under management control, and what practical AI governance looks like.',
    ogTitle: 'Executive Briefing: Shadow AI & AI Literacy for Hotels | Peak Care AI Consulting',
    ogDescription: 'Understand where your hotel stands before AI becomes unmanaged. One-to-one AI Readiness Call for hotel owners, GMs and operations leaders.',
  },
  topicBar: 'Executive Briefing · Shadow AI & AI Literacy for Hotels · For hotel operators and hospitality businesses',
  hero: {
    badge: 'Executive Briefing for Hotel Operators',
    h1: 'Shadow AI & AI Literacy for Hotels',
    subtitle: 'Understand where your hotel stands before AI becomes unmanaged',
    intro: 'A focused 30-minute conversation for hotel operators and hospitality businesses. We discuss where AI is already reducing operational pressure, how to bring staff tool usage under management control, and how governance protects guest data, service standards and the integrity of your operation.',
    duration: '30 minutes',
    format: 'Online · One-to-one · in English, German or Bulgarian',
    audience: 'For hotel owners, GMs and operations leaders',
    ctaPrimary: 'Book an AI Readiness Call →',
    ctaSecondary: 'Discuss Shadow AI in your hotel',
  },
  card: {
    title: 'Book an AI Readiness Call',
    meta: '30 minutes · One-to-one · Your operation, your questions',
    questions: [
      'Where is AI already in your hotel — visible and invisible?',
      'Which tools are your staff using without management oversight?',
      'What does practical AI governance look like for your operation?',
      'What is your realistic first step — this month?',
    ],
    cta: 'Book an AI Readiness Call →',
    note: 'No pitch deck. No generic slides. Your operation, your questions.',
  },
  topics: {
    eyebrow: 'Briefing Topics',
    title: 'What we cover',
    items: [
      'Map where AI is already shaping your hotel operations — from revenue management to front office workflows',
      'Understand what shadow AI means in practice and how to bring it under management control',
      'Identify where AI creates real operational value in guest communication, internal processes and team workflows',
      'See what a governance layer looks like in a hotel — practical, proportional and workable',
      'Leave with a clear sense of where your operation should start — and what to do in the first 30 days',
    ],
  },
  whyNow: {
    eyebrow: 'Context',
    title: 'Why this matters now',
    items: [
      'Staff may already be using AI tools independently — without management visibility or any approved framework',
      'Guest communication, revenue management, internal workflows and training are increasingly AI-adjacent across hotel operations',
      'Hotels that define their AI approach now gain efficiency and management control — not just compliance peace of mind',
      'Structured AI introduction creates visible operational improvement within weeks, not months',
    ],
  },
  audience: {
    eyebrow: 'Audience',
    title: 'Who this is for',
    items: [
      { icon: '🏨', label: 'Hotel owners' },
      { icon: '👔', label: 'General managers' },
      { icon: '⚙️', label: 'Operations directors' },
      { icon: '🏢', label: 'Hospitality groups' },
      { icon: '🛎️', label: 'Boutique hotels' },
      { icon: '🏠', label: 'Aparthotels & serviced apartments' },
      { icon: '🤝', label: 'Hospitality consultants' },
      { icon: '🌊', label: 'Resort operators' },
    ],
  },
  host: {
    role: 'Founder, Peak Care AI Consulting',
    credentials: [
      '25 years of international hotel and construction projects',
      'Hotel project development & construction',
      'AI implementation specialist',
      'EU AI Act compliance advisor',
    ],
    title: 'Why this conversation is different',
    paragraphs: [
      'Most AI conversations for hotels are run by tech consultants. This one is run by an operator. The starting point is your operation — front office pressure, guest communication, staff workflows — not a compliance lecture or a tool demo.',
      'With 25 years of international hotel and construction projects, I know what revenue management systems do, how guest communication is handled day to day, and where AI quietly enters hotel operations whether management is aware of it or not.',
      'This is a practical conversation that ends with a clear sense of where to start. EU AI Act context is included as the trust layer — not as the headline.',
    ],
    outcomeTitle: 'After this call, you will know:',
    outcomeText: 'Where AI is already touching your operation, what you can do about it next week, and where governance protects you over the next 12 months.',
  },
  secondCta: {
    title: 'Book an AI Readiness Call',
    text: 'Operations first. Governance second. No hype, no technical overload. Your hotel, your questions.',
    ctaPrimary: 'Book an AI Readiness Call →',
    ctaSecondary: 'Discuss Shadow AI in your hotel',
  },
  nextStep: {
    eyebrow: 'Your next step',
    title: 'A one-to-one conversation about your operation',
    text: 'A free 30-minute initial call about your specific operation — where pressure sits, which AI is already in play, and what a sensible first step would look like for your house. No pitch deck. No slides.',
    cta: 'Request a free initial call →',
    disclaimer: 'This session provides general business and operational guidance and does not constitute legal advice.',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'Is this the right call for independent hotels?',
        a: 'Yes. The briefing is designed specifically for hotel operators and hospitality businesses — independent hotels, boutique properties, small groups and owner-managed houses. Not large chains with dedicated IT or compliance teams.',
      },
      {
        q: 'I\'m not sure if my hotel uses AI. Is this still relevant?',
        a: 'Especially then. Most hotels discover they are already using multiple AI-supported systems within the first 10 minutes of a structured conversation — revenue management, chatbots, review tools, staff scheduling software. The call helps you see what is already there.',
      },
      {
        q: 'How long is the call?',
        a: '30 minutes. Focused, practical and specific to your operation. No generic presentation, no upsell pressure.',
      },
      {
        q: 'Does this call provide legal advice?',
        a: 'No. This session provides general business and operational guidance for hotel leaders. EU AI Act context is included as an operational trust layer, not as legal advice. For legal questions specific to your business, consult a qualified legal advisor.',
      },
      {
        q: 'What should I prepare?',
        a: 'Nothing is required. A short list of the software your hotel uses daily is helpful but not necessary — we will guide you through that process during the call.',
      },
    ],
    questions: 'Questions?',
  },
}

// DE: Lieferung PCAI 02.12.2026 (tools_webinar.de.js). PRUEFEN-Hinweise siehe dort.
const de = {
  seo: {
    title: 'Executive Briefing: Shadow-KI & KI-Kompetenz für Hotels | Peak Care AI Consulting',
    description: 'Ein fokussiertes Gespräch für Hotelbetreiber: wo KI bereits in Ihrem Betrieb steckt, wie Sie die Tool-Nutzung Ihrer Mitarbeitenden unter die Kontrolle des Managements bringen und wie praxistaugliche KI-Governance aussieht.',
    ogTitle: 'Executive Briefing: Shadow-KI & KI-Kompetenz für Hotels | Peak Care AI Consulting',
    ogDescription: 'Verstehen Sie, wo Ihr Hotel steht, bevor KI unkontrolliert genutzt wird. Persönliches KI-Readiness-Gespräch für Hoteleigentümer, General Manager und Betriebsverantwortliche.',
  },
  topicBar: 'Executive Briefing · Shadow-KI & KI-Kompetenz für Hotels · Für Hotelbetreiber und Hospitality-Unternehmen',
  hero: {
    badge: 'Executive Briefing für Hotelbetreiber',
    h1: 'Shadow-KI & KI-Kompetenz für Hotels',
    subtitle: 'Verstehen Sie, wo Ihr Hotel steht, bevor KI unkontrolliert genutzt wird',
    intro: 'Ein fokussiertes 30-minütiges Gespräch für Hotelbetreiber und Hospitality-Unternehmen. Wir besprechen, wo KI bereits operativen Druck reduziert, wie Sie die Tool-Nutzung Ihrer Mitarbeitenden unter die Kontrolle des Managements bringen und wie Governance Gästedaten, Servicestandards und die Integrität Ihres Betriebs schützt.',
    duration: '30 Minuten',
    format: 'Online · Persönlich (1:1) · auf Deutsch, Englisch oder Bulgarisch',
    audience: 'Für Hoteleigentümer, General Manager und Betriebsverantwortliche',
    ctaPrimary: 'KI-Readiness-Gespräch buchen →',
    ctaSecondary: 'Shadow-KI in Ihrem Hotel besprechen',
  },
  card: {
    title: 'KI-Readiness-Gespräch buchen',
    meta: '30 Minuten · Persönlich (1:1) · Ihr Betrieb, Ihre Fragen',
    questions: [
      'Wo steckt KI bereits in Ihrem Hotel, sichtbar und unsichtbar?',
      'Welche Tools nutzen Ihre Mitarbeitenden ohne Aufsicht durch das Management?',
      'Wie sieht praxistaugliche KI-Governance für Ihren Betrieb aus?',
      'Was ist Ihr realistischer erster Schritt, noch in diesem Monat?',
    ],
    cta: 'KI-Readiness-Gespräch buchen →',
    note: 'Keine Verkaufspräsentation. Keine Standardfolien. Ihr Betrieb, Ihre Fragen.',
  },
  topics: {
    eyebrow: 'Themen des Briefings',
    title: 'Was wir besprechen',
    items: [
      'Erfassen, wo KI Ihren Hotelbetrieb bereits prägt, vom Revenue Management bis zu den Abläufen im Front Office',
      'Verstehen, was Shadow-KI in der Praxis bedeutet und wie Sie sie unter die Kontrolle des Managements bringen',
      'Erkennen, wo KI echten operativen Nutzen schafft: in der Gästekommunikation, in internen Prozessen und in den Abläufen Ihres Teams',
      'Sehen, wie eine Governance-Ebene in einem Hotel aussieht: praxisnah, verhältnismäßig und umsetzbar',
      'Mit einer klaren Vorstellung gehen, wo Ihr Betrieb ansetzen sollte und was in den ersten 30 Tagen zu tun ist',
    ],
  },
  whyNow: {
    eyebrow: 'Kontext',
    title: 'Warum das jetzt wichtig ist',
    items: [
      'Mitarbeitende nutzen KI-Tools möglicherweise bereits eigenständig, ohne Sichtbarkeit für das Management und ohne freigegebenen Rahmen',
      'Gästekommunikation, Revenue Management, interne Abläufe und Schulung berühren im gesamten Hotelbetrieb zunehmend KI',
      'Hotels, die ihren Umgang mit KI jetzt festlegen, gewinnen Effizienz und Steuerungsfähigkeit, nicht nur Sicherheit in Compliance-Fragen',
      'Eine strukturierte KI-Einführung schafft sichtbare operative Verbesserungen innerhalb von Wochen, nicht Monaten',
    ],
  },
  audience: {
    eyebrow: 'Zielgruppe',
    title: 'Für wen das Gespräch gedacht ist',
    items: [
      { icon: '🏨', label: 'Hoteleigentümer' },
      { icon: '👔', label: 'General Manager' },
      { icon: '⚙️', label: 'Betriebsdirektoren' },
      { icon: '🏢', label: 'Hotelgruppen' },
      { icon: '🛎️', label: 'Boutique-Hotels' },
      { icon: '🏠', label: 'Aparthotels & Serviced Apartments' },
      { icon: '🤝', label: 'Hotellerie-Berater' },
      { icon: '🌊', label: 'Resort-Betreiber' },
    ],
  },
  host: {
    role: 'Gründer, Peak Care AI Consulting',
    credentials: [
      '25 Jahre internationale Hotel- und Bauprojekte',
      'Hotelprojektentwicklung & Bau',
      'Spezialist für KI-Implementierung',
      'Berater für Compliance nach dem EU AI Act (KI-Verordnung)',
    ],
    title: 'Was dieses Gespräch anders macht',
    paragraphs: [
      'Die meisten KI-Gespräche für Hotels führen Technologieberater. Dieses führt jemand aus dem Betrieb. Ausgangspunkt ist Ihr Betrieb, also der Druck im Front Office, die Gästekommunikation und die Abläufe Ihrer Mitarbeitenden, nicht ein Compliance-Vortrag oder eine Tool-Demo.',
      'Aus 25 Jahren internationaler Hotel- und Bauprojekte weiß ich, was Revenue-Management-Systeme leisten, wie Gästekommunikation im Alltag abläuft und wo KI unbemerkt in den Hotelbetrieb gelangt, ob das Management davon weiß oder nicht.',
      'Es ist ein praxisnahes Gespräch, an dessen Ende Sie klar sehen, wo Sie ansetzen. Der Kontext des EU AI Act ist als Vertrauensebene enthalten, nicht als Hauptthema.',
    ],
    outcomeTitle: 'Nach diesem Gespräch wissen Sie:',
    outcomeText: 'Wo KI Ihren Betrieb bereits berührt, was Sie schon nächste Woche tun können und wo Governance Sie in den nächsten 12 Monaten schützt.',
  },
  secondCta: {
    title: 'KI-Readiness-Gespräch buchen',
    text: 'Erst der Betrieb. Dann die Governance. Kein Hype, keine technische Überfrachtung. Ihr Hotel, Ihre Fragen.',
    ctaPrimary: 'KI-Readiness-Gespräch buchen →',
    ctaSecondary: 'Shadow-KI in Ihrem Hotel besprechen',
  },
  nextStep: {
    eyebrow: 'Ihr nächster Schritt',
    title: 'Ein persönliches Gespräch über Ihren Betrieb',
    text: 'Ein kostenloses 30-minütiges Erstgespräch über Ihren konkreten Betrieb: wo der Druck liegt, welche KI bereits im Einsatz ist und wie ein sinnvoller erster Schritt für Ihr Haus aussehen würde. Keine Verkaufspräsentation. Keine Folien.',
    cta: 'Kostenloses Erstgespräch anfragen →',
    disclaimer: 'Dieses Gespräch bietet allgemeine betriebswirtschaftliche und operative Orientierung und stellt keine Rechtsberatung dar.',
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      {
        q: 'Ist das Gespräch für unabhängige Hotels geeignet?',
        a: 'Ja. Das Briefing richtet sich gezielt an Hotelbetreiber und Hospitality-Unternehmen: unabhängige Hotels, Boutique-Häuser, kleine Gruppen und inhabergeführte Häuser. Nicht an große Ketten mit eigenen IT- oder Compliance-Teams.',
      },
      {
        q: 'Ich weiß nicht, ob mein Hotel KI nutzt. Ist das trotzdem relevant?',
        a: 'Gerade dann. Die meisten Hotels stellen schon in den ersten 10 Minuten eines strukturierten Gesprächs fest, dass sie bereits mehrere KI-gestützte Systeme nutzen: Revenue Management, Chatbots, Bewertungstools, Software für die Dienstplanung. Das Gespräch hilft Ihnen zu sehen, was bereits vorhanden ist.',
      },
      {
        q: 'Wie lange dauert das Gespräch?',
        a: '30 Minuten. Fokussiert, praxisnah und auf Ihren Betrieb bezogen. Keine Standardpräsentation, kein Verkaufsdruck.',
      },
      {
        q: 'Ist das Gespräch eine Rechtsberatung?',
        a: 'Nein. Dieses Gespräch bietet allgemeine betriebswirtschaftliche und operative Orientierung für Hotelverantwortliche. Der Kontext des EU AI Act ist als operative Vertrauensebene enthalten, nicht als Rechtsberatung. Bei rechtlichen Fragen zu Ihrem Unternehmen wenden Sie sich bitte an eine qualifizierte Rechtsberatung.',
      },
      {
        q: 'Was sollte ich vorbereiten?',
        a: 'Nichts ist erforderlich. Eine kurze Liste der Software, die Ihr Hotel täglich nutzt, ist hilfreich, aber nicht nötig. Wir gehen das im Gespräch gemeinsam durch.',
      },
    ],
    questions: 'Fragen?',
  },
}

// BG: Lieferung PCAI 02.12.2026 (tools_webinar.bg.js). Vor Livegang muttersprachliche Pruefung.
const bg = {
  seo: {
    title: 'Брифинг за ръководители: Shadow AI и ИИ грамотност за хотели | Peak Care AI Consulting',
    description: 'Целенасочен разговор за хотелиери: къде ИИ вече присъства във вашата дейност, как да поставите използването на инструменти от служителите под контрола на ръководството и как изглежда практичното управление на ИИ.',
    ogTitle: 'Брифинг за ръководители: Shadow AI и ИИ грамотност за хотели | Peak Care AI Consulting',
    ogDescription: 'Разберете къде стои вашият хотел, преди ИИ да излезе извън контрол. Индивидуален разговор за готовност за ИИ за собственици на хотели, генерални мениджъри и оперативни ръководители.',
  },
  topicBar: 'Брифинг за ръководители · Shadow AI и ИИ грамотност за хотели · За хотелиери и бизнеси в хотелиерството',
  hero: {
    badge: 'Брифинг за ръководители в хотелиерството',
    h1: 'Shadow AI и ИИ грамотност за хотели',
    subtitle: 'Разберете къде стои вашият хотел, преди ИИ да излезе извън контрол',
    intro: 'Целенасочен 30-минутен разговор за хотелиери и бизнеси в хотелиерството. Обсъждаме къде ИИ вече намалява оперативния натиск, как да поставите използването на инструменти от служителите под контрола на ръководството и как управлението на ИИ защитава данните на гостите, стандартите на обслужване и целостта на вашата дейност.',
    duration: '30 минути',
    format: 'Онлайн · Индивидуално · на български, английски или немски',
    audience: 'За собственици на хотели, генерални мениджъри и оперативни ръководители',
    ctaPrimary: 'Запазете разговор за готовност за ИИ →',
    ctaSecondary: 'Обсъдете Shadow AI във вашия хотел',
  },
  card: {
    title: 'Запазете разговор за готовност за ИИ',
    meta: '30 минути · Индивидуално · Вашата дейност, вашите въпроси',
    questions: [
      'Къде вече присъства ИИ във вашия хотел: видимо и невидимо?',
      'Кои инструменти използват служителите ви без надзор от ръководството?',
      'Как изглежда практичното управление на ИИ за вашата дейност?',
      'Каква е реалистичната ви първа стъпка още този месец?',
    ],
    cta: 'Запазете разговор за готовност за ИИ →',
    note: 'Без търговска презентация. Без шаблонни слайдове. Вашата дейност, вашите въпроси.',
  },
  topics: {
    eyebrow: 'Теми на брифинга',
    title: 'Какво обсъждаме',
    items: [
      'Откройте къде ИИ вече влияе върху хотелските ви операции: от управлението на приходите до процесите на рецепцията',
      'Разберете какво означава Shadow AI („скрит ИИ“) на практика и как да го поставите под контрола на ръководството',
      'Определете къде ИИ създава реална оперативна стойност в комуникацията с гостите, вътрешните процеси и работата на екипа',
      'Вижте как изглежда управлението на ИИ в един хотел: практично, съразмерно и изпълнимо',
      'Излезте с ясна представа откъде да започне вашата дейност и какво да направите през първите 30 дни',
    ],
  },
  whyNow: {
    eyebrow: 'Контекст',
    title: 'Защо това е важно сега',
    items: [
      'Служителите може вече да използват ИИ инструменти самостоятелно, без видимост за ръководството и без одобрена рамка',
      'Комуникацията с гостите, управлението на приходите, вътрешните процеси и обучението все по-често се свързват с ИИ във всички хотелски операции',
      'Хотелите, които определят подхода си към ИИ сега, печелят ефективност и управленски контрол, а не само спокойствие по отношение на съответствието',
      'Структурираното въвеждане на ИИ води до видимо оперативно подобрение за седмици, а не за месеци',
    ],
  },
  audience: {
    eyebrow: 'Аудитория',
    title: 'За кого е предназначен',
    items: [
      { icon: '🏨', label: 'Собственици на хотели' },
      { icon: '👔', label: 'Генерални мениджъри' },
      { icon: '⚙️', label: 'Оперативни директори' },
      { icon: '🏢', label: 'Хотелски групи' },
      { icon: '🛎️', label: 'Бутикови хотели' },
      { icon: '🏠', label: 'Апартхотели и обслужвани апартаменти' },
      { icon: '🤝', label: 'Консултанти в хотелиерството' },
      { icon: '🌊', label: 'Оператори на курортни комплекси' },
    ],
  },
  host: {
    role: 'Основател, Peak Care AI Consulting',
    credentials: [
      '25 години международни хотелски и строителни проекти',
      'Развитие и изграждане на хотелски проекти',
      'Специалист по внедряване на ИИ',
      'Консултант по съответствие с Регламента за ИИ на ЕС (EU AI Act)',
    ],
    title: 'С какво този разговор е различен',
    paragraphs: [
      'Повечето разговори за ИИ в хотелите се водят от технологични консултанти. Този се води от човек от практиката. Отправната точка е вашата дейност (натискът на рецепцията, комуникацията с гостите, работните процеси на екипа), а не лекция за съответствие или демонстрация на инструмент.',
      'С 25 години международни хотелски и строителни проекти знам какво правят системите за управление на приходите, как се води комуникацията с гостите всеки ден и къде ИИ тихо навлиза в хотелските операции, независимо дали ръководството знае за това, или не.',
      'Това е практичен разговор, който завършва с ясна представа откъде да започнете. Контекстът на Регламента за ИИ на ЕС е включен като слой на доверие, а не като основна тема.',
    ],
    outcomeTitle: 'След този разговор ще знаете:',
    outcomeText: 'Къде ИИ вече засяга вашата дейност, какво можете да направите още следващата седмица и къде управлението на ИИ ви защитава през следващите 12 месеца.',
  },
  secondCta: {
    title: 'Запазете разговор за готовност за ИИ',
    text: 'Първо операциите. После управлението на ИИ. Без шум, без технологично претоварване. Вашият хотел, вашите въпроси.',
    ctaPrimary: 'Запазете разговор за готовност за ИИ →',
    ctaSecondary: 'Обсъдете Shadow AI във вашия хотел',
  },
  nextStep: {
    eyebrow: 'Вашата следваща стъпка',
    title: 'Индивидуален разговор за вашата дейност',
    text: 'Безплатен 30-минутен разговор за вашата конкретна дейност: къде е натискът, какъв ИИ вече се използва и как би изглеждала разумна първа стъпка за вашия хотел. Без търговска презентация. Без слайдове.',
    cta: 'Заявете безплатен 30-минутен разговор →',
    disclaimer: 'Този разговор предоставя общи бизнес и оперативни насоки и не представлява правен съвет.',
  },
  faq: {
    title: 'Често задавани въпроси',
    items: [
      {
        q: 'Подходящ ли е този разговор за независими хотели?',
        a: 'Да. Брифингът е създаден специално за хотелиери и бизнеси в хотелиерството: независими хотели, бутикови обекти, малки групи и хотели, управлявани от собствениците си. Не е за големи вериги със собствени ИТ екипи или екипи по съответствие.',
      },
      {
        q: 'Не съм сигурен дали хотелът ми използва ИИ. Актуално ли е това за мен?',
        a: 'Особено тогава. Повечето хотели установяват, че вече използват няколко системи с ИИ още в първите 10 минути на един структуриран разговор: управление на приходите, чатботове, инструменти за отзиви, софтуер за графици на персонала. Разговорът ви помага да видите какво вече е налице.',
      },
      {
        q: 'Колко продължава разговорът?',
        a: '30 минути. Целенасочено, практично и конкретно за вашата дейност. Без шаблонна презентация, без натиск за допълнителни продажби.',
      },
      {
        q: 'Предоставя ли този разговор правен съвет?',
        a: 'Не. Този разговор предоставя общи бизнес и оперативни насоки за ръководители на хотели. Контекстът на Регламента за ИИ на ЕС е включен като оперативен слой на доверие, а не като правен съвет. За правни въпроси, свързани конкретно с вашия бизнес, се консултирайте с квалифициран юрист.',
      },
      {
        q: 'Какво трябва да подготвя?',
        a: 'Нищо не е задължително. Кратък списък на софтуера, който хотелът ви използва всеки ден, е полезен, но не е необходим: ще ви преведем през този процес по време на разговора.',
      },
    ],
    questions: 'Въпроси?',
  },
}

export default { en, de, bg }
