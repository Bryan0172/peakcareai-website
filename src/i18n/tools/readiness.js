// Texte fuer /hotel-ai-readiness-check. EN ist die Vorlage; weitere Sprachen (bg, de) kommen als eigene Objekte mit GLEICHEN Schluesseln dazu.
const en = {
  seo: {
    title: 'Hotel Operations & AI Assessment for Independent Hotels | Peak Care AI Consulting',
    description: 'Peak Care AI Consulting maps operational pain points, existing tools, shadow-AI exposure and realistic AI potential for independent hotels and small groups. Includes a 90-day plan.',
    ogTitle: 'Hotel Operations & AI Assessment for Independent Hotels | Peak Care AI Consulting',
    ogDescription: 'Structured AI readiness check for independent hotels and small hotel groups — tool inventory, EU AI Act compliance risk, operational efficiency, 90-day roadmap.',
  },

  jsonLd: {
    serviceName: 'Hotel Operations & AI Assessment',
    serviceDescription: 'Structured operations and AI assessment for independent hotels and small hotel groups. Includes AI tool inventory, EU AI Act compliance risk score, operational efficiency score, automation potential assessment, and a 90-day implementation roadmap.',
    audienceType: 'Hotel owners, General Managers, Operations Managers',
    faq: [
      {
        q: 'What is a Hotel AI Readiness Check?',
        a: 'A Hotel AI Readiness Check is a structured assessment of a hotel\'s current AI and technology usage, operational processes, and EU AI Act compliance status. It produces: a complete AI tool inventory, a compliance risk score (GDPR and EU AI Act), an operational efficiency score, an automation potential assessment, and a 90-day implementation roadmap. It is designed for independent hotels and small hotel groups without a dedicated IT or compliance team.',
      },
      {
        q: 'Is the Hotel AI Readiness Check a legal or data protection consultation?',
        a: 'No. The check does not replace legal or data protection advice. It helps hotel operators systematically identify AI usage, operational gaps, and compliance risks — and prepares concrete next steps for implementation. For hotels that identify high-risk AI usage or receive a regulatory inquiry, legal review is recommended as a separate step.',
      },
      {
        q: 'Does a hotel need to be using AI already to benefit from an AI Readiness Check?',
        a: 'No. The check works equally well for hotels already using AI tools and for hotels planning their first steps. Hotels not yet using AI typically find that staff are using tools informally (shadow AI) and that significant operational automation potential has not yet been captured. Both starting points benefit from the structured assessment.',
      },
      {
        q: 'Does a hotel need an IT department to complete the AI Readiness Check?',
        a: 'No. The check is designed specifically for hotels without a dedicated AI, IT, or compliance team — independent properties, boutique hotels, and small groups where the GM or Operations Manager handles technology decisions. The assessment is based on conversations, questionnaires, tool lists, and process documentation, not technical access.',
      },
      {
        q: 'Are PMS integrations required for the Hotel AI Readiness Check?',
        a: 'Not for an initial check. The analysis works on the basis of a questionnaire, structured interviews, tool lists, process information and available documentation. No technical integration with your PMS or other systems is required.',
      },
      {
        q: 'What happens after the Hotel AI Readiness Check?',
        a: 'The check produces a written management report with scores, prioritised measures, and a 90-day roadmap. On request, Peak Care AI Consulting can support the implementation of prioritised measures: tool selection, EU AI Act documentation, staff training, and the development of internal AI policies. The 90-day roadmap is designed to be actionable without ongoing external support.',
      },
      {
        q: 'What does a Hotel AI Readiness Check cost?',
        a: 'The Hotel Operations & AI Assessment is scoped individually per hotel and offered as a tailored quote on request. It includes an initial 30-minute conversation, a digital questionnaire, 3–5 days of analysis by Peak Care AI Consulting, a written management report with six scored components, and a 60-minute results presentation. Book an initial free 30-minute call to discuss whether the check fits your hotel\'s current situation.',
      },
    ],
  },

  hero: {
    eyebrow: 'Hotel Operations & AI Assessment',
    titleLine1: 'Start with your operation.',
    titleHighlight: 'AI follows from there.',
    intro: 'The Hotel Operations & AI Assessment maps where pressure sits in your operation, which AI is already in play, and where AI can realistically help — for independent hotels and small groups, with a clear 90-day plan to start.',
    tags: [
      'Independent hotels',
      'Boutique & business hotels',
      'Holiday hotels',
      'Small hotel groups (2–10 properties)',
      'DACH, Bulgaria & the Balkans',
    ],
    ctaPrimary: 'Request a free initial call',
    ctaSecondary: 'See what\'s included',
  },

  problem: {
    eyebrow: 'The Status Quo',
    title: 'Most hotels are already using AI — but very few are managing it.',
    intro: 'Staff are testing ChatGPT. PMS and revenue systems are gaining AI features. Guest communication is being automated. Reviews are analysed with AI assistance. Yet in most independent hotels, clear rules, accountability, documentation and a realistic overview of risks and benefits are missing.',
    items: [
      { icon: '⚠️', text: 'AI use without internal policies or guidelines' },
      { icon: '🔒', text: 'Uncertainty around GDPR and EU AI Act obligations' },
      { icon: '🗂️', text: 'Tool fragmentation across PMS, channel manager, revenue, reviews and communication' },
      { icon: '📉', text: 'Operational bottlenecks caused by staffing and process gaps' },
      { icon: '🔍', text: 'No clear view of actual automation potential' },
      { icon: '❓', text: 'No structured prioritisation for technology investments' },
    ],
  },

  solution: {
    eyebrow: 'The Check',
    title: 'Structure for your AI introduction — not another abstract report.',
    p1: 'Peak Care AI Consulting analyses your current system landscape, AI usage, core hotel processes and potential compliance risks. The result is not a theoretical assessment, but a concrete management report: scores, quick wins and a 90-day action plan.',
    p2: 'Designed for hotel operators who run without a dedicated AI, IT or compliance department — and who need practical guidance, not generic consulting.',
    scores: [
      { label: 'AI Compliance Risk Score', color: 'border-amber-400 bg-amber-50', text: 'GDPR · EU AI Act · Transparency' },
      { label: 'Operational Efficiency Score', color: 'border-blue-400 bg-blue-50', text: 'Housekeeping · Front Office · Maintenance' },
      { label: 'Automation Potential Score', color: 'border-emerald-400 bg-emerald-50', text: 'Quick wins · Realistic priorities' },
      { label: '90-Day Roadmap', color: 'border-gold-400 bg-gold-400/10', text: 'Steps · Owners · Timeline' },
    ],
  },

  deliverables: {
    eyebrow: 'Scope of the Check',
    title: 'What you receive.',
    subtitle: 'Six structured output components — each designed for independent hotel operations without specialist in-house expertise.',
    // Reihenfolge muss zu DELIVERABLE_ICONS in der Seite passen.
    items: [
      {
        number: '01',
        title: 'AI & Tool Inventory',
        text: 'Structured overview of all systems in use, AI-enabled functions and relevant data flows across your hotel operations.',
      },
      {
        number: '02',
        title: 'AI Compliance Risk Score',
        text: 'Assessment of GDPR, EU AI Act and transparency risks based on your current AI usage and data handling practices.',
      },
      {
        number: '03',
        title: 'Operational Efficiency Score',
        text: 'Evaluation of typical process gaps in Housekeeping, Maintenance, Front Office, guest communication and staff onboarding.',
      },
      {
        number: '04',
        title: 'Automation Potential Score',
        text: 'Prioritised assessment of realistic AI and automation opportunities — ranked by impact, feasibility and implementation effort.',
      },
      {
        number: '05',
        title: 'Documents & Measures Package',
        text: 'Recommendations for internal AI policies, staff training, tool approvals and transparency documentation for guests and staff.',
      },
      {
        number: '06',
        title: '90-Day Roadmap',
        text: 'Concrete implementation plan with priorities, responsibilities and quick wins — designed for hotels without a dedicated IT or compliance department.',
      },
    ],
  },

  process: {
    eyebrow: 'Process',
    title: 'How the check works.',
    subtitle: 'Five clear steps — from the initial conversation to the results presentation.',
    steps: [
      {
        step: '01',
        title: 'Initial Conversation',
        duration: '30 min',
        text: 'We understand your hotel type, system landscape and current challenges. No preparation required.',
      },
      {
        step: '02',
        title: 'Digital Questionnaire',
        duration: 'Self-service',
        text: 'Structured capture of tools, processes, AI usage patterns and potential risk areas.',
      },
      {
        step: '03',
        title: 'Analysis by Peak Care AI Consulting',
        duration: '3–5 days',
        text: 'We assess potentials, compliance risks and operational bottlenecks based on your specific situation.',
      },
      {
        step: '04',
        title: 'Management Report',
        duration: 'Written',
        text: 'Scores, prioritised measures and the 90-day roadmap — structured for management decision-making.',
      },
      {
        step: '05',
        title: 'Results Presentation',
        duration: '60 min',
        text: 'We walk through the findings, explain the recommendations and define concrete next steps together.',
      },
    ],
    cta: 'Request a free initial call',
  },

  target: {
    eyebrow: 'For Which Hotels',
    title: 'The check is built for hotels without a specialist in-house team.',
    intro: 'The Hotel Operations & AI Assessment is particularly suited to hotels that want to introduce or improve AI usage — but do not have a dedicated AI, IT or compliance function in-house.',
    fitLabel: 'A good fit for:',
    fitItems: [
      'Single properties with 30–150 rooms',
      'Boutique hotels',
      'Business hotels',
      'Holiday hotels',
      'Family-run hotels',
      'Small hotel groups with 2–10 properties',
    ],
    lessLabel: 'Less suited for:',
    lessItems: [
      'Very small guesthouses with no digital systems',
      'Large hotel chains with dedicated IT and legal departments',
      'Businesses with no current need for digitalisation',
    ],
    unsureLabel: 'Not sure if this applies to you?',
    unsureText: 'An initial 30-minute conversation is enough to determine whether the check is the right starting point for your hotel.',
    unsureCta: 'Request a free initial call →',
  },

  whyNow: {
    eyebrow: 'Why Now',
    title: 'AI is already in your hotel — the question is whether you\'re managing it.',
    p1: 'AI is entering PMS, revenue management, guest communication, marketing, review analysis and internal processes. At the same time, data protection requirements, EU AI Act obligations, staff training needs and tool governance are creating new demands.',
    p2: 'Hotels that create structure now avoid operating blind, reduce compliance risks and use AI more purposefully. Those that wait are managing the consequences of unstructured AI adoption — without knowing it.',
    literacyTitle: 'AI literacy — EU AI Act Article 4',
    literacyText: 'Article 4 requires providers and deployers of AI systems to take measures to support the development of AI literacy among their staff and other persons using AI systems on their behalf, taking account of their experience and the context of use. Documenting these measures is recommended.',
    gdprTitle: 'GDPR Exposure Today',
    gdprText: 'Processing guest or employee data with external AI tools without a documented legal basis can be a GDPR violation.',
    efficiencyTitle: 'Operational Efficiency',
    efficiencyText: 'Staff shortages, process gaps and rising guest expectations make structured AI use a competitive advantage — not a luxury.',
  },

  results: {
    eyebrow: 'What You Gain',
    title: 'After the check, you know exactly what to do.',
    items: [
      'Which AI applications are genuinely useful for your hotel',
      'Which compliance risks need short-term attention',
      'Which processes are first candidates for automation',
      'Which tools your operation actually needs',
      'Which internal rules your team requires',
      'Which measures have priority in the next 90 days',
    ],
    reportLabel: 'Management Report',
    reportTitleLine1: 'Clear answers.',
    reportTitleLine2: 'Concrete actions.',
    reportText: 'Not a slide deck full of recommendations. A structured report with scores, priorities and a 90-day plan designed for hotel management — not for AI specialists.',
  },

  pilot: {
    badge: 'Pilot Offer',
    titleLine1: 'Hotel Operations & AI Assessment',
    titleHighlight: 'for selected pilot hotels.',
    intro: 'For the initial validation phase, Peak Care AI Consulting offers the Hotel Operations & AI Assessment to a limited number of independent hotels at a reduced pilot price.',
    pricingLabel: 'Pilot pricing',
    pricingValue: 'On request',
    scopeNote: 'Final scope depends on hotel size, number of properties and complexity of system landscape. Clarified in the initial conversation.',
    ctaPrimary: 'Request a Pilot Spot',
    ctaSecondary: 'Ask a question →',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Common questions.',
    items: [
      {
        q: 'Is the check a legal or data protection consultation?',
        a: 'No. The check does not replace legal or data protection advice. It helps hotel operators systematically identify AI usage, processes and risks — and prepares concrete next steps for implementation.',
      },
      {
        q: 'Do we need to be using AI already?',
        a: 'No. The check works equally well for hotels already using AI tools and for hotels planning their first steps. Both starting points have value.',
      },
      {
        q: 'Do we need an IT department?',
        a: 'No. The check is designed specifically for hotels without a dedicated AI, IT or compliance team. That is precisely the situation it is built for.',
      },
      {
        q: 'Are PMS integrations required for the check?',
        a: 'Not for an initial check. The analysis works on the basis of a questionnaire, interviews, tool lists, process information and available documentation.',
      },
      {
        q: 'What happens after the check?',
        a: 'On request, Peak Care AI Consulting can support the implementation of prioritised measures, tool selection, staff training and the development of internal AI policies.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'Get Started',
    titleLine1: 'Make your hotel AI-ready —',
    titleHighlight: 'with structure, not guesswork.',
    text: 'One free initial call is enough to determine whether the Hotel Operations & AI Assessment is the right starting point for your house.',
    ctaPrimary: 'Request a free initial call',
    ctaSecondary: 'Take the 5-min self-assessment →',
  },
}

// DE: Lieferung PCAI 02.12.2026 (tools_readiness.de.js). PRUEFEN-Hinweise siehe dort.
const de = {
  seo: {
    title: 'Hotel Operations & AI Assessment für unabhängige Hotels | Peak Care AI Consulting',
    description: 'Peak Care AI Consulting erfasst für unabhängige Hotels und kleine Gruppen operative Engpässe, bestehende Tools, Risiken durch Shadow-KI und das realistische KI-Potenzial. Mit 90-Tage-Plan.',
    ogTitle: 'Hotel Operations & AI Assessment für unabhängige Hotels | Peak Care AI Consulting',
    ogDescription: 'Strukturierter KI-Check für unabhängige Hotels und kleine Hotelgruppen: Tool-Inventar, Compliance-Risiko nach EU AI Act, operative Effizienz, 90-Tage-Fahrplan.',
  },

  jsonLd: {
    serviceName: 'Hotel Operations & AI Assessment',
    serviceDescription: 'Strukturierte Analyse von Betrieb und KI für unabhängige Hotels und kleine Hotelgruppen. Mit KI-Tool-Inventar, Compliance-Risiko-Score nach EU AI Act, Score für operative Effizienz, Bewertung des Automatisierungspotenzials und 90-Tage-Umsetzungsfahrplan.',
    audienceType: 'Hoteleigentümer, General Manager, Operations Manager',
    faq: [
      {
        q: 'Was ist ein KI-Check für Hotels?',
        a: 'Ein KI-Check für Hotels (Hotel AI Readiness Check) ist eine strukturierte Bewertung der aktuellen KI- und Technologienutzung eines Hotels, seiner betrieblichen Abläufe und seines Compliance-Stands nach dem EU AI Act. Das Ergebnis: ein vollständiges KI-Tool-Inventar, ein Compliance-Risiko-Score (DSGVO und EU AI Act), ein Score für operative Effizienz, eine Bewertung des Automatisierungspotenzials und ein 90-Tage-Umsetzungsfahrplan. Er ist für unabhängige Hotels und kleine Hotelgruppen ohne eigenes IT- oder Compliance-Team gedacht.',
      },
      {
        q: 'Ist der KI-Check für Hotels eine Rechts- oder Datenschutzberatung?',
        a: 'Nein. Der Check ersetzt keine Rechts- oder Datenschutzberatung. Er hilft Hotelbetreibern, KI-Nutzung, betriebliche Lücken und Compliance-Risiken systematisch zu erkennen. Und er bereitet konkrete nächste Schritte für die Umsetzung vor. Stellt ein Hotel eine KI-Nutzung mit hohem Risiko fest oder erhält es eine Anfrage einer Aufsichtsbehörde, empfehlen wir eine rechtliche Prüfung als eigenen Schritt.',
      },
      {
        q: 'Muss ein Hotel bereits KI nutzen, um vom KI-Check zu profitieren?',
        a: 'Nein. Der Check eignet sich für Hotels, die schon KI-Tools nutzen, ebenso wie für Hotels, die ihre ersten Schritte planen. Hotels ohne KI stellen meist fest, dass Mitarbeitende bereits informell Tools nutzen (Shadow-KI) und dass erhebliches Automatisierungspotenzial im Betrieb noch ungenutzt ist. Beide Ausgangslagen profitieren von der strukturierten Bewertung.',
      },
      {
        q: 'Braucht ein Hotel eine IT-Abteilung für den KI-Check?',
        a: 'Nein. Der Check ist eigens für Hotels ohne eigenes KI-, IT- oder Compliance-Team gedacht: unabhängige Häuser, Boutique-Hotels und kleine Gruppen, in denen General Manager oder Operations Manager über Technik entscheiden. Grundlage sind Gespräche, Fragebögen, Tool-Listen und Prozessunterlagen, kein technischer Zugriff.',
      },
      {
        q: 'Sind PMS-Anbindungen für den KI-Check für Hotels nötig?',
        a: 'Für einen ersten Check nicht. Die Analyse stützt sich auf einen Fragebogen, strukturierte Interviews, Tool-Listen, Prozessinformationen und vorhandene Unterlagen. Eine technische Anbindung an Ihr PMS oder andere Systeme ist nicht nötig.',
      },
      {
        q: 'Was passiert nach dem KI-Check für Hotels?',
        a: 'Der Check endet mit einem schriftlichen Managementbericht mit Scores, priorisierten Maßnahmen und einem 90-Tage-Fahrplan. Auf Wunsch unterstützt Peak Care AI Consulting bei der Umsetzung priorisierter Maßnahmen: Tool-Auswahl, Dokumentation nach EU AI Act, Schulung der Mitarbeitenden und Erarbeitung interner KI-Richtlinien. Der 90-Tage-Fahrplan ist so angelegt, dass er ohne laufende externe Begleitung umsetzbar ist.',
      },
      {
        q: 'Was kostet ein KI-Check für Hotels?',
        a: 'Das Hotel Operations & AI Assessment wird für jedes Hotel einzeln zugeschnitten und als individuelles Angebot auf Anfrage erstellt. Es umfasst ein 30-minütiges Erstgespräch, einen digitalen Fragebogen, 3–5 Tage Analyse durch Peak Care AI Consulting, einen schriftlichen Managementbericht mit sechs bewerteten Bausteinen und eine 60-minütige Ergebnispräsentation. Buchen Sie ein kostenloses 30-minütiges Erstgespräch. Darin klären wir, ob der Check zur aktuellen Lage Ihres Hotels passt.',
      },
    ],
  },

  hero: {
    eyebrow: 'Hotel Operations & AI Assessment',
    titleLine1: 'Beginnen Sie mit Ihrem Betrieb.',
    titleHighlight: 'Die KI folgt daraus.',
    intro: 'Das Hotel Operations & AI Assessment zeigt, wo in Ihrem Betrieb der Druck liegt, welche KI bereits im Einsatz ist und wo KI realistisch helfen kann. Für unabhängige Hotels und kleine Gruppen, mit einem klaren 90-Tage-Plan für den Start.',
    tags: [
      'Unabhängige Hotels',
      'Boutique- und Businesshotels',
      'Ferienhotels',
      'Kleine Hotelgruppen (2–10 Häuser)',
      'DACH, Bulgarien und Balkan',
    ],
    ctaPrimary: 'Kostenloses Erstgespräch anfragen',
    ctaSecondary: 'Leistungsumfang ansehen',
  },

  problem: {
    eyebrow: 'Die Ausgangslage',
    title: 'Die meisten Hotels nutzen bereits KI. Kaum eines steuert sie.',
    intro: 'Mitarbeitende testen ChatGPT. PMS und Revenue-Systeme erhalten KI-Funktionen. Die Gästekommunikation wird automatisiert. Bewertungen werden mit KI-Unterstützung ausgewertet. Doch in den meisten unabhängigen Hotels fehlen klare Regeln, Zuständigkeiten, Dokumentation und ein realistischer Überblick über Risiken und Nutzen.',
    items: [
      { icon: '⚠️', text: 'KI-Nutzung ohne interne Richtlinien oder Vorgaben' },
      { icon: '🔒', text: 'Unsicherheit bei den Pflichten aus DSGVO und EU AI Act (KI-Verordnung)' },
      { icon: '🗂️', text: 'Zersplitterte Tools: PMS, Channel Manager, Revenue, Bewertungen und Kommunikation' },
      { icon: '📉', text: 'Operative Engpässe durch Personalmangel und Lücken in den Abläufen' },
      { icon: '🔍', text: 'Kein klares Bild vom tatsächlichen Automatisierungspotenzial' },
      { icon: '❓', text: 'Keine strukturierte Priorisierung von Technikinvestitionen' },
    ],
  },

  solution: {
    eyebrow: 'Der Check',
    title: 'Struktur für Ihre KI-Einführung. Kein weiterer abstrakter Bericht.',
    p1: 'Peak Care AI Consulting analysiert Ihre aktuelle Systemlandschaft, Ihre KI-Nutzung, die zentralen Hotelprozesse und mögliche Compliance-Risiken. Das Ergebnis ist keine theoretische Bewertung, sondern ein konkreter Managementbericht: Scores, schnelle Erfolge und ein 90-Tage-Maßnahmenplan.',
    p2: 'Gedacht für Hotelbetreiber ohne eigene KI-, IT- oder Compliance-Abteilung, die praktische Orientierung brauchen statt allgemeiner Beratung.',
    scores: [
      { label: 'KI-Compliance-Risiko-Score', color: 'border-amber-400 bg-amber-50', text: 'DSGVO · EU AI Act · Transparenz' },
      { label: 'Score für operative Effizienz', color: 'border-blue-400 bg-blue-50', text: 'Housekeeping · Front Office · Technik' },
      { label: 'Score für Automatisierungspotenzial', color: 'border-emerald-400 bg-emerald-50', text: 'Schnelle Erfolge · Realistische Prioritäten' },
      { label: '90-Tage-Fahrplan', color: 'border-gold-400 bg-gold-400/10', text: 'Schritte · Zuständige · Zeitplan' },
    ],
  },

  deliverables: {
    eyebrow: 'Umfang des Checks',
    title: 'Was Sie erhalten.',
    subtitle: 'Sechs strukturierte Ergebnisbausteine. Jeder ist für unabhängige Hotels ohne eigene Fachleute im Haus angelegt.',
    // Reihenfolge muss zu DELIVERABLE_ICONS in der Seite passen.
    items: [
      {
        number: '01',
        title: 'KI- und Tool-Inventar',
        text: 'Strukturierter Überblick über alle eingesetzten Systeme, KI-Funktionen und relevanten Datenflüsse in Ihrem Hotelbetrieb.',
      },
      {
        number: '02',
        title: 'KI-Compliance-Risiko-Score',
        text: 'Bewertung der Risiken bei DSGVO, EU AI Act und Transparenz auf Basis Ihrer aktuellen KI-Nutzung und Ihres Umgangs mit Daten.',
      },
      {
        number: '03',
        title: 'Score für operative Effizienz',
        text: 'Bewertung typischer Prozesslücken in Housekeeping, Technik, Front Office, Gästekommunikation und Einarbeitung neuer Mitarbeitender.',
      },
      {
        number: '04',
        title: 'Score für Automatisierungspotenzial',
        text: 'Priorisierte Bewertung realistischer Möglichkeiten für KI und Automatisierung, geordnet nach Wirkung, Machbarkeit und Umsetzungsaufwand.',
      },
      {
        number: '05',
        title: 'Dokumenten- und Maßnahmenpaket',
        text: 'Empfehlungen für interne KI-Richtlinien, Schulung der Mitarbeitenden, Freigabe von Tools und Transparenzhinweise für Gäste und Mitarbeitende.',
      },
      {
        number: '06',
        title: '90-Tage-Fahrplan',
        text: 'Konkreter Umsetzungsplan mit Prioritäten, Zuständigkeiten und schnellen Erfolgen. Angelegt für Hotels ohne eigene IT- oder Compliance-Abteilung.',
      },
    ],
  },

  process: {
    eyebrow: 'Ablauf',
    title: 'So läuft der Check ab.',
    subtitle: 'Fünf klare Schritte: vom Erstgespräch bis zur Ergebnispräsentation.',
    steps: [
      {
        step: '01',
        title: 'Erstgespräch',
        duration: '30 Min.',
        text: 'Wir lernen Ihren Hoteltyp, Ihre Systemlandschaft und Ihre aktuellen Herausforderungen kennen. Keine Vorbereitung nötig.',
      },
      {
        step: '02',
        title: 'Digitaler Fragebogen',
        duration: 'Eigenständig',
        text: 'Strukturierte Erfassung von Tools, Abläufen, KI-Nutzung und möglichen Risikobereichen.',
      },
      {
        step: '03',
        title: 'Analyse durch Peak Care AI Consulting',
        duration: '3–5 Tage',
        text: 'Wir bewerten Potenziale, Compliance-Risiken und operative Engpässe anhand Ihrer konkreten Situation.',
      },
      {
        step: '04',
        title: 'Managementbericht',
        duration: 'Schriftlich',
        text: 'Scores, priorisierte Maßnahmen und der 90-Tage-Fahrplan, aufbereitet für Entscheidungen der Geschäftsführung.',
      },
      {
        step: '05',
        title: 'Ergebnispräsentation',
        duration: '60 Min.',
        text: 'Wir gehen die Ergebnisse gemeinsam durch, erläutern die Empfehlungen und legen konkrete nächste Schritte fest.',
      },
    ],
    cta: 'Kostenloses Erstgespräch anfragen',
  },

  target: {
    eyebrow: 'Für welche Hotels',
    title: 'Der Check ist für Hotels ohne eigenes Fachteam gemacht.',
    intro: 'Das Hotel Operations & AI Assessment eignet sich besonders für Hotels, die KI einführen oder besser nutzen möchten, aber keine eigene KI-, IT- oder Compliance-Funktion im Haus haben.',
    fitLabel: 'Gut geeignet für:',
    fitItems: [
      'Einzelhäuser mit 30–150 Zimmern',
      'Boutique-Hotels',
      'Businesshotels',
      'Ferienhotels',
      'Familiengeführte Hotels',
      'Kleine Hotelgruppen mit 2–10 Häusern',
    ],
    lessLabel: 'Weniger geeignet für:',
    lessItems: [
      'Sehr kleine Pensionen ohne digitale Systeme',
      'Große Hotelketten mit eigener IT- und Rechtsabteilung',
      'Betriebe ohne aktuellen Digitalisierungsbedarf',
    ],
    unsureLabel: 'Unsicher, ob das auf Sie zutrifft?',
    unsureText: 'Ein erstes 30-minütiges Gespräch genügt, um zu klären, ob der Check der richtige Einstieg für Ihr Hotel ist.',
    unsureCta: 'Kostenloses Erstgespräch anfragen →',
  },

  whyNow: {
    eyebrow: 'Warum jetzt',
    title: 'KI ist schon in Ihrem Hotel. Die Frage ist, ob Sie sie steuern.',
    p1: 'KI hält Einzug in PMS, Revenue Management, Gästekommunikation, Marketing, Bewertungsanalyse und interne Abläufe. Zugleich entstehen neue Anforderungen: Datenschutz, Pflichten aus dem EU AI Act, Schulungsbedarf der Mitarbeitenden und die Steuerung der eingesetzten Tools.',
    p2: 'Hotels, die jetzt Struktur schaffen, arbeiten nicht im Blindflug, senken Compliance-Risiken und setzen KI gezielter ein. Wer abwartet, trägt die Folgen einer ungesteuerten KI-Einführung, ohne es zu wissen.',
    literacyTitle: 'KI-Kompetenz: Artikel 4 EU AI Act',
    literacyText: 'Artikel 4 verpflichtet Anbieter und Betreiber von KI-Systemen, Maßnahmen zu ergreifen, die die KI-Kompetenz ihres Personals und anderer Personen fördern, die in ihrem Auftrag KI-Systeme nutzen. Dabei sind deren Erfahrung und der Einsatzkontext zu berücksichtigen. Es empfiehlt sich, diese Maßnahmen zu dokumentieren.',
    gdprTitle: 'DSGVO-Risiko schon heute',
    gdprText: 'Wer Daten von Gästen oder Mitarbeitenden ohne dokumentierte Rechtsgrundlage mit externen KI-Tools verarbeitet, kann gegen die DSGVO verstoßen.',
    efficiencyTitle: 'Operative Effizienz',
    efficiencyText: 'Personalmangel, Prozesslücken und steigende Gästeerwartungen machen strukturierte KI-Nutzung zum Wettbewerbsvorteil. Sie ist kein Luxus.',
  },

  results: {
    eyebrow: 'Ihr Nutzen',
    title: 'Nach dem Check wissen Sie genau, was zu tun ist.',
    items: [
      'Welche KI-Anwendungen für Ihr Hotel wirklich sinnvoll sind',
      'Welche Compliance-Risiken kurzfristig Aufmerksamkeit brauchen',
      'Welche Abläufe sich zuerst für Automatisierung anbieten',
      'Welche Tools Ihr Betrieb tatsächlich braucht',
      'Welche internen Regeln Ihr Team benötigt',
      'Welche Maßnahmen in den nächsten 90 Tagen Vorrang haben',
    ],
    reportLabel: 'Managementbericht',
    reportTitleLine1: 'Klare Antworten.',
    reportTitleLine2: 'Konkrete Maßnahmen.',
    reportText: 'Keine Foliensammlung voller Empfehlungen. Ein strukturierter Bericht mit Scores, Prioritäten und 90-Tage-Plan, gemacht für die Hotelleitung, nicht für KI-Fachleute.',
  },

  pilot: {
    badge: 'Pilotangebot',
    titleLine1: 'Hotel Operations & AI Assessment',
    titleHighlight: 'für ausgewählte Pilothotels.',
    intro: 'In der ersten Validierungsphase bietet Peak Care AI Consulting das Hotel Operations & AI Assessment einer begrenzten Zahl unabhängiger Hotels zu einem reduzierten Pilotpreis an.',
    pricingLabel: 'Pilotpreis',
    pricingValue: 'Auf Anfrage',
    scopeNote: 'Der genaue Umfang hängt von Hotelgröße, Zahl der Häuser und Komplexität der Systemlandschaft ab. Wir klären ihn im Erstgespräch.',
    ctaPrimary: 'Pilotplatz anfragen',
    ctaSecondary: 'Frage stellen →',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Häufige Fragen.',
    items: [
      {
        q: 'Ist der Check eine Rechts- oder Datenschutzberatung?',
        a: 'Nein. Der Check ersetzt keine Rechts- oder Datenschutzberatung. Er hilft Hotelbetreibern, KI-Nutzung, Abläufe und Risiken systematisch zu erkennen. Und er bereitet konkrete nächste Schritte für die Umsetzung vor.',
      },
      {
        q: 'Müssen wir bereits KI nutzen?',
        a: 'Nein. Der Check eignet sich für Hotels, die schon KI-Tools nutzen, ebenso wie für Hotels, die ihre ersten Schritte planen. Beide Ausgangslagen haben ihren Wert.',
      },
      {
        q: 'Brauchen wir eine IT-Abteilung?',
        a: 'Nein. Der Check ist eigens für Hotels ohne eigenes KI-, IT- oder Compliance-Team gedacht. Genau für diese Situation ist er gemacht.',
      },
      {
        q: 'Sind PMS-Anbindungen für den Check nötig?',
        a: 'Für einen ersten Check nicht. Die Analyse stützt sich auf einen Fragebogen, Interviews, Tool-Listen, Prozessinformationen und vorhandene Unterlagen.',
      },
      {
        q: 'Was passiert nach dem Check?',
        a: 'Auf Wunsch unterstützt Peak Care AI Consulting bei der Umsetzung priorisierter Maßnahmen, bei der Tool-Auswahl, bei der Schulung der Mitarbeitenden und bei der Erarbeitung interner KI-Richtlinien.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'Jetzt starten',
    titleLine1: 'Machen Sie Ihr Hotel bereit für KI —',
    titleHighlight: 'mit Struktur statt Rätselraten.',
    text: 'Ein kostenloses Erstgespräch genügt, um zu klären, ob das Hotel Operations & AI Assessment der richtige Einstieg für Ihr Haus ist.',
    ctaPrimary: 'Kostenloses Erstgespräch anfragen',
    ctaSecondary: 'Zur 5-Minuten-Selbsteinschätzung →',
  },
}

// BG: Lieferung PCAI 02.12.2026 (tools_readiness.bg.js). Vor Livegang muttersprachliche Pruefung.
const bg = {
  seo: {
    title: 'Анализ на хотелските операции и ИИ за независими хотели | Peak Care AI Consulting',
    description: 'Peak Care AI Consulting анализира оперативните проблеми, съществуващите инструменти, риска от Shadow AI („скрит ИИ“) и реалистичния потенциал на ИИ за независими хотели и малки хотелски групи. Включва 90-дневен план.',
    ogTitle: 'Анализ на хотелските операции и ИИ за независими хотели | Peak Care AI Consulting',
    ogDescription: 'Структуриран анализ на готовността за ИИ за независими хотели и малки хотелски групи: опис на инструментите, риск за съответствие с Регламента за ИИ на ЕС (EU AI Act), оперативна ефективност, 90-дневна пътна карта.',
  },

  jsonLd: {
    serviceName: 'Анализ на хотелските операции и ИИ',
    serviceDescription: 'Структуриран анализ на операциите и ИИ за независими хотели и малки хотелски групи. Включва опис на ИИ инструментите, оценка на риска за съответствие с Регламента за ИИ на ЕС, оценка на оперативната ефективност, оценка на потенциала за автоматизация и 90-дневна пътна карта за внедряване.',
    audienceType: 'Собственици на хотели, генерални мениджъри, оперативни мениджъри',
    faq: [
      {
        q: 'Какво представлява ИИ анализът за хотели?',
        a: 'ИИ анализът за хотели (Hotel AI Readiness Check) е структурирана оценка на текущото използване на ИИ и технологии в хотела, на оперативните процеси и на състоянието на съответствие с Регламента за ИИ на ЕС. Резултатът включва: пълен опис на ИИ инструментите, оценка на риска за съответствие (GDPR и Регламента за ИИ на ЕС), оценка на оперативната ефективност, оценка на потенциала за автоматизация и 90-дневна пътна карта за внедряване. Създаден е за независими хотели и малки хотелски групи без собствен екип за ИТ или съответствие.',
      },
      {
        q: 'ИИ анализът за хотели правна консултация или консултация по защита на данните ли е?',
        a: 'Не. Анализът не замества правна консултация или консултация по защита на данните. Той помага на хотелиерите систематично да установят използването на ИИ, оперативните пропуски и рисковете за съответствие и подготвя конкретни следващи стъпки за внедряване. За хотели, които установят високорисково използване на ИИ или получат запитване от надзорен орган, се препоръчва правна проверка като отделна стъпка.',
      },
      {
        q: 'Трябва ли хотелът вече да използва ИИ, за да има полза от ИИ анализа?',
        a: 'Не. Анализът е еднакво подходящ за хотели, които вече използват ИИ инструменти, и за хотели, които планират първите си стъпки. Хотелите, които още не използват ИИ, обикновено установяват, че служителите неформално ползват инструменти (Shadow AI) и че значителен потенциал за оперативна автоматизация още не е използван. И двете отправни точки печелят от структурираната оценка.',
      },
      {
        q: 'Нужен ли е на хотела ИТ отдел, за да премине през ИИ анализа?',
        a: 'Не. Анализът е създаден специално за хотели без собствен екип за ИИ, ИТ или съответствие: независими обекти, бутикови хотели и малки групи, в които генералният мениджър или оперативният мениджър взема решенията за технологиите. Оценката се основава на разговори, въпросници, списъци с инструменти и документация на процесите, а не на технически достъп.',
      },
      {
        q: 'Необходими ли са интеграции с PMS за ИИ анализа за хотели?',
        a: 'Не и за първоначален анализ. Анализът се основава на въпросник, структурирани интервюта, списъци с инструменти, информация за процесите и наличната документация. Не е необходима техническа интеграция с вашата PMS или други системи.',
      },
      {
        q: 'Какво следва след ИИ анализа за хотели?',
        a: 'Анализът завършва с писмен доклад за ръководството с оценки, приоритизирани мерки и 90-дневна пътна карта. При желание Peak Care AI Consulting може да подкрепи внедряването на приоритетните мерки: избор на инструменти, документация по Регламента за ИИ на ЕС, обучение на служителите и разработване на вътрешни правила за ИИ. 90-дневната пътна карта е създадена така, че да може да се изпълни без постоянна външна подкрепа.',
      },
      {
        q: 'Колко струва ИИ анализът за хотели?',
        a: 'Обхватът на Анализа на хотелските операции и ИИ се определя индивидуално за всеки хотел и се предлага като индивидуална оферта при запитване. Той включва първоначален разговор от 30 минути, дигитален въпросник, 3–5 дни анализ от Peak Care AI Consulting, писмен доклад за ръководството с шест оценени компонента и 60-минутно представяне на резултатите. Запазете първоначален безплатен разговор от 30 минути, за да обсъдим дали анализът отговаря на текущата ситуация на вашия хотел.',
      },
    ],
  },

  hero: {
    eyebrow: 'Анализ на хотелските операции и ИИ',
    titleLine1: 'Започнете от операциите си.',
    titleHighlight: 'ИИ идва след това.',
    intro: 'Анализът на хотелските операции и ИИ показва къде е натискът във вашите операции, какъв ИИ вече се използва и къде ИИ реалистично може да помогне. За независими хотели и малки групи, с ясен 90-дневен план за старт.',
    tags: [
      'Независими хотели',
      'Бутикови и бизнес хотели',
      'Ваканционни хотели',
      'Малки хотелски групи (2–10 обекта)',
      'Германия, Австрия, Швейцария, България и Балканите',
    ],
    ctaPrimary: 'Заявете безплатен 30-минутен разговор',
    ctaSecondary: 'Вижте какво включва',
  },

  problem: {
    eyebrow: 'Сегашното положение',
    title: 'Повечето хотели вече използват ИИ, но много малко го управляват.',
    intro: 'Служителите изпробват ChatGPT. PMS и системите за управление на приходите получават функции с ИИ. Комуникацията с гостите се автоматизира. Отзивите се анализират с помощта на ИИ. И въпреки това в повечето независими хотели липсват ясни правила, отговорности, документация и реалистичен преглед на рисковете и ползите.',
    items: [
      { icon: '⚠️', text: 'Използване на ИИ без вътрешни правила или насоки' },
      { icon: '🔒', text: 'Несигурност относно задълженията по GDPR и Регламента за ИИ на ЕС' },
      { icon: '🗂️', text: 'Разпокъсани инструменти: PMS, channel manager, приходи, отзиви и комуникация' },
      { icon: '📉', text: 'Оперативни тесни места заради недостиг на персонал и пропуски в процесите' },
      { icon: '🔍', text: 'Няма ясна представа за реалния потенциал за автоматизация' },
      { icon: '❓', text: 'Няма структурирано приоритизиране на инвестициите в технологии' },
    ],
  },

  solution: {
    eyebrow: 'Анализът',
    title: 'Структура за въвеждането на ИИ, а не поредният абстрактен доклад.',
    p1: 'Peak Care AI Consulting анализира сегашните ви системи, използването на ИИ, основните хотелски процеси и възможните рискове за съответствие. Резултатът не е теоретична оценка, а конкретен доклад за ръководството: оценки, бързи резултати и 90-дневен план за действие.',
    p2: 'Създаден за хотелиери, които работят без собствен отдел за ИИ, ИТ или съответствие и имат нужда от практически насоки, а не от общо консултиране.',
    scores: [
      { label: 'Оценка на риска за съответствие при ИИ', color: 'border-amber-400 bg-amber-50', text: 'GDPR · Регламент за ИИ на ЕС · Прозрачност' },
      { label: 'Оценка на оперативната ефективност', color: 'border-blue-400 bg-blue-50', text: 'Хаускийпинг · Рецепция · Поддръжка' },
      { label: 'Оценка на потенциала за автоматизация', color: 'border-emerald-400 bg-emerald-50', text: 'Бързи резултати · Реалистични приоритети' },
      { label: '90-дневна пътна карта', color: 'border-gold-400 bg-gold-400/10', text: 'Стъпки · Отговорници · График' },
    ],
  },

  deliverables: {
    eyebrow: 'Обхват на анализа',
    title: 'Какво получавате.',
    subtitle: 'Шест структурирани резултата, всеки създаден за операциите на независими хотели без специализирани вътрешни експерти.',
    // Reihenfolge muss zu DELIVERABLE_ICONS in der Seite passen.
    items: [
      {
        number: '01',
        title: 'Опис на ИИ и инструментите',
        text: 'Структуриран преглед на всички използвани системи, функциите с ИИ и съответните потоци от данни в операциите на вашия хотел.',
      },
      {
        number: '02',
        title: 'Оценка на риска за съответствие при ИИ',
        text: 'Оценка на рисковете по GDPR, Регламента за ИИ на ЕС (EU AI Act) и прозрачността въз основа на сегашното използване на ИИ и практиките ви при работа с данни.',
      },
      {
        number: '03',
        title: 'Оценка на оперативната ефективност',
        text: 'Оценка на типичните пропуски в процесите в хаускийпинга, поддръжката, рецепцията, комуникацията с гостите и въвеждането на нови служители.',
      },
      {
        number: '04',
        title: 'Оценка на потенциала за автоматизация',
        text: 'Приоритизирана оценка на реалистичните възможности за ИИ и автоматизация, подредени по ефект, осъществимост и усилие за внедряване.',
      },
      {
        number: '05',
        title: 'Пакет документи и мерки',
        text: 'Препоръки за вътрешни правила за ИИ, обучение на служителите, одобряване на инструменти и документация за прозрачност към гостите и служителите.',
      },
      {
        number: '06',
        title: '90-дневна пътна карта',
        text: 'Конкретен план за внедряване с приоритети, отговорности и бързи резултати, създаден за хотели без собствен ИТ отдел или отдел за съответствие.',
      },
    ],
  },

  process: {
    eyebrow: 'Процес',
    title: 'Как протича анализът.',
    subtitle: 'Пет ясни стъпки: от първоначалния разговор до представянето на резултатите.',
    steps: [
      {
        step: '01',
        title: 'Първоначален разговор',
        duration: '30 мин.',
        text: 'Разбираме типа на вашия хотел, системите ви и текущите предизвикателства. Не е нужна подготовка.',
      },
      {
        step: '02',
        title: 'Дигитален въпросник',
        duration: 'Самостоятелно',
        text: 'Структурирано събиране на информация за инструментите, процесите, начина на използване на ИИ и възможните рискови области.',
      },
      {
        step: '03',
        title: 'Анализ от Peak Care AI Consulting',
        duration: '3–5 дни',
        text: 'Оценяваме потенциала, рисковете за съответствие и оперативните тесни места според конкретната ви ситуация.',
      },
      {
        step: '04',
        title: 'Доклад за ръководството',
        duration: 'Писмено',
        text: 'Оценки, приоритизирани мерки и 90-дневната пътна карта, структурирани за вземане на решения от ръководството.',
      },
      {
        step: '05',
        title: 'Представяне на резултатите',
        duration: '60 мин.',
        text: 'Преминаваме заедно през констатациите, обясняваме препоръките и определяме конкретни следващи стъпки.',
      },
    ],
    cta: 'Заявете безплатен 30-минутен разговор',
  },

  target: {
    eyebrow: 'За кои хотели',
    title: 'Анализът е създаден за хотели без специализиран вътрешен екип.',
    intro: 'Анализът на хотелските операции и ИИ е особено подходящ за хотели, които искат да въведат или подобрят използването на ИИ, но нямат собствена функция за ИИ, ИТ или съответствие.',
    fitLabel: 'Подходящ за:',
    fitItems: [
      'Самостоятелни обекти с 30–150 стаи',
      'Бутикови хотели',
      'Бизнес хотели',
      'Ваканционни хотели',
      'Семейни хотели',
      'Малки хотелски групи с 2–10 обекта',
    ],
    lessLabel: 'По-малко подходящ за:',
    lessItems: [
      'Много малки къщи за гости без дигитални системи',
      'Големи хотелски вериги със собствени ИТ и правни отдели',
      'Обекти без текуща нужда от дигитализация',
    ],
    unsureLabel: 'Не сте сигурни дали това се отнася за вас?',
    unsureText: 'Един първоначален разговор от 30 минути е достатъчен, за да се прецени дали анализът е правилната отправна точка за вашия хотел.',
    unsureCta: 'Заявете безплатен 30-минутен разговор →',
  },

  whyNow: {
    eyebrow: 'Защо сега',
    title: 'ИИ вече е във вашия хотел. Въпросът е дали го управлявате.',
    p1: 'ИИ навлиза в PMS, управлението на приходите, комуникацията с гостите, маркетинга, анализа на отзивите и вътрешните процеси. В същото време изискванията за защита на данните, задълженията по Регламента за ИИ на ЕС, нуждата от обучение на служителите и управлението на инструментите поставят нови изисквания.',
    p2: 'Хотелите, които създадат структура сега, избягват работата на сляпо, намаляват рисковете за съответствие и използват ИИ по-целенасочено. Тези, които чакат, се справят с последствията от неструктурираното въвеждане на ИИ, без да го знаят.',
    literacyTitle: 'ИИ грамотност: член 4 от Регламента за ИИ на ЕС',
    literacyText: 'Член 4 изисква доставчиците и внедрителите на системи с ИИ да предприемат мерки за развиване на ИИ грамотност у своя персонал и у други лица, които използват системи с ИИ от тяхно име, като се отчитат техният опит и контекстът на използване. Препоръчително е тези мерки да се документират.',
    gdprTitle: 'Рискове по GDPR още днес',
    gdprText: 'Обработването на данни на гости или служители с външни ИИ инструменти без документирано правно основание може да е нарушение на GDPR.',
    efficiencyTitle: 'Оперативна ефективност',
    efficiencyText: 'Недостигът на персонал, пропуските в процесите и растящите очаквания на гостите превръщат структурираното използване на ИИ в конкурентно предимство, а не в лукс.',
  },

  results: {
    eyebrow: 'Какво печелите',
    title: 'След анализа знаете точно какво да направите.',
    items: [
      'Кои приложения на ИИ са наистина полезни за вашия хотел',
      'Кои рискове за съответствие изискват внимание в кратък срок',
      'Кои процеси са първи кандидати за автоматизация',
      'Кои инструменти са наистина нужни на вашите операции',
      'Какви вътрешни правила са нужни на вашия екип',
      'Кои мерки са приоритетни през следващите 90 дни',
    ],
    reportLabel: 'Доклад за ръководството',
    reportTitleLine1: 'Ясни отговори.',
    reportTitleLine2: 'Конкретни действия.',
    reportText: 'Не презентация, пълна с препоръки. Структуриран доклад с оценки, приоритети и 90-дневен план, създаден за ръководството на хотела, а не за специалисти по ИИ.',
  },

  pilot: {
    badge: 'Пилотна оферта',
    titleLine1: 'Анализ на хотелските операции и ИИ',
    titleHighlight: 'за избрани пилотни хотели.',
    intro: 'За началната фаза на валидиране Peak Care AI Consulting предлага Анализа на хотелските операции и ИИ на ограничен брой независими хотели на намалена пилотна цена.',
    pricingLabel: 'Пилотна цена',
    pricingValue: 'При запитване',
    scopeNote: 'Окончателният обхват зависи от размера на хотела, броя на обектите и сложността на системите. Изяснява се в първоначалния разговор.',
    ctaPrimary: 'Заявете пилотно място',
    ctaSecondary: 'Задайте въпрос →',
  },

  faq: {
    eyebrow: 'Въпроси и отговори',
    title: 'Често задавани въпроси.',
    items: [
      {
        q: 'Анализът правна консултация или консултация по защита на данните ли е?',
        a: 'Не. Анализът не замества правна консултация или консултация по защита на данните. Той помага на хотелиерите систематично да установят използването на ИИ, процесите и рисковете и подготвя конкретни следващи стъпки за внедряване.',
      },
      {
        q: 'Трябва ли вече да използваме ИИ?',
        a: 'Не. Анализът е еднакво подходящ за хотели, които вече използват ИИ инструменти, и за хотели, които планират първите си стъпки. И двете отправни точки имат стойност.',
      },
      {
        q: 'Нужен ли ни е ИТ отдел?',
        a: 'Не. Анализът е създаден специално за хотели без собствен екип за ИИ, ИТ или съответствие. Точно за тази ситуация е предназначен.',
      },
      {
        q: 'Необходими ли са интеграции с PMS за анализа?',
        a: 'Не и за първоначален анализ. Анализът се основава на въпросник, интервюта, списъци с инструменти, информация за процесите и наличната документация.',
      },
      {
        q: 'Какво следва след анализа?',
        a: 'При желание Peak Care AI Consulting може да подкрепи внедряването на приоритетните мерки, избора на инструменти, обучението на служителите и разработването на вътрешни правила за ИИ.',
      },
    ],
  },

  finalCta: {
    eyebrow: 'Започнете',
    titleLine1: 'Подгответе хотела си за ИИ —',
    titleHighlight: 'със структура, а не с догадки.',
    text: 'Един безплатен разговор е достатъчен, за да се прецени дали Анализът на хотелските операции и ИИ е правилната отправна точка за вашия хотел.',
    ctaPrimary: 'Заявете безплатен 30-минутен разговор',
    ctaSecondary: 'Направете 5-минутната самооценка →',
  },
}

export default { en, de, bg }
