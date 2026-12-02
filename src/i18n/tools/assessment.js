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

export default { en }
