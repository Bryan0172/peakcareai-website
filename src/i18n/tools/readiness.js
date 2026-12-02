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
    ctaPrimary: 'Request a confidential conversation',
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
    cta: 'Request a confidential conversation',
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
    unsureCta: 'Request a confidential conversation →',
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
    text: 'One confidential conversation is enough to determine whether the Hotel Operations & AI Assessment is the right starting point for your house.',
    ctaPrimary: 'Request a confidential conversation',
    ctaSecondary: 'Take the 5-min self-assessment →',
  },
}

export default { en }
