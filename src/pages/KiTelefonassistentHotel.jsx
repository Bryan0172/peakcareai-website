import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

// Telefonassistent-Pilot fuer Hotels, EN/BG/DE nach dot (DOT_BRAIN_20261129_SICHTBARKEIT_3_MARKEN,
// Abschnitt "30.11. Verbindliche Korrektur Andreas: EN, BG und DE"). Feste Sprache je Route (Muster BriefingSignup):
//   EN /ai-phone-assistant-hotels · BG /ai-telefonen-asistent-hoteli · DE /ki-telefonassistent-hotel
// DE vorbereitet 29.11.2026 durch Dispatcher HP, EN/BG ergaenzt 30.11.2026 durch SEO HP.
// NICHT gemergt, NICHT deployt, kein Indexierungsantrag. BG-Text von dot, muttersprachliche QA steht aus.
// Regeln: kein Demo-Knopf, keine Garantien, keine PMS-Zusage, keine pauschale Datenschutz-Zusage.
// /ai-offer-assistant-hotels ist eine andere Leistung und bleibt unberuehrt.
// Messung: Klick auf den Pilot-Button ist nur ein Klick-Ereignis (pcai_phone_pilot_click),
// eine bestaetigte Anfrage zaehlt erst ueber den bestehenden Kontaktweg (generate_lead auf /contact,
// dort mit lead_topic hotel_phone_pilot, wenn die Anfrage von hier kommt).

export const PHONE_PILOT_ROUTES = {
  en: '/ai-phone-assistant-hotels',
  bg: '/ai-telefonen-asistent-hoteli',
  de: '/ki-telefonassistent-hotel',
}
const LANG_ORDER = ['en', 'bg', 'de']
const LANG_NAMES = { en: 'English', bg: 'Български', de: 'Deutsch' }
const SITE = 'https://peakcareai.com'

const T = {
  de: {
    metaTitle: 'KI-Telefonassistent für Hotels | Peak Care AI',
    metaDesc: 'Verpasste Hotelanrufe auffangen, Reservierungswünsche geordnet übergeben und die Rezeption entlasten. Pilot für unabhängige Hotels anfragen.',
    label: 'KI-Telefonassistent · Pilot für unabhängige Hotels',
    h1: 'Wenn Ihre Rezeption nicht abheben kann.',
    intro: 'Ein KI-Telefonassistent für unabhängige Hotels, der Anrufe bei besetzter Leitung und außerhalb Ihrer Rezeptionszeiten entgegennimmt. Ihre Gäste bekommen eine Antwort auf häufige Fragen. Reservierungswünsche, späte Anreisen und Rückrufbitten gehen geordnet an Ihr Team. Sie entscheiden, bei welchen Anliegen ein Mensch übernimmt.',
    cta: 'Pilot für mein Hotel anfragen',
    ctaNote: 'Wir schauen zuerst gemeinsam, wann Anrufe liegen bleiben und was Ihr Team dafür heute aufwenden muss. Danach erhalten Sie einen konkreten Vorschlag für den Pilot. Eine Anfrage verpflichtet zu nichts.',
    coversH: 'Was der Pilot abdeckt',
    covers: 'Ihr Hotel legt fest, welche Anrufe weitergeleitet werden und welche Antworten der Assistent geben darf. Er beantwortet freigegebene Standardfragen, erfasst Reservierungswünsche und Rückrufdaten und übergibt die übrigen Anliegen nach Ihren Regeln. Im Einstiegspilot bestätigt er keine Zimmerbuchungen, nimmt keine Zahlungen entgegen und gibt keine unbestätigten Preise oder Verfügbarkeiten durch.',
    benefitH: 'Woran Sie den Nutzen erkennen',
    benefit: 'Wir vergleichen eine vereinbarte Ausgangswoche mit dem Pilot: Welche Anrufe wurden erfasst? Welche Rückrufbitten erreichten Ihr Team vollständig? Wie viele Minuten hat die Rezeption für Rückrufe und Nachbearbeitung aufgewendet? So sehen Sie, ob es sich in Ihrem Betrieb lohnt.',
    benefitNote: 'Beim Vergleich berücksichtigen wir Wochentage, Anrufvolumen und die Art der Anliegen. Eine bestimmte Einsparung sagen wir nicht zu.',
    teamH: 'Was bei Ihrem Team bleibt',
    team: 'Sie behalten die Kontrolle über Antworten, Öffnungszeiten, Weiterleitung und Eskalation. Wir vereinbaren vor dem Start, wie sich der Assistent zu erkennen gibt, welche Daten für die Bearbeitung erforderlich sind und an wen er schwierige Fälle übergibt.',
    closeH: 'Wie viele Hotelanrufe bleiben in einer normalen Woche liegen? Lassen Sie uns das an Ihrem Betrieb prüfen.',
    closeCta: 'Pilot anfragen',
    langNav: 'Sprache',
    schemaName: 'KI-Telefonassistent für Hotels (Pilot)',
    schemaDesc: 'Pilot für unabhängige Hotels: Ein KI-Telefonassistent nimmt Anrufe bei besetzter Leitung und außerhalb der Rezeptionszeiten entgegen, beantwortet freigegebene Standardfragen und übergibt Reservierungswünsche und Rückrufbitten geordnet an das Team.',
    schemaAudience: 'Hoteldirektion, Rezeptionsleitung unabhängiger Hotels',
  },
  en: {
    metaTitle: 'AI Phone Assistant for Hotels | Peak Care AI',
    metaDesc: 'Catch missed hotel calls, pass reservation requests to your team and measure the impact on reception workload. Enquire about a pilot for your hotel.',
    label: 'AI phone assistant · Pilot for independent hotels',
    h1: 'When your front desk can’t pick up.',
    intro: 'An AI phone assistant for independent hotels answers calls when the line is busy or the front desk is closed. Guests get answers to common questions. Your team receives reservation requests, late-arrival details and callback requests. You decide when a person takes over.',
    cta: 'Enquire about a pilot for my hotel',
    ctaNote: 'We’ll start by looking at when calls go unanswered and how much follow-up they create. Then we’ll propose a pilot for your hotel. There’s no commitment when you enquire.',
    coversH: 'What the pilot covers',
    covers: 'Your hotel decides which calls to forward and which answers the assistant can give. It answers approved FAQs, captures reservation requests and callback details, and refers other enquiries according to your rules. The initial pilot does not confirm bookings, take payments or quote unverified rates or availability.',
    benefitH: 'How we measure the impact',
    benefit: 'We compare an agreed baseline week with the pilot. Which calls were captured? How many callback requests reached your team with the information they needed? How much time did reception spend returning calls and following up?',
    benefitNote: 'We take the days of the week, call volumes and types of enquiry into account. We don’t promise a particular saving.',
    teamH: 'What your team controls',
    team: 'You set the answers, reception hours, routing and escalation rules. Before we start, we agree how the assistant introduces itself, what information it needs and who handles enquiries that require a person.',
    closeH: 'How many calls go unanswered in a typical week? Let’s find out in your hotel.',
    closeCta: 'Enquire about the pilot',
    langNav: 'Language',
    schemaName: 'AI phone assistant for hotels (pilot)',
    schemaDesc: 'Pilot for independent hotels: an AI phone assistant answers calls when the line is busy or the front desk is closed, answers approved FAQs and passes reservation and callback requests to the hotel team.',
    schemaAudience: 'General managers and front office managers of independent hotels',
  },
  bg: {
    metaTitle: 'AI телефонен асистент за хотели | Peak Care AI',
    metaDesc: 'Поемайте пропуснатите обаждания, предавайте заявките за резервация на екипа и измерете ефекта върху натоварването на рецепцията. Изпратете запитване за пилотен проект.',
    label: 'AI телефонен асистент · Пилотен проект за независими хотели',
    h1: 'Когато на рецепцията не могат да вдигнат телефона',
    intro: 'Телефонният асистент с изкуствен интелект е предназначен за независими хотели. Той приема обаждания, когато линията е заета или рецепцията не работи. Отговаря на често задавани въпроси и предава на екипа заявки за резервация, информация за късно пристигане и молби за обратно обаждане. Вие решавате кога да се включи служител.',
    cta: 'Запитване за пилотен проект за моя хотел',
    ctaNote: 'Първо ще разгледаме кога остават обаждания без отговор и колко време отнема последващата работа. След това ще предложим пилотен проект за вашия хотел. Запитването не ви обвързва.',
    coversH: 'Какво включва пилотният проект',
    covers: 'Вие избирате кои обаждания да се пренасочват и какви отговори може да дава асистентът. Той отговаря на предварително одобрени въпроси, записва заявки за резервация и данни за обратно обаждане и предава останалите случаи според вашите правила. В пилотния проект той не потвърждава резервации, не приема плащания и не съобщава непотвърдени цени или наличности.',
    benefitH: 'Как измерваме ползата',
    benefit: 'Сравняваме предварително избрана седмица с периода на пилотния проект. Колко обаждания са приети? Колко молби за обратно обаждане са стигнали до екипа с нужната информация? Колко време е отделила рецепцията за обратни обаждания и последваща работа?',
    benefitNote: 'Отчитаме дните от седмицата, броя на обажданията и вида на запитванията. Не обещаваме конкретни икономии.',
    teamH: 'Какво остава под ваш контрол',
    team: 'Вие определяте отговорите, работното време, пренасочването и кога обаждането да се поеме от служител. Преди началото уточняваме как асистентът ще се представя, каква информация е необходима и кой ще поема по-сложните случаи.',
    closeH: 'Колко обаждания остават без отговор през една обичайна седмица? Нека проверим как е във вашия хотел.',
    closeCta: 'Изпратете запитване',
    langNav: 'Език',
    schemaName: 'AI телефонен асистент за хотели (пилотен проект)',
    schemaDesc: 'Пилотен проект за независими хотели: AI телефонен асистент приема обаждания, когато линията е заета или рецепцията не работи, отговаря на одобрени въпроси и предава заявките за резервация и молбите за обратно обаждане на екипа.',
    schemaAudience: 'Управители и ръководители на рецепция в независими хотели',
  },
}

function trackPilotClick(position, lang) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'pcai_phone_pilot_click', { cta_position: position, page_path: PHONE_PILOT_ROUTES[lang], page_lang: lang })
    }
  } catch { /* Messung darf die Navigation nie blockieren */ }
}

function PilotButton({ position, label, lang }) {
  // Kontaktanlass eindeutig mitgeben: /contact liest ?anliegen=telefonpilot-<lang> und fuellt die Nachricht vor.
  return (
    <Link
      to={'/contact?anliegen=telefonpilot-' + lang}
      onClick={() => trackPilotClick(position, lang)}
      className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors duration-200 text-base shadow-lg shadow-gold-400/20"
    >
      {label}
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </Link>
  )
}

export default function KiTelefonassistentHotel({ lang = 'de' }) {
  const l = T[lang] ? lang : 'en'
  const t = T[l]
  const url = SITE + PHONE_PILOT_ROUTES[l]
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: t.schemaName,
    provider: { '@type': 'Organization', name: 'Peak Care AI', url: SITE },
    description: t.schemaDesc,
    audience: { '@type': 'Audience', audienceType: t.schemaAudience },
    url,
    inLanguage: l,
  }

  return (
    <>
      <SEO
        lang={l}
        title={t.metaTitle}
        description={t.metaDesc}
        canonical={url}
        alternates={[
          ...LANG_ORDER.map((x) => ({ hreflang: x, href: SITE + PHONE_PILOT_ROUTES[x] })),
          { hreflang: 'x-default', href: SITE + PHONE_PILOT_ROUTES.en },
        ]}
        jsonLd={[schema]}
      />

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-900" lang={l}>
        <div className="container-main relative py-20 md:py-24">
          <div className="max-w-3xl">
            <nav aria-label={t.langNav} className="flex flex-wrap gap-x-4 gap-y-2 text-sm mb-8">
              {LANG_ORDER.map((x) =>
                x === l ? (
                  <span key={x} className="text-gold-400 font-semibold" aria-current="page">{LANG_NAMES[x]}</span>
                ) : (
                  <Link key={x} to={PHONE_PILOT_ROUTES[x]} hrefLang={x} lang={x} className="text-white/60 hover:text-gold-400 underline">
                    {LANG_NAMES[x]}
                  </Link>
                )
              )}
            </nav>
            <p className="text-gold-400 text-xs font-semibold tracking-[0.15em] uppercase mb-6">
              {t.label}
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6">
              {t.h1}
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
              {t.intro}
            </p>
            <PilotButton position="hero" label={t.cta} lang={l} />
            <p className="text-sm text-white/55 leading-relaxed mt-4 max-w-xl">
              {t.ctaNote}
            </p>
          </div>
        </div>
      </section>

      {/* ─── WAS DER PILOT ABDECKT ────────────────────────────────────── */}
      <section className="section-light" lang={l}>
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">{t.coversH}</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{t.covers}</p>
          </div>
        </div>
      </section>

      {/* ─── WORAN SIE DEN NUTZEN ERKENNEN ───────────────────────────── */}
      <section className="section-white" lang={l}>
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">{t.benefitH}</h2>
            <p className="text-slate-600 leading-relaxed text-lg mb-4">{t.benefit}</p>
            <p className="text-slate-500 text-sm leading-relaxed">{t.benefitNote}</p>
          </div>
        </div>
      </section>

      {/* ─── WAS BEI IHREM TEAM BLEIBT ───────────────────────────────── */}
      <section className="section-light" lang={l}>
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">{t.teamH}</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{t.team}</p>
          </div>
        </div>
      </section>

      {/* ─── ABSCHLUSS ────────────────────────────────────────────────── */}
      <section className="bg-navy-900 py-20" lang={l}>
        <div className="container-main text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight max-w-3xl mx-auto">
            {t.closeH}
          </h2>
          <PilotButton position="abschluss" label={t.closeCta} lang={l} />
        </div>
      </section>
    </>
  )
}
