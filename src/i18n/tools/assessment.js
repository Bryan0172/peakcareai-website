// Texte fuer /assessment. EN ist die Vorlage; weitere Sprachen (bg, de) kommen als eigene Objekte mit GLEICHEN Schluesseln dazu.
const en = {
  seo: {
    title: 'EU AI Act Hotel Self-Assessment — 5 Minutes | peakcareai.com',
    description: 'Find out in 5 minutes whether your hotel is affected by the EU AI Act. Free self-assessment for Hotel GMs and operations managers.',
  },
  hero: {
    badge: 'Free · 5 Minutes · Instant Result',
    titleLine1: 'EU AI Act Hotel',
    titleHighlight: 'Self-Assessment',
    intro: '5 questions. Find out in 5 minutes which EU AI Act duties apply to your hotel today — AI literacy (Article 4) and, where guests talk to an AI assistant, transparency (Article 50) — and what the priority steps are.',
  },
  progress: {
    question: 'Question {n} of {total}',
    complete: '{pct}% complete',
  },
  nextQuestion: 'Next question →',
  seeResult: 'See my result →',
  questions: [
    {
      id: 'rms',
      text: 'Does your hotel use a revenue management system (RMS)?',
      sub: 'Examples: IDeaS, Duetto, Atomize, Cloudbeds, or similar tools that set or suggest room prices automatically.',
      options: [
        { label: 'Yes, automated pricing', value: 2 },
        { label: 'Yes, but fully manual', value: 1 },
        { label: 'No', value: 0 },
      ],
    },
    {
      id: 'chatbot',
      text: 'Do you use automated guest communication or a chatbot?',
      sub: 'Examples: Asksuite, Quicktext, HiJiffy, automated pre-arrival emails, AI-driven review responses.',
      options: [
        { label: 'Yes, AI-powered', value: 2 },
        { label: 'Yes, rule-based only', value: 1 },
        { label: 'No', value: 0 },
      ],
    },
    {
      id: 'informal',
      text: 'Does your team use AI tools informally — even without official approval?',
      sub: 'Examples: ChatGPT for writing emails, Canva AI for images, Google Translate for guest communication.',
      options: [
        { label: 'Yes, regularly', value: 2 },
        { label: 'Possibly, not sure', value: 1 },
        { label: 'No / we have a policy against it', value: 0 },
      ],
    },
    {
      id: 'docs',
      text: 'Do you have documented records of which AI systems your hotel runs?',
      sub: 'A list of AI-powered tools, what data they process, and what decisions they influence.',
      options: [
        { label: 'No documentation exists', value: 2 },
        { label: 'Partial documentation', value: 1 },
        { label: 'Yes, fully documented', value: 0 },
      ],
    },
    {
      id: 'awareness',
      text: 'How familiar are you with the EU AI Act requirements for hospitality businesses?',
      sub: 'From 2 August 2026, the EU AI Act\'s Article 50 transparency rules apply to guest-facing AI systems used in the EU.',
      options: [
        { label: 'Not familiar at all', value: 2 },
        { label: 'Heard of it, not yet assessed', value: 1 },
        { label: 'We have already assessed our position', value: 0 },
      ],
    },
  ],
  results: {
    high: {
      level: 'High Priority',
      headline: 'Your hotel is actively exposed — a structured review is overdue.',
      body: 'Based on your answers, your property is using multiple AI systems without the governance layer they require. Guest data, staff workflows and service standards are all in scope. A structured assessment will map the exposure and give you a clear, practical starting point.',
      cta: 'Request a confidential conversation',
      ctaSub: 'Hotel Operations & AI Assessment · 90-day roadmap',
      badge: '🔴 High exposure — structured review recommended',
    },
    medium: {
      level: 'Action Required',
      headline: 'You\'re partially exposed — a structured review will clarify your position.',
      body: 'Your hotel has AI systems in place, but the operational picture isn\'t fully mapped yet — specifically where AI touches guest communication, staff workflows or data. A structured assessment will clarify what you\'re running and where to focus first.',
      cta: 'Explore the Hotel Operations & AI Assessment',
      ctaSub: 'Structured assessment · Practical starting point · 90-day roadmap',
      badge: '🟡 Partial exposure — review recommended',
    },
    low: {
      level: 'Good Starting Position',
      headline: 'You\'re in a reasonable position — one confirmation step left.',
      body: 'Your hotel has limited AI exposure and some awareness of the governance requirements. The practical next step is a quick documentation review to confirm your position. This is typically done in a single structured session.',
      cta: 'Read the EU AI Act Guide for Hotels',
      ctaSub: 'Free · Practical · 8 min read',
      badge: '🟢 Lower exposure — confirm your position',
    },
  },
  recommendedNextStep: 'Recommended next step',
  startOver: 'Start over',
  questionsContact: 'Questions?',
  bottomCta: {
    notice: 'Article 50 transparency has applied since 2 August 2026. For providers of certain AI systems that generate synthetic content and were already on the market before 2 August 2026, machine-readable marking is required from 2 December 2026.',
    link: 'Book an AI Readiness Call →',
  },
}

// DE: Lieferung PCAI 02.12.2026 (tools_assessment.de.js). PRUEFEN-Hinweise siehe dort.
const de = {
  seo: {
    title: 'EU AI Act Selbsttest für Hotels — 5 Minuten | peakcareai.com',
    description: 'Finden Sie in 5 Minuten heraus, ob der EU AI Act Ihr Hotel betrifft. Kostenloser Selbsttest für Hoteldirektoren und Betriebsleiter.',
  },
  hero: {
    badge: 'Kostenlos · 5 Minuten · Sofortiges Ergebnis',
    titleLine1: 'EU AI Act für Hotels:',
    titleHighlight: 'Selbsttest',
    intro: '5 Fragen. Finden Sie in 5 Minuten heraus, welche Pflichten aus dem EU AI Act (KI-Verordnung) heute für Ihr Hotel gelten — KI-Kompetenz (Art. 4) und, wo Gäste mit einem KI-Assistenten sprechen, Transparenz (Art. 50) — und welche Schritte Vorrang haben.',
  },
  progress: {
    question: 'Frage {n} von {total}',
    complete: '{pct} % abgeschlossen',
  },
  nextQuestion: 'Nächste Frage →',
  seeResult: 'Zu meinem Ergebnis →',
  questions: [
    {
      id: 'rms',
      text: 'Nutzt Ihr Hotel ein Revenue-Management-System (RMS)?',
      sub: 'Beispiele: IDeaS, Duetto, Atomize, Cloudbeds oder ähnliche Tools, die Zimmerpreise automatisch festlegen oder vorschlagen.',
      options: [
        { label: 'Ja, mit automatisierter Preisgestaltung', value: 2 },
        { label: 'Ja, aber vollständig manuell', value: 1 },
        { label: 'Nein', value: 0 },
      ],
    },
    {
      id: 'chatbot',
      text: 'Nutzen Sie automatisierte Gästekommunikation oder einen Chatbot?',
      sub: 'Beispiele: Asksuite, Quicktext, HiJiffy, automatisierte E-Mails vor der Anreise, KI-gestützte Antworten auf Gästebewertungen.',
      options: [
        { label: 'Ja, KI-gestützt', value: 2 },
        { label: 'Ja, nur regelbasiert', value: 1 },
        { label: 'Nein', value: 0 },
      ],
    },
    {
      id: 'informal',
      text: 'Nutzt Ihr Team KI-Tools informell — auch ohne offizielle Freigabe?',
      sub: 'Beispiele: ChatGPT zum Verfassen von E-Mails, Canva AI für Bilder, Google Translate für die Gästekommunikation.',
      options: [
        { label: 'Ja, regelmäßig', value: 2 },
        { label: 'Möglicherweise, ich bin nicht sicher', value: 1 },
        { label: 'Nein / wir haben eine Regelung dagegen', value: 0 },
      ],
    },
    {
      id: 'docs',
      text: 'Haben Sie dokumentiert, welche KI-Systeme Ihr Hotel einsetzt?',
      sub: 'Eine Liste der KI-gestützten Tools, welche Daten sie verarbeiten und welche Entscheidungen sie beeinflussen.',
      options: [
        { label: 'Es gibt keine Dokumentation', value: 2 },
        { label: 'Teilweise dokumentiert', value: 1 },
        { label: 'Ja, vollständig dokumentiert', value: 0 },
      ],
    },
    {
      id: 'awareness',
      text: 'Wie gut kennen Sie die Anforderungen des EU AI Act an Betriebe der Hotellerie?',
      sub: 'Ab dem 2. August 2026 gelten die Transparenzpflichten nach Art. 50 des EU AI Act für KI-Systeme mit Gästekontakt, die in der EU eingesetzt werden.',
      options: [
        { label: 'Überhaupt nicht', value: 2 },
        { label: 'Davon gehört, aber noch nicht geprüft', value: 1 },
        { label: 'Wir haben unsere Position bereits geprüft', value: 0 },
      ],
    },
  ],
  results: {
    high: {
      level: 'Hohe Priorität',
      headline: 'Ihr Hotel ist konkret betroffen — eine strukturierte Prüfung ist überfällig.',
      body: 'Nach Ihren Antworten setzt Ihr Haus mehrere KI-Systeme ein, ohne die dafür nötige Governance-Ebene. Gästedaten, Mitarbeiter-Workflows und Servicestandards sind gleichermaßen betroffen. Ein strukturiertes Assessment zeigt auf, wo Sie betroffen sind, und gibt Ihnen einen klaren, praktischen Ausgangspunkt.',
      cta: 'Vertrauliches Gespräch anfragen',
      ctaSub: 'Hotel Operations & AI Assessment · 90-Tage-Plan',
      badge: '🔴 Hohe Betroffenheit — strukturierte Prüfung empfohlen',
    },
    medium: {
      level: 'Handlungsbedarf',
      headline: 'Sie sind teilweise betroffen — eine strukturierte Prüfung klärt Ihre Position.',
      body: 'Ihr Hotel setzt KI-Systeme ein, aber das operative Bild ist noch nicht vollständig erfasst — insbesondere, wo KI die Gästekommunikation, Mitarbeiter-Workflows oder Daten berührt. Ein strukturiertes Assessment klärt, was Sie einsetzen und worauf Sie sich zuerst konzentrieren sollten.',
      cta: 'Hotel Operations & AI Assessment ansehen',
      ctaSub: 'Strukturiertes Assessment · Praktischer Ausgangspunkt · 90-Tage-Plan',
      badge: '🟡 Teilweise Betroffenheit — Prüfung empfohlen',
    },
    low: {
      level: 'Gute Ausgangslage',
      headline: 'Sie stehen vergleichsweise gut da — ein Schritt zur Bestätigung bleibt.',
      body: 'Ihr Hotel ist nur begrenzt von KI betroffen, und die Governance-Anforderungen sind Ihnen in Teilen bekannt. Der praktische nächste Schritt ist eine kurze Prüfung der Dokumentation, um Ihre Position zu bestätigen. Das geschieht in der Regel in einer einzigen strukturierten Sitzung.',
      cta: 'Leitfaden zum EU AI Act für Hotels lesen',
      ctaSub: 'Kostenlos · Praxisnah · 8 Minuten Lesezeit',
      badge: '🟢 Geringere Betroffenheit — Position bestätigen',
    },
  },
  recommendedNextStep: 'Empfohlener nächster Schritt',
  startOver: 'Neu starten',
  questionsContact: 'Fragen?',
  bottomCta: {
    notice: 'Die Transparenzpflichten nach Art. 50 gelten seit dem 2. August 2026. Für Anbieter bestimmter KI-Systeme, die synthetische Inhalte erzeugen und bereits vor dem 2. August 2026 auf dem Markt waren, ist die maschinenlesbare Kennzeichnung ab dem 2. Dezember 2026 Pflicht.',
    link: 'KI-Readiness-Gespräch buchen →',
  },
}

// BG: Lieferung PCAI 02.12.2026 (tools_assessment.bg.js). Vor Livegang muttersprachliche Pruefung.
const bg = {
  seo: {
    title: 'Самооценка на хотела по Регламента за ИИ на ЕС — 5 минути | peakcareai.com',
    description: 'Разберете за 5 минути дали Регламентът за ИИ на ЕС засяга вашия хотел. Безплатна самооценка за генерални мениджъри и оперативни мениджъри на хотели.',
  },
  hero: {
    badge: 'Безплатно · 5 минути · Незабавен резултат',
    titleLine1: 'Регламентът за ИИ на ЕС: хотелска',
    titleHighlight: 'самооценка',
    intro: '5 въпроса. Разберете за 5 минути кои задължения по Регламента за ИИ на ЕС се отнасят за вашия хотел днес (ИИ грамотност по член 4 и, когато гостите разговарят с ИИ асистент, прозрачност по член 50) и кои са приоритетните стъпки.',
  },
  progress: {
    question: 'Въпрос {n} от {total}',
    complete: '{pct}% завършено',
  },
  nextQuestion: 'Следващ въпрос →',
  seeResult: 'Вижте резултата си →',
  questions: [
    {
      id: 'rms',
      text: 'Използва ли хотелът ви система за управление на приходите (RMS)?',
      sub: 'Примери: IDeaS, Duetto, Atomize, Cloudbeds или подобни инструменти, които автоматично определят или предлагат цени на стаите.',
      options: [
        { label: 'Да, с автоматично ценообразуване', value: 2 },
        { label: 'Да, но изцяло ръчно', value: 1 },
        { label: 'Не', value: 0 },
      ],
    },
    {
      id: 'chatbot',
      text: 'Използвате ли автоматизирана комуникация с гостите или чатбот?',
      sub: 'Примери: Asksuite, Quicktext, HiJiffy, автоматични имейли преди пристигане, отговори на отзиви, генерирани с ИИ.',
      options: [
        { label: 'Да, с ИИ', value: 2 },
        { label: 'Да, само на базата на правила', value: 1 },
        { label: 'Не', value: 0 },
      ],
    },
    {
      id: 'informal',
      text: 'Използва ли екипът ви ИИ инструменти неформално, дори без официално одобрение?',
      sub: 'Примери: ChatGPT за писане на имейли, Canva AI за изображения, Google Translate за комуникация с гостите.',
      options: [
        { label: 'Да, редовно', value: 2 },
        { label: 'Възможно е, не съм сигурен', value: 1 },
        { label: 'Не / имаме правило, което го забранява', value: 0 },
      ],
    },
    {
      id: 'docs',
      text: 'Имате ли документиран опис на ИИ системите, които използва хотелът ви?',
      sub: 'Списък на инструментите с ИИ, какви данни обработват и върху какви решения влияят.',
      options: [
        { label: 'Няма документация', value: 2 },
        { label: 'Частична документация', value: 1 },
        { label: 'Да, изцяло документирани', value: 0 },
      ],
    },
    {
      id: 'awareness',
      text: 'Доколко познавате изискванията на Регламента за ИИ на ЕС (EU AI Act) към бизнесите в хотелиерството?',
      sub: 'От 2 август 2026 г. правилата за прозрачност по член 50 от Регламента за ИИ на ЕС се прилагат за ИИ системите, които общуват с гости и се използват в ЕС.',
      options: [
        { label: 'Изобщо не го познавам', value: 2 },
        { label: 'Чувал съм за него, но още не сме направили оценка', value: 1 },
        { label: 'Вече сме оценили позицията си', value: 0 },
      ],
    },
  ],
  results: {
    high: {
      level: 'Висок приоритет',
      headline: 'Хотелът ви е реално изложен: структуриран преглед е отдавна наложителен.',
      body: 'Според отговорите ви вашият обект използва няколко ИИ системи без нужния им слой на управление. Засегнати са данните на гостите, работните процеси на персонала и стандартите на обслужване. Структурираният анализ ще очертае излагането и ще ви даде ясна, практична отправна точка.',
      cta: 'Заявете поверителен разговор',
      ctaSub: 'Анализ на хотелските операции и ИИ · план за 90 дни',
      badge: '🔴 Високо излагане: препоръчва се структуриран преглед',
    },
    medium: {
      level: 'Необходими са действия',
      headline: 'Частично сте изложени: структуриран преглед ще изясни позицията ви.',
      body: 'Хотелът ви вече използва ИИ системи, но оперативната картина още не е напълно очертана, по-специално къде ИИ засяга комуникацията с гостите, работните процеси на персонала или данните. Структурираният анализ ще изясни какво използвате и върху какво да се съсредоточите първо.',
      cta: 'Разгледайте анализа на хотелските операции и ИИ',
      ctaSub: 'Структуриран анализ · Практична отправна точка · План за 90 дни',
      badge: '🟡 Частично излагане: препоръчва се преглед',
    },
    low: {
      level: 'Добра начална позиция',
      headline: 'Позицията ви е разумна: остава една стъпка за потвърждение.',
      body: 'Хотелът ви има ограничено излагане на ИИ и известна осведоменост за изискванията за управление на ИИ. Практичната следваща стъпка е кратък преглед на документацията, за да потвърдите позицията си. Обикновено това става в една структурирана сесия.',
      cta: 'Прочетете ръководството за Регламента за ИИ на ЕС за хотели',
      ctaSub: 'Безплатно · Практично · 8 минути четене',
      badge: '🟢 По-ниско излагане: потвърдете позицията си',
    },
  },
  recommendedNextStep: 'Препоръчителна следваща стъпка',
  startOver: 'Започнете отначало',
  questionsContact: 'Въпроси?',
  bottomCta: {
    notice: 'Изискванията за прозрачност по член 50 се прилагат от 2 август 2026 г. За доставчиците на определени ИИ системи, които генерират синтетично съдържание и са били на пазара преди 2 август 2026 г., машинночетимото маркиране е задължително от 2 декември 2026 г.',
    link: 'Запазете разговор за готовност за ИИ →',
  },
}

export default { en, de, bg }
