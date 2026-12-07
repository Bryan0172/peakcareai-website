// Texte fuer /ai-offer-assistant-hotels. EN ist die Vorlage; weitere Sprachen (bg, de) kommen als eigene Objekte mit GLEICHEN Schluesseln dazu.
const en = {
  seo: {
    title: 'AI Offer Assistant for Hotels — Group, Corporate & Event Inquiries | Peak Care AI Consulting',
    description: 'Peak Care AI Consulting\'s AI Offer Assistant helps hotel reservations and sales teams handle group bookings, corporate requests and event inquiries faster and more consistently. 30-day pilot · Human team in control.',
  },
  schema: {
    serviceName: 'AI Offer Assistant for Hotels',
    serviceDescription: 'A structured AI-supported workflow that helps hotel reservations, sales and guest relations teams handle group inquiries, corporate requests, event packages and special guest offers faster and more consistently — while keeping the human team in control.',
    audienceType: 'Hotel General Managers, Hotel Owners, Reservations Managers, Sales Teams, Front Office Managers',
  },
  cta: {
    bookPilot: 'Book a Pilot Call',
    requestReview: 'Request an AI Workflow Review →',
  },
  hero: {
    eyebrow: 'AI Offer Assistant · Peak Care AI Consulting',
    titleLine1: 'Every inquiry answered.',
    titleHighlight: 'In minutes, not hours.',
    intro: 'Hotels lose time and revenue when group requests, corporate inquiries and event packages are handled manually, inconsistently and too slowly. The AI Offer Assistant structures every inquiry, prepares the first draft and keeps your team in control — without adding headcount.',
    tags: ['Operations first. AI follows.', 'Human team in control', '30-day pilot', 'No annual contract'],
  },
  problem: {
    eyebrow: 'The Problem',
    title: 'Manual inquiry handling costs more than time.',
    intro: 'For most independent hotels, every group booking, corporate request or event inquiry is handled differently — depending on who picks it up, when it arrives and how busy the team is that day. The result is slow responses, inconsistent offers and follow-ups that never happen.',
    items: [
      { icon: '📩', text: 'Group and corporate inquiries arrive without the information needed to prepare a proper offer.' },
      { icon: '⏱️', text: 'Reservations and sales teams spend disproportionate time on first-response drafts that repeat the same logic every time.' },
      { icon: '🔄', text: 'Offers go out in different formats, tones and levels of detail depending on who responds.' },
      { icon: '📉', text: 'Follow-ups fall through when inquiries are not tracked or handed over consistently.' },
      { icon: '❓', text: 'Missing information is discovered late — after the first response has already been sent.' },
      { icon: '🕐', text: 'Inquiries received outside office hours wait until the next morning with no interim acknowledgement.' },
    ],
  },
  whoFor: {
    eyebrow: 'Who It Is For',
    title: 'Built for hotels that handle recurring commercial inquiries.',
    intro: 'The AI Offer Assistant is suited to hotels where group, corporate, event and individual guest requests arrive regularly — and where response quality and speed directly affect revenue.',
    items: [
      'Independent hotels with active group, corporate or event business',
      'Boutique hotels handling individual guest service proposals',
      'Small hotel groups where sales and reservations share inboxes',
      'Hotel owners and GMs who review offers before they go out',
      'Front office, reservations and sales teams handling recurring inquiry types',
      'Hotels that want to improve response time without adding headcount',
    ],
    pilotCoversLabel: 'What the pilot covers',
    pilotFacts: [
      { label: 'Scope', value: 'One workflow, up to 2 inquiry types' },
      { label: 'Duration', value: '30 days' },
      { label: 'Setup', value: '1 structured session' },
      { label: 'Review points', value: '2 (mid-pilot + close-out)' },
      { label: 'KPI report', value: 'Included' },
      { label: 'Contract required', value: 'No annual contract' },
    ],
  },
  whatItDoes: {
    eyebrow: 'How It Works',
    title: 'What the AI Offer Assistant does.',
    subtitle: 'Six steps — from inquiry arrival to team-approved response. Every step supports your team. No step replaces them.',
    steps: [
      {
        number: '01',
        title: 'Captures inquiry context',
        text: 'Structures the incoming request: type, size, dates, budget signals, special requirements — in a consistent format every time.',
      },
      {
        number: '02',
        title: 'Identifies missing information',
        text: 'Flags what is needed before an offer can be prepared — so your team asks the right questions in the first response, not the second.',
      },
      {
        number: '03',
        title: 'Prepares structured response drafts',
        text: 'Generates a first-draft response in your hotel\'s tone and format. The human team reviews and approves before anything goes out.',
      },
      {
        number: '04',
        title: 'Organises offer logic and internal handover',
        text: 'Prepares the relevant context — rate logic, availability, package options, special conditions — for the team member who takes it from there.',
      },
      {
        number: '05',
        title: 'Structures follow-up',
        text: 'Creates follow-up prompts and reminder logic so open inquiries do not fall through between shifts or team members.',
      },
      {
        number: '06',
        title: 'Human team remains in control',
        text: 'No offer is sent automatically. Every draft goes to a designated team member for review and approval. The AI prepares. The team decides.',
      },
    ],
  },
  workflows: {
    eyebrow: 'Example Workflows',
    title: 'Four inquiry types. See how it changes.',
    subtitle: 'Click any scenario to see the before/after workflow for your team.',
    hide: 'Hide workflow',
    show: 'See how it works',
    withoutLabel: 'Without the assistant',
    withLabel: 'With the assistant',
    items: [
      {
        type: 'Group Booking Inquiry',
        scenario: '25 rooms · 3 nights · corporate travel manager · September',
        before: 'Inquiry arrives at 20:47. First response the next morning — 11+ hours later. Missing: catering requirements, rooming list format, billing instructions.',
        after: 'Structured intake at 20:48. Draft with correct room block, breakfast options, meeting room availability and deposit conditions ready for team approval at 08:00. Response out by 08:20.',
        tags: ['Reservations', 'Sales', 'Groups'],
      },
      {
        type: 'Corporate Account Request',
        scenario: 'Preferred rate · 80+ nights/year · Vienna-based consultancy · flexible cancellation required',
        before: 'Sales manager handles it between other tasks. Offer goes out three days later. No follow-up when the client does not respond.',
        after: 'Inquiry classified as high-value at intake. Draft corporate rate proposal with flex conditions, breakfast terms and loyalty handling ready within the hour. Follow-up reminder set for day 4.',
        tags: ['Sales', 'Corporate', 'Revenue'],
      },
      {
        type: 'Event & Seminar Package',
        scenario: '60 pax · 2-day seminar · full board · AV equipment · October',
        before: 'Event coordinator spends 90 minutes building the offer from scratch. Package rates pulled from memory. Catering briefing added as an afterthought.',
        after: 'Intake captures: pax count, setup preference, F&B requirement, AV checklist, arrival/departure logistics. Draft includes room proposal, delegate day rate, catering options and room block. Coordinator reviews in 10 minutes.',
        tags: ['Events', 'F&B', 'Sales'],
      },
      {
        type: 'Long-Stay & Wellness Package',
        scenario: 'Individual guest · 3-week stay · spa access · dietary requirements · special room preference',
        before: 'Front office handles it ad hoc. No consistent structure. Rate calculation varies by who picks it up. Spa is informed separately, sometimes late.',
        after: 'Intake captures all relevant details. Draft includes: rate proposal, spa package options, dietary flag to F&B, room preference note. Guest relations receives full context. One-click review and send.',
        tags: ['Front Office', 'Guest Relations', 'Spa'],
      },
    ],
  },
  deliverables: {
    eyebrow: 'What You Receive',
    title: 'Six structured outputs.',
    subtitle: 'The pilot delivers a configured workflow — not a report. Everything your team needs to operate the AI Offer Assistant from day one.',
    items: [
      { title: 'Workflow review', text: 'Map of your recurring inquiry types, current response process and where time and consistency are lost.' },
      { title: 'Inquiry structure framework', text: 'Standardised intake logic for each inquiry type — what information to capture, in what order.' },
      { title: 'Prompt and assistant logic', text: 'The AI workflow configured for your hotel: tone, brand standards, relevant offer categories and decision rules.' },
      { title: 'Offer-response framework', text: 'Draft templates for each inquiry type — in your tone, with your hotel\'s standard conditions and offer logic.' },
      { title: 'Follow-up structure', text: 'Defined follow-up timing, reminders and handover logic so open inquiries are tracked until closed.' },
      { title: 'Pilot implementation plan', text: '30-day rollout structure: setup week, live operation, mid-pilot review and KPI assessment.' },
    ],
  },
  pilot: {
    badge: 'Pilot Offer',
    titleLine1: 'AI Offer Assistant for Hotels.',
    titleHighlight: '30-day pilot. One defined workflow.',
    intro: 'The pilot validates the AI Offer Assistant in your hotel — with one clearly defined workflow covering up to two jointly defined inquiry types. You see measurable results within the first two weeks. If it works, you expand. If not, you stop. No lock-in.',
    investmentLabel: 'Pilot investment',
    investmentValue: 'On request',
    investmentNote: 'Scoped to your hotel; credited if a larger implementation follows.',
    items: [
      '30-day structured pilot',
      'One defined workflow, up to two inquiry types',
      'Setup session + 2 review calls included',
      'KPI report at close-out',
      'No annual contract required',
    ],
  },
  why: {
    eyebrow: 'Why Peak Care AI Consulting',
    title: 'Built on hospitality operations. Not on generic automation.',
    intro: 'The difference between a generic AI workflow tool and the AI Offer Assistant is operational understanding. We know how reservations, sales and guest relations work in a hotel — before we configure any AI.',
    items: [
      {
        title: 'Hotel operations background — not generic tech consulting',
        text: 'We understand how reservations, sales and guest relations actually work in a hotel. The AI Offer Assistant is built on that understanding — not on generic automation templates.',
      },
      {
        title: 'Operations first. AI follows.',
        text: 'We map your inquiry workflow before configuring any AI. The assistant adapts to your operation — not the other way around.',
      },
      {
        title: 'Shadow AI awareness built in',
        text: 'We design the workflow so your team uses the assistant within a clear structure — no parallel individual use, no uncontrolled AI output entering guest communication.',
      },
      {
        title: 'EU AI Act and AI literacy context',
        text: 'The AI Offer Assistant is designed with EU AI Act Article 4 requirements in mind: your team understands what the AI does and where human judgement applies.',
      },
      {
        title: 'No generic agency approach',
        text: 'One clear workflow. One hotel. Configured specifically for your inquiry types, your tone and your team — not deployed off a standard template.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Common questions.',
    items: [
      {
        q: 'Does the AI Offer Assistant create final hotel offers automatically?',
        a: 'No. The assistant prepares a structured draft — including context, offer logic and a formatted response — and routes it to the designated team member for review and approval. Nothing goes to the guest without human sign-off.',
      },
      {
        q: 'Can it support group bookings and corporate inquiries?',
        a: 'Yes. Group bookings, corporate account requests, event and seminar packages, long-stay inquiries and individual guest service proposals are all within scope. The assistant is configured for the specific inquiry types your hotel receives most often.',
      },
      {
        q: 'Does it replace hotel staff?',
        a: 'No. The assistant handles intake structure, information capture and first-draft preparation. The reservation manager, sales team or guest relations contact reviews, adjusts and sends every response. The human team remains in control of all guest communication.',
      },
      {
        q: 'Can we start with just one workflow?',
        a: 'Yes — and that is the recommended approach. The pilot focuses on one inquiry type (for example, group bookings), validates the workflow in your operation and produces measurable results before expanding to other categories.',
      },
      {
        q: 'How much work is needed from our team during the pilot?',
        a: 'Roughly two to three hours in setup week: a structured intake session, review of draft templates and a briefing for the team members who will use the workflow. During live operation: one designated reviewer per inquiry type. A mid-pilot review at week two. A 45-minute close-out session at week four.',
      },
      {
        q: 'What happens after the pilot?',
        a: 'At the end of the 30 days, you receive a KPI report: response time improvement, draft acceptance rate and team time saved. Based on those results, you decide whether to expand to additional inquiry types, move to full operation or stop. No automatic contract, no lock-in.',
      },
      {
        q: 'Does this connect to our PMS or CRM?',
        a: 'Not required for the pilot. The workflow operates within your existing email infrastructure and team process. PMS or CRM integration is evaluated as a follow-on step if the pilot confirms value.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Get Started',
    titleLine1: '30-day pilot.',
    titleHighlight: 'One workflow. Measurable results.',
    intro: 'A 30-minute conversation is enough to determine whether the AI Offer Assistant fits your hotel and which inquiry type to start with.',
    note: 'No pitch deck. No commitment. A practical conversation about your operation.',
  },
}

// DE: Lieferung PCAI 02.12.2026 (tools_offer.de.js). PRUEFEN-Hinweise siehe dort.
const de = {
  seo: {
    title: 'KI-Angebotsassistent für Hotels – Gruppen-, Firmen- und Veranstaltungsanfragen | Peak Care AI Consulting',
    description: 'Der KI-Angebotsassistent von Peak Care AI Consulting hilft Reservierung und Verkauf im Hotel, Gruppenbuchungen, Firmenanfragen und Veranstaltungsanfragen schneller und einheitlicher zu bearbeiten. 30-tägiger Pilot · Ihr Team behält die Kontrolle.',
  },
  schema: {
    serviceName: 'KI-Angebotsassistent für Hotels',
    serviceDescription: 'Ein strukturierter, KI-gestützter Ablauf, der Reservierung, Verkauf und Gästebetreuung im Hotel hilft, Gruppenanfragen, Firmenanfragen, Veranstaltungspakete und besondere Gästeangebote schneller und einheitlicher zu bearbeiten – während das Team die Kontrolle behält.',
    audienceType: 'Hoteldirektoren, Hoteleigentümer, Reservierungsleiter, Verkaufsteams, Empfangsleiter',
  },
  cta: {
    bookPilot: 'Pilotgespräch buchen',
    requestReview: 'KI-Ablaufanalyse anfragen →',
  },
  hero: {
    eyebrow: 'KI-Angebotsassistent · Peak Care AI Consulting',
    titleLine1: 'Jede Anfrage beantwortet.',
    titleHighlight: 'In Minuten, nicht in Stunden.',
    intro: 'Hotels verlieren Zeit und Umsatz, wenn Gruppenanfragen, Firmenanfragen und Veranstaltungspakete von Hand, uneinheitlich und zu langsam bearbeitet werden. Der KI-Angebotsassistent strukturiert jede Anfrage, bereitet den ersten Entwurf vor und lässt die Kontrolle bei Ihrem Team – ohne zusätzliches Personal.',
    tags: ['Der Hotelbetrieb kommt zuerst. KI folgt.', 'Das Team behält die Kontrolle', '30-tägiger Pilot', 'Kein Jahresvertrag'],
  },
  problem: {
    eyebrow: 'Das Problem',
    title: 'Manuelle Anfragebearbeitung kostet mehr als Zeit.',
    intro: 'In den meisten unabhängigen Hotels wird jede Gruppenbuchung, Firmenanfrage oder Veranstaltungsanfrage anders bearbeitet – je nachdem, wer sie übernimmt, wann sie eintrifft und wie ausgelastet das Team an diesem Tag ist. Die Folge: langsame Antworten, uneinheitliche Angebote und Nachfassen, das nie stattfindet.',
    items: [
      { icon: '📩', text: 'Gruppen- und Firmenanfragen treffen ohne die Angaben ein, die für ein passendes Angebot nötig sind.' },
      { icon: '⏱️', text: 'Reservierung und Verkauf verbringen unverhältnismäßig viel Zeit mit ersten Antwortentwürfen, die jedes Mal derselben Logik folgen.' },
      { icon: '🔄', text: 'Angebote gehen in unterschiedlichem Format, Ton und Detailgrad hinaus – je nachdem, wer antwortet.' },
      { icon: '📉', text: 'Das Nachfassen bleibt aus, wenn Anfragen nicht einheitlich verfolgt oder übergeben werden.' },
      { icon: '❓', text: 'Fehlende Angaben fallen spät auf – wenn die erste Antwort schon verschickt ist.' },
      { icon: '🕐', text: 'Anfragen außerhalb der Bürozeiten warten bis zum nächsten Morgen, ohne Zwischenbestätigung.' },
    ],
  },
  whoFor: {
    eyebrow: 'Für wen',
    title: 'Für Hotels mit wiederkehrenden geschäftlichen Anfragen.',
    intro: 'Der KI-Angebotsassistent eignet sich für Hotels, in denen regelmäßig Gruppen-, Firmen-, Veranstaltungs- und Einzelgastanfragen eintreffen – und in denen Qualität und Tempo der Antwort den Umsatz direkt beeinflussen.',
    items: [
      'Unabhängige Hotels mit aktivem Gruppen-, Firmen- oder Veranstaltungsgeschäft',
      'Boutique-Hotels, die individuelle Serviceangebote für Gäste erstellen',
      'Kleine Hotelgruppen, in denen Verkauf und Reservierung ein gemeinsames Postfach nutzen',
      'Hoteleigentümer und Direktoren, die Angebote vor dem Versand prüfen',
      'Empfang, Reservierung und Verkauf mit wiederkehrenden Anfragearten',
      'Hotels, die schneller antworten wollen, ohne Personal aufzustocken',
    ],
    pilotCoversLabel: 'Was der Pilot umfasst',
    pilotFacts: [
      { label: 'Umfang', value: 'Ein Ablauf, bis zu 2 Anfragearten' },
      { label: 'Dauer', value: '30 Tage' },
      { label: 'Einrichtung', value: '1 strukturierter Termin' },
      { label: 'Prüftermine', value: '2 (Mitte des Piloten + Abschluss)' },
      { label: 'KPI-Bericht', value: 'Inklusive' },
      { label: 'Vertrag erforderlich', value: 'Kein Jahresvertrag' },
    ],
  },
  whatItDoes: {
    eyebrow: 'So funktioniert es',
    title: 'Was der KI-Angebotsassistent leistet.',
    subtitle: 'Sechs Schritte – vom Eingang der Anfrage bis zur vom Team freigegebenen Antwort. Jeder Schritt unterstützt Ihr Team. Keiner ersetzt es.',
    steps: [
      {
        number: '01',
        title: 'Erfasst den Kontext der Anfrage',
        text: 'Strukturiert die eingehende Anfrage: Art, Umfang, Termine, Hinweise zum Budget, besondere Wünsche – jedes Mal im selben Format.',
      },
      {
        number: '02',
        title: 'Erkennt fehlende Angaben',
        text: 'Markiert, was fehlt, bevor ein Angebot erstellt werden kann – damit Ihr Team die richtigen Fragen schon in der ersten Antwort stellt, nicht erst in der zweiten.',
      },
      {
        number: '03',
        title: 'Bereitet strukturierte Antwortentwürfe vor',
        text: 'Erstellt einen ersten Antwortentwurf in Ton und Format Ihres Hotels. Das Team prüft und gibt frei, bevor etwas hinausgeht.',
      },
      {
        number: '04',
        title: 'Ordnet Angebotslogik und interne Übergabe',
        text: 'Bereitet den nötigen Kontext vor – Preislogik, Verfügbarkeit, Paketoptionen, Sonderkonditionen – für die Person im Team, die die Anfrage weiterbearbeitet.',
      },
      {
        number: '05',
        title: 'Strukturiert das Nachfassen',
        text: 'Legt Hinweise und Erinnerungen zum Nachfassen an, damit offene Anfragen zwischen Schichten oder Mitarbeitenden nicht verloren gehen.',
      },
      {
        number: '06',
        title: 'Das Team behält die Kontrolle',
        text: 'Kein Angebot wird automatisch versendet. Jeder Entwurf geht zur Prüfung und Freigabe an eine festgelegte Person im Team. Die KI bereitet vor. Das Team entscheidet.',
      },
    ],
  },
  workflows: {
    eyebrow: 'Beispielabläufe',
    title: 'Vier Anfragearten. Sehen Sie, was sich ändert.',
    subtitle: 'Klicken Sie auf ein Szenario, um den Ablauf für Ihr Team vorher und nachher zu sehen.',
    hide: 'Ablauf ausblenden',
    show: 'Ablauf ansehen',
    withoutLabel: 'Ohne den Assistenten',
    withLabel: 'Mit dem Assistenten',
    items: [
      {
        type: 'Anfrage für eine Gruppenbuchung',
        scenario: '25 Zimmer · 3 Nächte · Reiseverantwortlicher eines Unternehmens · September',
        before: 'Die Anfrage trifft um 20:47 Uhr ein. Die erste Antwort kommt am nächsten Morgen – mehr als 11 Stunden später. Es fehlen: Wünsche zur Verpflegung, Format der Zimmerliste, Angaben zur Rechnungsstellung.',
        after: 'Strukturierte Erfassung um 20:48 Uhr. Der Entwurf mit korrektem Zimmerkontingent, Frühstücksoptionen, Verfügbarkeit der Tagungsräume und Anzahlungsbedingungen liegt um 08:00 Uhr zur Freigabe durch das Team bereit. Antwort bis 08:20 Uhr versendet.',
        tags: ['Reservierung', 'Verkauf', 'Gruppen'],
      },
      {
        type: 'Anfrage für einen Firmenkunden',
        scenario: 'Vorzugsrate · 80+ Nächte/Jahr · Beratungsunternehmen aus Wien · flexible Stornierung erforderlich',
        before: 'Der Verkaufsleiter bearbeitet die Anfrage neben anderen Aufgaben. Das Angebot geht drei Tage später hinaus. Kein Nachfassen, wenn der Kunde nicht antwortet.',
        after: 'Die Anfrage wird schon bei der Erfassung als hochwertig eingestuft. Ein Entwurf für das Firmenratenangebot mit flexiblen Bedingungen, Frühstückskonditionen und Regelung zum Treueprogramm liegt innerhalb einer Stunde bereit. Eine Erinnerung zum Nachfassen ist für Tag 4 gesetzt.',
        tags: ['Verkauf', 'Firmenkunden', 'Umsatz'],
      },
      {
        type: 'Veranstaltungs- und Seminarpaket',
        scenario: '60 Personen · 2-tägiges Seminar · Vollpension · Tagungstechnik · Oktober',
        before: 'Der Veranstaltungskoordinator braucht 90 Minuten, um das Angebot von Grund auf zu erstellen. Paketpreise kommen aus dem Gedächtnis. Die Absprache zur Verpflegung kommt erst ganz zum Schluss dazu.',
        after: 'Die Erfassung umfasst: Personenzahl, gewünschte Bestuhlung, Bedarf an Speisen und Getränken, Checkliste Tagungstechnik, Logistik für An- und Abreise. Der Entwurf enthält Raumvorschlag, Tagungspauschale pro Person, Verpflegungsoptionen und Zimmerkontingent. Der Koordinator prüft ihn in 10 Minuten.',
        tags: ['Veranstaltungen', 'F&B', 'Verkauf'],
      },
      {
        type: 'Langzeitaufenthalt und Wellnesspaket',
        scenario: 'Einzelgast · 3 Wochen Aufenthalt · Spa-Zugang · Ernährungswünsche · besonderer Zimmerwunsch',
        before: 'Der Empfang bearbeitet die Anfrage spontan. Keine einheitliche Struktur. Die Preisberechnung hängt davon ab, wer die Anfrage übernimmt. Das Spa wird separat informiert, manchmal zu spät.',
        after: 'Die Erfassung umfasst alle relevanten Details. Der Entwurf enthält: Preisvorschlag, Optionen für Spa-Pakete, Hinweis auf Ernährungswünsche an F&B, Notiz zum Zimmerwunsch. Die Gästebetreuung erhält den vollständigen Kontext. Prüfen und Versenden mit einem Klick.',
        tags: ['Empfang', 'Gästebetreuung', 'Spa'],
      },
    ],
  },
  deliverables: {
    eyebrow: 'Was Sie erhalten',
    title: 'Sechs strukturierte Ergebnisse.',
    subtitle: 'Der Pilot liefert einen eingerichteten Ablauf – keinen Bericht. Alles, was Ihr Team braucht, um vom ersten Tag an mit dem KI-Angebotsassistenten zu arbeiten.',
    items: [
      { title: 'Ablaufanalyse', text: 'Übersicht Ihrer wiederkehrenden Anfragearten, Ihres heutigen Antwortprozesses und der Stellen, an denen Zeit und Einheitlichkeit verloren gehen.' },
      { title: 'Struktur für Anfragen', text: 'Einheitliche Erfassungslogik für jede Anfrageart – welche Angaben erfasst werden und in welcher Reihenfolge.' },
      { title: 'KI-Anweisungen (Prompts) und Assistentenlogik', text: 'Der KI-Ablauf, eingerichtet für Ihr Hotel: Ton, Markenstandards, passende Angebotskategorien und Entscheidungsregeln.' },
      { title: 'Rahmen für Angebotsantworten', text: 'Entwurfsvorlagen für jede Anfrageart – in Ihrem Ton, mit den Standardkonditionen und der Angebotslogik Ihres Hotels.' },
      { title: 'Struktur für das Nachfassen', text: 'Festgelegte Zeitpunkte zum Nachfassen, Erinnerungen und Übergabelogik, damit offene Anfragen bis zum Abschluss verfolgt werden.' },
      { title: 'Umsetzungsplan für den Pilot', text: '30-tägiger Einführungsplan: Einrichtungswoche, laufender Betrieb, Zwischenprüfung zur Mitte des Piloten und KPI-Auswertung.' },
    ],
  },
  pilot: {
    badge: 'Pilotangebot',
    titleLine1: 'KI-Angebotsassistent für Hotels.',
    titleHighlight: '30-tägiger Pilot. Ein festgelegter Ablauf.',
    intro: 'Der Pilot erprobt den KI-Angebotsassistenten in Ihrem Hotel – mit einem klar festgelegten Ablauf für bis zu zwei gemeinsam bestimmte Anfragearten. Messbare Ergebnisse sehen Sie in den ersten zwei Wochen. Wenn es funktioniert, bauen Sie aus. Wenn nicht, hören Sie auf. Keine Bindung.',
    investmentLabel: 'Investition für den Pilot',
    investmentValue: 'Auf Anfrage',
    investmentNote: 'Auf Ihr Hotel zugeschnitten; wird angerechnet, wenn eine größere Umsetzung folgt.',
    items: [
      '30-tägiger strukturierter Pilot',
      'Ein festgelegter Ablauf, bis zu zwei Anfragearten',
      'Einrichtungstermin + 2 Prüfgespräche inklusive',
      'KPI-Bericht zum Abschluss',
      'Kein Jahresvertrag erforderlich',
    ],
  },
  why: {
    eyebrow: 'Warum Peak Care AI Consulting',
    title: 'Aufgebaut auf Hotelbetrieb. Nicht auf allgemeiner Automatisierung.',
    intro: 'Der Unterschied zwischen einem allgemeinen KI-Werkzeug für Abläufe und dem KI-Angebotsassistenten ist das Verständnis für den Betrieb. Wir wissen, wie Reservierung, Verkauf und Gästebetreuung in einem Hotel funktionieren – bevor wir irgendeine KI einrichten.',
    items: [
      {
        title: 'Erfahrung im Hotelbetrieb – keine allgemeine Technologieberatung',
        text: 'Wir verstehen, wie Reservierung, Verkauf und Gästebetreuung in einem Hotel tatsächlich arbeiten. Der KI-Angebotsassistent baut auf diesem Verständnis auf – nicht auf allgemeinen Automatisierungsvorlagen.',
      },
      {
        title: 'Der Hotelbetrieb kommt zuerst. KI folgt.',
        text: 'Wir erfassen Ihren Ablauf für Anfragen, bevor wir irgendeine KI einrichten. Der Assistent passt sich Ihrem Betrieb an – nicht umgekehrt.',
      },
      {
        title: 'Shadow-KI von Anfang an mitgedacht',
        text: 'Wir gestalten den Ablauf so, dass Ihr Team den Assistenten in einer klaren Struktur nutzt – keine parallele Einzelnutzung, keine unkontrollierten KI-Inhalte in der Gästekommunikation.',
      },
      {
        title: 'EU AI Act und KI-Kompetenz',
        text: 'Der KI-Angebotsassistent ist mit Blick auf die Anforderungen von Artikel 4 des EU AI Act (KI-Verordnung) gestaltet: Ihr Team versteht, was die KI tut und wo menschliches Urteil gefragt ist.',
      },
      {
        title: 'Kein Agentur-Standardansatz',
        text: 'Ein klarer Ablauf. Ein Hotel. Gezielt eingerichtet für Ihre Anfragearten, Ihren Ton und Ihr Team – nicht nach Standardvorlage ausgerollt.',
      },
    ],
  },
  faq: {
    eyebrow: 'Fragen und Antworten',
    title: 'Häufige Fragen.',
    items: [
      {
        q: 'Erstellt der KI-Angebotsassistent fertige Hotelangebote automatisch?',
        a: 'Nein. Der Assistent bereitet einen strukturierten Entwurf vor – mit Kontext, Angebotslogik und formatierter Antwort – und leitet ihn zur Prüfung und Freigabe an die zuständige Person im Team weiter. Nichts geht ohne menschliche Freigabe an den Gast.',
      },
      {
        q: 'Unterstützt er Gruppenbuchungen und Firmenanfragen?',
        a: 'Ja. Gruppenbuchungen, Anfragen von Firmenkunden, Veranstaltungs- und Seminarpakete, Anfragen für Langzeitaufenthalte und individuelle Serviceangebote für Gäste gehören dazu. Der Assistent wird für die Anfragearten eingerichtet, die Ihr Hotel am häufigsten erhält.',
      },
      {
        q: 'Ersetzt er Hotelpersonal?',
        a: 'Nein. Der Assistent übernimmt die Struktur der Erfassung, das Sammeln der Angaben und die Vorbereitung des ersten Entwurfs. Reservierungsleitung, Verkaufsteam oder Gästebetreuung prüfen, passen an und versenden jede Antwort. Das Team behält die Kontrolle über die gesamte Gästekommunikation.',
      },
      {
        q: 'Können wir mit einem einzigen Ablauf beginnen?',
        a: 'Ja – und genau das empfehlen wir. Der Pilot konzentriert sich auf eine Anfrageart (zum Beispiel Gruppenbuchungen), erprobt den Ablauf in Ihrem Betrieb und liefert messbare Ergebnisse, bevor weitere Kategorien folgen.',
      },
      {
        q: 'Wie viel Aufwand hat unser Team während des Piloten?',
        a: 'Etwa zwei bis drei Stunden in der Einrichtungswoche: ein strukturierter Erfassungstermin, die Prüfung der Entwurfsvorlagen und eine Einweisung für die Mitarbeitenden, die mit dem Ablauf arbeiten. Im laufenden Betrieb: eine zuständige Person zur Prüfung je Anfrageart. Eine Zwischenprüfung in Woche zwei. Ein 45-minütiger Abschlusstermin in Woche vier.',
      },
      {
        q: 'Was passiert nach dem Pilot?',
        a: 'Nach den 30 Tagen erhalten Sie einen KPI-Bericht: Verbesserung der Antwortzeit, Annahmequote der Entwürfe und eingesparte Zeit im Team. Auf dieser Grundlage entscheiden Sie, ob Sie auf weitere Anfragearten ausweiten, in den Regelbetrieb gehen oder aufhören. Kein automatischer Vertrag, keine Bindung.',
      },
      {
        q: 'Lässt sich das mit unserem PMS oder CRM verbinden?',
        a: 'Für den Pilot ist das nicht nötig. Der Ablauf läuft in Ihrer bestehenden E-Mail-Umgebung und in den gewohnten Abläufen Ihres Teams. Eine Anbindung an PMS oder CRM wird als nächster Schritt geprüft, wenn der Pilot den Nutzen bestätigt.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Der Einstieg',
    titleLine1: '30-tägiger Pilot.',
    titleHighlight: 'Ein Ablauf. Messbare Ergebnisse.',
    intro: 'Ein 30-minütiges Gespräch genügt, um zu klären, ob der KI-Angebotsassistent zu Ihrem Hotel passt und mit welcher Anfrageart Sie beginnen.',
    note: 'Keine Verkaufspräsentation. Keine Verpflichtung. Ein praktisches Gespräch über Ihren Betrieb.',
  },
}

// BG: Lieferung PCAI 02.12.2026 (tools_offer.bg.js). Vor Livegang muttersprachliche Pruefung.
const bg = {
  seo: {
    title: 'ИИ асистент за оферти за хотели – групови, корпоративни и събитийни запитвания | Peak Care AI Consulting',
    description: 'ИИ асистентът за оферти на Peak Care AI Consulting помага на екипите по резервации и продажби в хотелите да обработват групови резервации, корпоративни заявки и запитвания за събития по-бързо и по-последователно. 30-дневен пилотен проект · Екипът запазва контрола.',
  },
  schema: {
    serviceName: 'ИИ асистент за оферти за хотели',
    serviceDescription: 'Структуриран процес с подкрепа от ИИ, който помага на екипите по резервации, продажби и връзки с гости в хотелите да обработват групови запитвания, корпоративни заявки, пакети за събития и специални оферти за гости по-бързо и по-последователно – като екипът запазва контрола.',
    audienceType: 'Генерални мениджъри на хотели, собственици на хотели, мениджъри резервации, екипи по продажби, мениджъри на рецепция',
  },
  cta: {
    bookPilot: 'Запазете разговор за пилотен проект',
    requestReview: 'Заявете преглед на процесите с ИИ →',
  },
  hero: {
    eyebrow: 'ИИ асистент за оферти · Peak Care AI Consulting',
    titleLine1: 'Отговор на всяко запитване.',
    titleHighlight: 'В минути, а не в часове.',
    intro: 'Хотелите губят време и приходи, когато груповите заявки, корпоративните запитвания и пакетите за събития се обработват ръчно, непоследователно и твърде бавно. ИИ асистентът за оферти структурира всяко запитване, подготвя първата чернова и оставя контрола в ръцете на вашия екип – без да увеличава персонала.',
    tags: ['Първо операциите. После ИИ.', 'Екипът запазва контрола', '30-дневен пилотен проект', 'Без годишен договор'],
  },
  problem: {
    eyebrow: 'Проблемът',
    title: 'Ръчната обработка на запитвания струва повече от време.',
    intro: 'В повечето независими хотели всяка групова резервация, корпоративна заявка или запитване за събитие се обработва по различен начин – в зависимост от това кой я поеме, кога пристигне и колко зает е екипът в този ден. Резултатът са бавни отговори, непоследователни оферти и последващи контакти, които така и не се случват.',
    items: [
      { icon: '📩', text: 'Груповите и корпоративните запитвания пристигат без информацията, необходима за изготвяне на точна оферта.' },
      { icon: '⏱️', text: 'Екипите по резервации и продажби отделят непропорционално много време за първи чернови на отговори, които всеки път повтарят една и съща логика.' },
      { icon: '🔄', text: 'Офертите излизат в различен формат, тон и степен на детайлност в зависимост от това кой отговаря.' },
      { icon: '📉', text: 'Последващите контакти се пропускат, когато запитванията не се проследяват или предават последователно.' },
      { icon: '❓', text: 'Липсващата информация се открива късно – след като първият отговор вече е изпратен.' },
      { icon: '🕐', text: 'Запитванията, получени извън работното време, чакат до следващата сутрин без междинно потвърждение.' },
    ],
  },
  whoFor: {
    eyebrow: 'За кого е',
    title: 'Създаден за хотели, които обработват повтарящи се търговски запитвания.',
    intro: 'ИИ асистентът за оферти е подходящ за хотели, в които редовно пристигат групови, корпоративни, събитийни и индивидуални заявки от гости – и в които качеството и бързината на отговора пряко влияят на приходите.',
    items: [
      'Независими хотели с активен групов, корпоративен или събитиен бизнес',
      'Бутикови хотели, които изготвят индивидуални предложения за услуги на гости',
      'Малки хотелски групи, в които продажбите и резервациите споделят обща пощенска кутия',
      'Собственици на хотели и генерални мениджъри, които преглеждат офертите, преди да бъдат изпратени',
      'Екипи на рецепция, резервации и продажби, които обработват повтарящи се видове запитвания',
      'Хотели, които искат да подобрят времето за отговор, без да увеличават персонала',
    ],
    pilotCoversLabel: 'Какво обхваща пилотният проект',
    pilotFacts: [
      { label: 'Обхват', value: 'Един процес, до 2 вида запитвания' },
      { label: 'Продължителност', value: '30 дни' },
      { label: 'Настройка', value: '1 структурирана среща' },
      { label: 'Точки за преглед', value: '2 (в средата на пилота + при приключване)' },
      { label: 'Отчет с KPI', value: 'Включен' },
      { label: 'Изисква ли се договор', value: 'Без годишен договор' },
    ],
  },
  whatItDoes: {
    eyebrow: 'Как работи',
    title: 'Какво прави ИИ асистентът за оферти.',
    subtitle: 'Шест стъпки – от пристигането на запитването до отговора, одобрен от екипа. Всяка стъпка подкрепя екипа ви. Нито една не го замества.',
    steps: [
      {
        number: '01',
        title: 'Събира контекста на запитването',
        text: 'Структурира входящата заявка: вид, обем, дати, сигнали за бюджет, специални изисквания – всеки път в еднакъв формат.',
      },
      {
        number: '02',
        title: 'Установява липсващата информация',
        text: 'Отбелязва какво е нужно, преди да може да се изготви оферта – така екипът ви задава правилните въпроси още в първия отговор, а не във втория.',
      },
      {
        number: '03',
        title: 'Подготвя структурирани чернови на отговори',
        text: 'Създава първа чернова на отговора в тона и формата на вашия хотел. Екипът я преглежда и одобрява, преди нещо да бъде изпратено.',
      },
      {
        number: '04',
        title: 'Подрежда логиката на офертата и вътрешното предаване',
        text: 'Подготвя нужния контекст – логика на цените, наличност, варианти на пакети, специални условия – за служителя, който поема запитването оттам нататък.',
      },
      {
        number: '05',
        title: 'Структурира последващите контакти',
        text: 'Създава напомняния и логика за последващ контакт, така че отворените запитвания да не се губят между смените или между служителите.',
      },
      {
        number: '06',
        title: 'Екипът запазва контрола',
        text: 'Нито една оферта не се изпраща автоматично. Всяка чернова отива при определен служител за преглед и одобрение. ИИ подготвя. Екипът решава.',
      },
    ],
  },
  workflows: {
    eyebrow: 'Примерни процеси',
    title: 'Четири вида запитвания. Вижте какво се променя.',
    subtitle: 'Кликнете върху който и да е сценарий, за да видите процеса за екипа ви преди и след.',
    hide: 'Скрийте процеса',
    show: 'Вижте как работи',
    withoutLabel: 'Без асистента',
    withLabel: 'С асистента',
    items: [
      {
        type: 'Запитване за групова резервация',
        scenario: '25 стаи · 3 нощувки · мениджър корпоративни пътувания · септември',
        before: 'Запитването пристига в 20:47. Първият отговор е на следващата сутрин – над 11 часа по-късно. Липсват: изисквания за кетъринг, формат на списъка за настаняване, инструкции за фактуриране.',
        after: 'Структурирано приемане в 20:48. Чернова с правилния блок стаи, варианти за закуска, наличност на зали и условия за депозит е готова за одобрение от екипа в 08:00. Отговорът е изпратен до 08:20.',
        tags: ['Резервации', 'Продажби', 'Групи'],
      },
      {
        type: 'Заявка за корпоративен клиент',
        scenario: 'Преференциална цена · над 80 нощувки годишно · консултантска фирма от Виена · изисква се гъвкаво анулиране',
        before: 'Мениджърът продажби се занимава със заявката между други задачи. Офертата излиза три дни по-късно. Няма последващ контакт, когато клиентът не отговори.',
        after: 'Запитването е класифицирано като високостойностно още при приемането. Чернова на предложение за корпоративна цена с гъвкави условия, условия за закуска и програма за лоялност е готова до един час. Напомняне за последващ контакт е зададено за ден 4.',
        tags: ['Продажби', 'Корпоративни клиенти', 'Приходи'],
      },
      {
        type: 'Пакет за събитие и семинар',
        scenario: '60 участници · двудневен семинар · пълен пансион · аудио-визуална техника · октомври',
        before: 'Координаторът на събития отделя 90 минути, за да изготви офертата от нулата. Пакетните цени се вадят по памет. Брифингът за кетъринга се добавя в последния момент.',
        after: 'Приемането обхваща: брой участници, предпочитана подредба на залата, изисквания за F&B (храна и напитки), списък за аудио-визуална техника, логистика при пристигане и заминаване. Черновата включва предложение за зала, дневна цена на участник, варианти за кетъринг и блок стаи. Координаторът я преглежда за 10 минути.',
        tags: ['Събития', 'F&B', 'Продажби'],
      },
      {
        type: 'Пакет за дълъг престой и уелнес',
        scenario: 'Индивидуален гост · 3-седмичен престой · достъп до спа · хранителни изисквания · специално предпочитание за стая',
        before: 'Рецепцията се справя импровизирано. Няма последователна структура. Изчисляването на цената зависи от това кой поеме запитването. Спа центърът се уведомява отделно, понякога късно.',
        after: 'Приемането обхваща всички важни подробности. Черновата включва: предложение за цена, варианти на спа пакети, сигнал за хранителни изисквания към F&B, бележка за предпочитаната стая. Отделът за връзки с гости получава пълния контекст. Преглед и изпращане с едно кликване.',
        tags: ['Рецепция', 'Връзки с гости', 'Спа'],
      },
    ],
  },
  deliverables: {
    eyebrow: 'Какво получавате',
    title: 'Шест структурирани резултата.',
    subtitle: 'Пилотният проект предоставя настроен процес – а не доклад. Всичко, от което екипът ви има нужда, за да работи с ИИ асистента за оферти от първия ден.',
    items: [
      { title: 'Преглед на процесите', text: 'Карта на повтарящите се видове запитвания, на сегашния процес за отговор и на местата, където се губят време и последователност.' },
      { title: 'Рамка за структура на запитванията', text: 'Стандартизирана логика за приемане за всеки вид запитване – каква информация да се събира и в какъв ред.' },
      { title: 'Промптове и логика на асистента', text: 'Процесът с ИИ, настроен за вашия хотел: тон, стандарти на марката, съответни категории оферти и правила за вземане на решения.' },
      { title: 'Рамка за оферти и отговори', text: 'Шаблони за чернови за всеки вид запитване – във вашия тон, със стандартните условия и логиката на офертите на вашия хотел.' },
      { title: 'Структура за последващ контакт', text: 'Определени срокове за последващ контакт, напомняния и логика за предаване, така че отворените запитвания да се проследяват до приключването им.' },
      { title: 'План за въвеждане на пилотния проект', text: 'Структура за 30-дневно въвеждане: седмица за настройка, работа на живо, преглед в средата на пилота и оценка на KPI.' },
    ],
  },
  pilot: {
    badge: 'Пилотна оферта',
    titleLine1: 'ИИ асистент за оферти за хотели.',
    titleHighlight: '30-дневен пилотен проект. Един определен процес.',
    intro: 'Пилотният проект проверява ИИ асистента за оферти във вашия хотел – с един ясно определен процес, обхващащ до два съвместно определени вида запитвания. Виждате измерими резултати още през първите две седмици. Ако работи, разширявате. Ако не, спирате. Без обвързване.',
    investmentLabel: 'Инвестиция за пилотния проект',
    investmentValue: 'При запитване',
    investmentNote: 'Определя се според вашия хотел; приспада се, ако последва по-голямо внедряване.',
    items: [
      'Структуриран 30-дневен пилотен проект',
      'Един определен процес, до два вида запитвания',
      'Включени среща за настройка + 2 разговора за преглед',
      'Отчет с KPI при приключване',
      'Не се изисква годишен договор',
    ],
  },
  why: {
    eyebrow: 'Защо Peak Care AI Consulting',
    title: 'Изграден върху хотелските операции. Не върху обща автоматизация.',
    intro: 'Разликата между общ инструмент за процеси с ИИ и ИИ асистента за оферти е разбирането на операциите. Знаем как работят резервациите, продажбите и връзките с гости в един хотел – преди да настроим какъвто и да е ИИ.',
    items: [
      {
        title: 'Опит в хотелските операции – не общо технологично консултиране',
        text: 'Разбираме как реално работят резервациите, продажбите и връзките с гости в един хотел. ИИ асистентът за оферти е изграден върху това разбиране – а не върху общи шаблони за автоматизация.',
      },
      {
        title: 'Първо операциите. После ИИ.',
        text: 'Описваме процеса ви за обработка на запитвания, преди да настроим какъвто и да е ИИ. Асистентът се адаптира към вашата работа – а не обратното.',
      },
      {
        title: 'Вградена осведоменост за Shadow AI („скрит ИИ“)',
        text: 'Изграждаме процеса така, че екипът ви да използва асистента в ясна структура – без паралелно индивидуално използване и без неконтролирано съдържание от ИИ в комуникацията с гостите.',
      },
      {
        title: 'Регламентът за ИИ на ЕС (EU AI Act) и ИИ грамотност',
        text: 'ИИ асистентът за оферти е създаден с оглед на изискванията на член 4 от Регламента за ИИ на ЕС: екипът ви разбира какво прави ИИ и къде се прилага човешката преценка.',
      },
      {
        title: 'Без общ агенционен подход',
        text: 'Един ясен процес. Един хотел. Настроен специално за вашите видове запитвания, вашия тон и вашия екип – а не внедрен по стандартен шаблон.',
      },
    ],
  },
  faq: {
    eyebrow: 'Често задавани въпроси',
    title: 'Чести въпроси.',
    items: [
      {
        q: 'Създава ли ИИ асистентът за оферти окончателни хотелски оферти автоматично?',
        a: 'Не. Асистентът подготвя структурирана чернова – включително контекст, логика на офертата и форматиран отговор – и я насочва към определения служител за преглед и одобрение. Нищо не стига до госта без одобрение от човек.',
      },
      {
        q: 'Може ли да подпомага групови резервации и корпоративни запитвания?',
        a: 'Да. Груповите резервации, заявките за корпоративни клиенти, пакетите за събития и семинари, запитванията за дълъг престой и индивидуалните предложения за услуги на гости са в обхвата. Асистентът се настройва за конкретните видове запитвания, които вашият хотел получава най-често.',
      },
      {
        q: 'Заменя ли хотелския персонал?',
        a: 'Не. Асистентът поема структурата на приемането, събирането на информация и подготовката на първата чернова. Мениджърът резервации, екипът по продажби или отговорникът за връзки с гости преглежда, коригира и изпраща всеки отговор. Екипът запазва контрола върху цялата комуникация с гостите.',
      },
      {
        q: 'Можем ли да започнем само с един процес?',
        a: 'Да – и това е препоръчителният подход. Пилотният проект се фокусира върху един вид запитване (например групови резервации), проверява процеса във вашата работа и дава измерими резултати, преди да се разшири към други категории.',
      },
      {
        q: 'Колко работа се изисква от нашия екип по време на пилотния проект?',
        a: 'Общо около 2–3 часа през седмицата на настройката: начална среща за събиране на информация, преглед на шаблоните за чернови и кратък инструктаж за служителите, които ще използват процеса. По време на работата на живо: един определен проверяващ за всеки вид запитване. Преглед в средата на пилота през втората седмица. Заключителна среща от 45 минути през четвъртата седмица.',
      },
      {
        q: 'Какво следва след пилотния проект?',
        a: 'В края на 30-те дни получавате отчет с KPI: подобрение на времето за отговор, дял на приетите чернови и спестено време на екипа. Въз основа на тези резултати решавате дали да разширите към допълнителни видове запитвания, да преминете към пълна работа или да спрете. Без автоматичен договор, без обвързване.',
      },
      {
        q: 'Свързва ли се с нашата PMS или CRM система?',
        a: 'Не е необходимо за пилотния проект. Процесът работи в рамките на съществуващата ви имейл инфраструктура и работен процес на екипа. Интеграция с PMS или CRM се оценява като следваща стъпка, ако пилотният проект потвърди ползата.',
      },
    ],
  },
  finalCta: {
    eyebrow: 'Първи стъпки',
    titleLine1: '30-дневен пилотен проект.',
    titleHighlight: 'Един процес. Измерими резултати.',
    intro: '30-минутен разговор е достатъчен, за да прецените дали ИИ асистентът за оферти е подходящ за вашия хотел и с кой вид запитване да започнете.',
    note: 'Без търговски презентации. Без ангажимент. Практичен разговор за вашата работа.',
  },
}

export default { en, de, bg }
