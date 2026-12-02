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

export default { en }
