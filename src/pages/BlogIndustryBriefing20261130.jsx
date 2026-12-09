import { Link } from 'react-router-dom'
import BriefingSignupBox from '../components/BriefingSignupBox'
import SEO from '../components/SEO'

// Branchenbriefing 30.11.2026 in drei festen Sprachfassungen (DE/EN/BG), je eigene Route.
// Text: dot-Delta CHATGPT-PCAI-BRANCHENBRIEF-20261130-V1, oeffentliche Fassungen (Wortlaut unveraendert), direkte Quellenlinks im Text.
// Aufbau wie BlogIndustryBriefing20261109. Feste Sprache je Route (lang-Prop).

export const BRIEFING_ROUTES = {
  de: '/blog/branchenbriefing-2026-11-30',
  en: '/blog/industry-briefing-2026-11-30',
  bg: '/blog/branshov-obzor-2026-11-30',
}

const STATUS = 'https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc'
const CORE = 'https://developers.google.com/search/docs/appearance/core-updates'
const ADS = 'https://support.google.com/google-ads/answer/9238461?hl=en'
const PMS = 'https://www.pms-news.com/industry/google-is-retiring-hotel-campaigns-and-they-are-not-becoming-performance-max'

const SOURCES = [
  { label: 'Google Search Status Dashboard, November 2026 core update', url: STATUS },
  { label: 'Google Search Central, Core updates', url: CORE },
  { label: 'Google Ads Help, Hotel campaigns / Search campaigns for Travel', url: ADS },
  { label: 'PMS News, 23.11.2026', url: PMS },
]

// Textteile: String oder [Linktext, URL]
const T = {
  de: {
    seoTitle: 'Branchenbriefing 30. November 2026: Google-Core-Update abgeschlossen, Hotelanzeigen-Migration | Peak Care AI Consulting',
    desc: 'Google hat das November-Core-Update abgeschlossen, und Hotelanzeigen wechseln zu Search campaigns for Travel: zwei Prüfungen für Hotelteams, mit Quellen.',
    crumb: 'Branchenbriefing', badge: 'Branchenbriefing', date: '30. November 2026',
    h1: 'Hotel-Tech-Briefing', h1b: '30. November 2026',
    lead: 'Gäste brauchen richtige Angebote und einen erreichbaren Menschen. Hotelteams brauchen verlässliche Daten, bevor sie Geld für Technik oder Werbung ausgeben. Diese Woche haben wir eine bestätigte neue SEO-Statusänderung und einen laufenden Hinweis zur Anzeigenumstellung ausgewählt. Einen neuen DACH-Start für KI-Gästekommunikation haben wir nicht verifiziert.',
    meaning: 'Bedeutung – unsere Einschätzung', practice: 'Nächster Schritt',
    items: [
      { h: 'Google hat das November-Core-Update abgeschlossen.',
        p: ['Google meldet den ', ['Abschluss am 24. November', STATUS], '. Das Update galt weltweit und für alle Sprachen, damit auch für Hotels im DACH-Raum.'],
        m: ['Suchschwankungen verdienen jetzt eine geordnete Auswertung; sie beweisen allein weder einen Websitefehler noch den Erfolg einer SEO-Maßnahme.'],
        n: ['Nutzen Sie zunächst die vorhandene Search Console. Google empfiehlt, ', ['mindestens eine Woche nach Abschluss zu warten', CORE], ', bevor Sie die Wirkung analysieren. Vergleichen Sie anschließend vollständige Zeiträume und prüfen Sie Suchanfragen und Seiten getrennt. Dokumentieren Sie technische Fehler separat. Für Gäste müssen Zimmerangaben, Preise und Kontaktwege verständlich bleiben.'] },
      { h: 'Laufender Umstellungshinweis: Hotelanzeigen wechseln zu Search campaigns for Travel.',
        p: ['Die ', ['Google-Hilfe', ADS], ' nennt eine Migration ab Q4 2026; genaue Termine stehen in den jeweiligen Kontomitteilungen. Ein ', ['Branchenbericht vom 23. November', PMS], ' greift die bereits zuvor dokumentierte Änderung auf. Das ist kein neuer Start am 23. November.'],
        m: ['Für bereits werbende Hotels zählt, ob Buchungswerte und Gebote nach der Umstellung nachvollziehbar bleiben.'],
        n: ['Lassen Sie die Agentur den konkreten Kontotermin und die Ausgangseinstellungen belegen. Prüfen Sie Buchungswert und Übergang zur Booking Engine, bevor Sie etwas ändern. Ein bestehender Bericht reicht für diesen ersten Check; zusätzliche KI ist dafür nicht nötig.'] },
    ],
    closing: 'Peak Care AI Consulting unterstützt Hotels dabei, Daten, Schnittstellen und Zuständigkeiten vor der Automatisierung zu prüfen. Entscheidend ist, ob ein Prozess im Alltag funktioniert und sein Ergebnis überprüfbar bleibt.',
    srcH: 'Quellen', srcDate: 'Stand 30.11.2026', otherLang: 'Weitere Sprachen',
    ctaH: 'Wie steht Ihr Haus bei diesen zwei Punkten?',
    ctaP: 'Peak Care AI Consulting unterstützt Hotels bei AI-Readiness-Assessments, Schnittstellen und Workflow-Automatisierung.',
    cta: 'Gespräch anfragen', cta2: 'AI-Readiness-Assessment',
  },
  en: {
    seoTitle: 'Industry Briefing 30 November 2026: Google core update complete, Hotel campaigns migration | Peak Care AI Consulting',
    desc: 'Google’s November core update is complete and Hotel campaigns move to Search campaigns for Travel: two sourced checks for hotel teams.',
    crumb: 'Industry Briefing', badge: 'Industry Briefing', date: '30 November 2026',
    h1: 'Hotel Technology Briefing', h1b: '30 November 2026',
    lead: 'Guests need accurate offers and access to a person. Hotel teams need reliable information before spending on technology or advertising. This week we selected one confirmed SEO status change and an ongoing advertising migration notice. We did not verify a new DACH launch for AI guest communications.',
    meaning: 'Implication – our assessment', practice: 'Action',
    items: [
      { h: 'Google’s November core update is complete.',
        p: ['Google reports ', ['completion on 24 November', STATUS], '. It applied globally and in all languages, including the markets served by hotels in Germany, Austria and Switzerland.'],
        m: ['Search fluctuations now call for a structured review; they alone do not prove a website fault or the success of SEO work.'],
        n: ['Start with your existing Search Console reports. Google advises ', ['waiting at least a week after completion', CORE], ' before assessing impact. Then compare complete periods and review queries and pages separately. Record technical faults separately. Keep room information, prices and contact options understandable for guests.'] },
      { h: 'Ongoing notice: Hotel campaigns move to Search campaigns for Travel.',
        p: [['Google’s help documentation', ADS], ' specifies migration from Q4 2026; individual dates appear in account notifications. An ', ['industry report on 23 November', PMS], ' discusses the previously documented change. This is not a new launch on that date.'],
        m: ['Hotels already advertising need to understand booking values and bids after migration.'],
        n: ['Ask your agency to document the account’s actual migration date and existing settings. Check booking values and the booking-engine handoff before making changes. An existing report is sufficient for this first check; no additional AI is needed.'] },
    ],
    closing: 'Peak Care AI Consulting helps hotels assess data, integrations and ownership before automating. A useful workflow must work in daily operations and produce results that can be checked.',
    srcH: 'Sources', srcDate: 'Checked 30 November 2026', otherLang: 'Other languages',
    ctaH: 'Where does your property stand on these two points?',
    ctaP: 'Peak Care AI Consulting supports hotels with AI readiness assessments, integrations and workflow automation.',
    cta: 'Request a conversation', cta2: 'AI readiness assessment',
  },
  bg: {
    seoTitle: 'Браншов обзор 30 ноември 2026 г.: основната актуализация на Google приключи, миграция на Hotel campaigns | Peak Care AI Consulting',
    desc: 'Ноемврийската основна актуализация на Google приключи, а Hotel campaigns преминават към Search campaigns for Travel: две практически проверки за хотелиери.',
    crumb: 'Браншов обзор', badge: 'Браншов обзор', date: '30 ноември 2026 г.',
    h1: 'Браншов обзор на Peak Care AI Consulting', h1b: '30 ноември 2026 г.',
    lead: 'Гостите имат нужда от точни оферти и връзка с човек. Хотелските екипи се нуждаят от надеждни данни, преди да харчат за технологии или реклама. Тази седмица избрахме една потвърдена промяна в статуса на Google и текущо предупреждение за рекламна миграция. Не установихме потвърдено въвеждане на нови услуги с изкуствен интелект за комуникация с гости в България.',
    meaning: 'Какво означава това за вашия хотел', practice: 'Стъпка',
    items: [
      { h: 'Ноемврийската основна актуализация на Google приключи.',
        p: ['Google посочва ', ['24 ноември като дата на приключване', STATUS], '. Актуализацията беше глобална и за всички езици, следователно е приложима и за българските хотелски сайтове.'],
        m: ['Колебанията в търсенето изискват подредена проверка; сами по себе си не доказват проблем със сайта или успех на SEO услуга.'],
        n: ['Започнете със съществуващите отчети в Search Console. Google препоръчва да се ', ['изчака поне седмица след края', CORE], ', преди да се оценява ефектът. После сравнете пълни периоди, заявки и страници поотделно. Записвайте техническите грешки отделно. Информацията за стаите, цените и връзката с човек трябва да остане ясна за гостите.'] },
      { h: 'Предстояща промяна: Hotel campaigns преминават към Search campaigns for Travel.',
        p: [['Документацията на Google', ADS], ' предвижда миграция от четвъртото тримесечие на 2026 г.; конкретните дати са в известията на акаунта. ', ['Браншов материал от 23 ноември', PMS], ' разглежда вече документираната промяна, а не нов старт на тази дата.'],
        m: ['За хотелите с активна реклама е важно стойностите на резервациите и офертите за цена на клик да останат проследими.'],
        n: ['Поискайте от агенцията конкретната дата за акаунта и изходните настройки. Проверете стойността на резервацията и връзката с резервационната система преди промени. Съществуващ отчет е достатъчен за първата проверка; не е нужен допълнителен изкуствен интелект.'] },
    ],
    closing: 'Peak Care AI Consulting подпомага хотелите при проверка на данните, интеграциите и отговорностите преди автоматизация. Полезният процес трябва да работи в ежедневието и резултатите му да могат да се проверяват.',
    srcH: 'Източници', srcDate: 'Проверено на 30.11.2026 г.', otherLang: 'Други езици',
    ctaH: 'Как е подготвен вашият хотел за тези две промени?',
    ctaP: 'Peak Care AI Consulting подпомага хотелите при оценка на готовността за ИИ, интеграциите и автоматизацията на работните процеси.',
    cta: 'Заявете консултация', cta2: 'Оценка на готовността за ИИ',
  },
}

const LANG_LABEL = { de: 'Deutsch', en: 'English', bg: 'Български' }

function Parts({ parts }) {
  return parts.map((x, i) => (typeof x === 'string'
    ? <span key={i}>{x}</span>
    : <a key={i} href={x[1]} target="_blank" rel="noopener noreferrer" className="text-navy-700 hover:text-gold-500">{x[0]}</a>))
}

export default function BlogIndustryBriefing20261130({ lang }) {
  const t = T[lang]
  const url = 'https://peakcareai.com' + BRIEFING_ROUTES[lang]
  return (
    <>
      <SEO
        lang={lang}
        alternates={[...Object.keys(BRIEFING_ROUTES).map((l) => ({ hreflang: l, href: 'https://peakcareai.com' + BRIEFING_ROUTES[l] })), { hreflang: 'x-default', href: 'https://peakcareai.com' + BRIEFING_ROUTES.en }]}
        title={t.seoTitle}
        description={t.desc}
        type="article"
        canonical={url}
        jsonLd={[{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: `${t.h1} — ${t.h1b}`,
          inLanguage: lang,
          author: { '@type': 'Person', name: 'Andreas Donner', url: 'https://peakcareai.com/about' },
          publisher: { '@type': 'Organization', name: 'Peak Care AI', url: 'https://peakcareai.com' },
          datePublished: '2026-11-30',
          description: t.desc,
          citation: SOURCES.map((s) => s.url),
          workTranslation: Object.keys(BRIEFING_ROUTES).filter((l) => l !== lang)
            .map((l) => ({ '@type': 'Article', inLanguage: l, url: 'https://peakcareai.com' + BRIEFING_ROUTES[l] })),
        }]}
      />

      <section className="bg-navy-900 py-16">
        <div className="container-main max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <Link to="/" className="text-white/40 hover:text-white/70 text-sm transition-colors">{lang === 'bg' ? 'Начало' : 'Home'}</Link>
            <span className="text-white/20">/</span>
            <Link to="/blog" className="text-white/40 hover:text-white/70 text-sm transition-colors">{lang === 'bg' ? 'Блог' : 'Blog'}</Link>
            <span className="text-white/20">/</span>
            <span className="text-gold-400 text-sm">{t.crumb}</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest mb-5">
            {t.badge}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            {t.h1}<br />
            <span className="text-gold-400">{t.h1b}</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-6">{t.lead}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-white/40">
            <span>{t.otherLang}:</span>
            {Object.keys(BRIEFING_ROUTES).filter((l) => l !== lang).map((l) => (
              <Link key={l} to={BRIEFING_ROUTES[l]} hrefLang={l} className="text-white/70 hover:text-gold-400 underline">
                {LANG_LABEL[l]}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="container-main max-w-3xl">
          <article className="prose prose-slate max-w-none">
            {t.items.map((it, i) => (
              <div key={i} className="mb-10">
                <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">{i + 1}. {it.h}</h2>
                <p className="text-slate-600 leading-relaxed"><Parts parts={it.p} /></p>
                <p className="text-slate-600 leading-relaxed"><strong>{t.meaning}:</strong> <Parts parts={it.m} /></p>
                <p className="text-slate-600 leading-relaxed"><strong>{t.practice}:</strong> <Parts parts={it.n} /></p>
              </div>
            ))}

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 my-10">
              <p className="text-slate-600 leading-relaxed m-0">{t.closing}</p>
            </div>

            <h2 className="text-xl font-bold text-navy-900 mt-10 mb-4">{t.srcH}</h2>
            <ul className="text-sm text-slate-600 space-y-2 list-none pl-0">
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-navy-700 hover:text-gold-500 break-words">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400">{t.srcDate}</p>
          </article>
        </div>
      </section>

      <BriefingSignupBox lang={lang} />

      <section className="bg-navy-900 py-16">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">{t.ctaH}</h2>
          <p className="text-white/55 mb-8 leading-relaxed">{t.ctaP}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors">
              {t.cta} →
            </Link>
            <Link to="/assessment" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors">
              {t.cta2}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
