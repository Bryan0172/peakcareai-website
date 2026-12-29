import { Link } from 'react-router-dom'
import BriefingSignupBox from '../components/BriefingSignupBox'
import SEO from '../components/SEO'

// Branchenbriefing 28.12.2026 in drei festen Sprachfassungen (DE/EN/BG), je eigene Route.
// Text: dot-Delta CHATGPT-PCAI-BRANCHENBRIEF-20261228-V1, oeffentliche Fassungen (Wortlaut unveraendert), direkte Quellenlinks im Text.
// Sichtbare KI-Unterstuetzungsangabe (byline) laut Paket beibehalten. Aufbau wie BlogIndustryBriefing20261221.

export const BRIEFING_ROUTES = {
  de: '/blog/branchenbriefing-2026-12-28',
  en: '/blog/industry-briefing-2026-12-28',
  bg: '/blog/branshov-obzor-2026-12-28',
}

const CANARY = 'https://www.canarytechnologies.com/press/canary-clock-pms-integration'
const CLOCK = 'https://www.clock-software.com/supported-countries'
const GSTATUS = 'https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X'
const GCORE = 'https://developers.google.com/search/docs/ranking/core-updates'

const SOURCES = [
  { label: 'Canary Technologies, Clock PMS integration, 22 December 2026', url: CANARY },
  { label: 'Clock, Supported countries', url: CLOCK },
  { label: 'Google Search Status Dashboard, December 2026 core update', url: GSTATUS },
  { label: 'Google Search Central, Core updates', url: GCORE },
]

// Textteile: String oder [Linktext, URL]
const T = {
  de: {
    seoTitle: 'Branchenbriefing 28. Dezember 2026: Canary und Clock verbinden Gästeprozesse mit dem PMS, Google-Core-Update auswerten | Peak Care AI Consulting',
    desc: 'Die neue Verbindung von Canary und Clock und Googles Dezember-Update, das sich jetzt auswerten lässt: zwei Prüfpunkte für Hotelteams, mit Quellen.',
    crumb: 'Branchenbriefing', badge: 'Branchenbriefing', date: '28. Dezember 2026',
    h1: 'Hotel-Tech-Briefing', h1b: '28. Dezember 2026',
    byline: 'Von Peak Care AI Consulting · KI-gestützt recherchiert und redaktionell aufbereitet.',
    lead: 'Gäste brauchen einen verlässlichen Check-in und richtige Informationen. Hotelteams brauchen weniger Doppelarbeit und belastbare Daten. Eine neue PMS-Verbindung und ein älterer, jetzt auswertbarer Google-Nachlauf ergeben zwei Prüfpunkte.',
    meaning: 'Bedeutung – unsere Einschätzung', practice: 'Schritt',
    items: [
      { h: 'Canary und Clock verbinden Gästeprozesse mit dem PMS.',
        p: ['Die ', ['Mitteilung vom 22. Dezember', CANARY], ' beschreibt eine bidirektionale Verbindung für Gäste- und Reservierungsdaten sowie digitale An-/Abreiseprozesse und KI-Gästekommunikation. Das Angebot wird als verfügbar beschrieben. Clock nennt auf seiner ', ['Länderseite', CLOCK], ' auch Deutschland, Österreich und die Schweiz. Aktivierung, Module, Vertragsumfang und lokale Anforderungen müssen dennoch pro Hotel geprüft werden.'],
        m: ['Für bestehende Clock-Nutzer könnte weniger Doppelpflege möglich sein; eine gemessene Zeitersparnis oder mehr Umsatz im eigenen Haus sind damit nicht belegt.'],
        n: ['Erfassen Sie zunächst, wer welche Daten pflegt und welches System führend ist. Prüfen Sie dann fünf synthetische Reservierungsfälle in einer Testumgebung, einschließlich Änderung und Stornierung. Messen Sie Richtigkeit, Dubletten und Aufwand einschließlich Korrekturen. Ein menschlicher Ansprechpartner und eine alternative Check-in-Möglichkeit bleiben wichtig.'] },
      { h: 'Google-Core-Update: jetzt geordnet auswerten.',
        p: ['Googles ', ['Statusprotokoll', GSTATUS], ' nennt den 2. Dezember als Rolloutstart und den 18. Dezember als Abschluss; der Novembereintrag war eine Vorankündigung. Dies ist keine neue Meldung aus dieser Woche. Die ', ['empfohlene Wartezeit von mindestens einer vollen Woche', GCORE], ' ist seit dem 25. Dezember verstrichen. Das Update galt weltweit.'],
        m: ['Vorhandene Suchdaten können nun geordnet betrachtet werden. Feiertage und Saisonalität bleiben mögliche Einflussfaktoren; ein Ausschlag beweist keine Ursache.'],
        n: ['Nutzen Sie zuerst Search Console und vergleichen Sie vollständige verfügbare Zeiträume, Suchanfragen und Seiten. Trennen Sie technische Fehler von Inhaltsfragen. Vermeiden Sie überstürzte Löschungen oder neue Werkzeugkäufe allein wegen kurzfristiger Schwankungen. Es gibt keine Rankinggarantie.'] },
    ],
    srcH: 'Quellen', srcDate: 'Stand 28.12.2026', otherLang: 'Weitere Sprachen',
    ctaH: 'Wie steht Ihr Haus bei diesen zwei Punkten?',
    ctaP: 'Peak Care AI Consulting unterstützt Hotels bei AI-Readiness-Assessments, Schnittstellen und Workflow-Automatisierung.',
    cta: 'Gespräch anfragen', cta2: 'AI-Readiness-Assessment',
  },
  en: {
    seoTitle: 'Industry Briefing 28 December 2026: Canary and Clock connect guest processes with the PMS, assessing Google’s core update | Peak Care AI Consulting',
    desc: 'The new Canary–Clock connection and Google’s December update, now ready for assessment: two sourced checks for hotel teams.',
    crumb: 'Industry Briefing', badge: 'Industry Briefing', date: '28 December 2026',
    h1: 'Hotel Technology Briefing', h1b: '28 December 2026',
    byline: 'By Peak Care AI Consulting · Researched and editorially prepared with AI assistance.',
    lead: 'Guests need a reliable check-in and accurate information. Hotel teams need less duplicate work and trustworthy data. A new PMS connection and an older Google update now ready for assessment provide two practical checks.',
    meaning: 'Implication — our assessment', practice: 'Action',
    items: [
      { h: 'Canary and Clock connect guest processes with the PMS.',
        p: ['The ', ['22 December announcement', CANARY], ' describes a two-way connection for guest and reservation data, digital arrival and departure processes, and AI guest communication. The offering is described as available. Clock’s ', ['country directory', CLOCK], ' includes Germany, Austria and Switzerland. Activation, modules, contractual scope and local requirements must nevertheless be checked for each hotel.'],
        m: ['Existing Clock users may be able to reduce duplicate administration; measured time savings or additional revenue at an individual property are not established.'],
        n: ['First record who maintains each field and which system is authoritative. Then test five synthetic reservation cases in a test environment, including changes and cancellation. Measure accuracy, duplicates and effort including corrections. Retain access to a person and an alternative way to check in.'] },
      { h: 'Google’s core update: assess the data methodically.',
        p: ['Google’s ', ['status log', GSTATUS], ' gives 2 December as the rollout start and 18 December as completion; the November entry was a preannouncement. This is not a new announcement from the past week. The ', ['recommended wait of at least one full week', GCORE], ' elapsed on 25 December. The update applied worldwide.'],
        m: ['Existing search data can now be reviewed methodically. Holidays and seasonality remain possible influences; a fluctuation does not establish its cause.'],
        n: ['Start with Search Console and compare complete available periods, queries and pages. Separate technical faults from content questions. Avoid rushed deletions or new tool purchases based solely on short-term fluctuations. Rankings are not guaranteed.'] },
    ],
    srcH: 'Sources', srcDate: 'Checked 28 December 2026', otherLang: 'Other languages',
    ctaH: 'Where does your property stand on these two points?',
    ctaP: 'Peak Care AI Consulting supports hotels with AI readiness assessments, integrations and workflow automation.',
    cta: 'Request a conversation', cta2: 'AI readiness assessment',
  },
  bg: {
    seoTitle: 'Браншов обзор 28 декември 2026 г.: Canary и Clock свързват обслужването на гостите с PMS, анализ на актуализацията на Google | Peak Care AI Consulting',
    desc: 'Новата връзка между Canary и Clock и декемврийската актуализация на Google, която вече може да се оценява: две проверки с източници за хотелските екипи.',
    crumb: 'Браншов обзор', badge: 'Браншов обзор', date: '28 декември 2026 г.',
    h1: 'Хотелски технологии: седмичен обзор', h1b: '28 декември 2026 г.',
    byline: 'От Peak Care AI Consulting · Проучен и редакционно подготвен с помощта на изкуствен интелект.',
    lead: 'Гостите имат нужда от надеждно настаняване и точна информация. Хотелските екипи имат нужда от по-малко дублирана работа и достоверни данни. Нова PMS връзка и по-стара актуализация на Google, която вече може да се оценява, дават две практически проверки.',
    meaning: 'Значение — наша преценка', practice: 'Стъпка',
    items: [
      { h: 'Canary и Clock свързват обслужването на гостите с PMS.',
        p: [['Съобщението от 22 декември', CANARY], ' описва двупосочна връзка за данни за гости и резервации, цифрови процеси при пристигане и заминаване и комуникация с гости чрез ИИ. Предложението е описано като налично. В ', ['списъка на Clock по държави', CLOCK], ' присъстват България, Германия, Австрия и Швейцария. Активирането, модулите, договорният обхват и местните изисквания все пак трябва да се проверят за всеки хотел.'],
        m: ['За съществуващите потребители на Clock е възможно да се намали дублираната работа; това не доказва измерено спестяване на време или допълнителни приходи в конкретния хотел.'],
        n: ['Първо опишете кой поддържа всяко поле и коя система е водеща. После проверете пет синтетични резервационни случая в тестова среда, включително промяна и анулиране. Измерете точността, дублираните записи и времето за работа, включително корекциите. Запазете връзката с човек и алтернативен начин за настаняване.'] },
      { h: 'Основната актуализация на Google: време за подреден анализ.',
        p: [['Дневникът на Google', GSTATUS], ' посочва 2 декември за начало на внедряването и 18 декември за приключване; ноемврийският запис е предварително съобщение. Това не е новина от изминалата седмица. ', ['Препоръчаният период от поне една пълна седмица', GCORE], ' е изтекъл на 25 декември. Актуализацията е глобална.'],
        m: ['Наличните данни от търсенето вече могат да се разгледат подредено. Празниците и сезонността остават възможни фактори; колебанието само по себе си не доказва причина.'],
        n: ['Започнете със Search Console и сравнете пълни налични периоди, заявки и страници. Отделете техническите грешки от въпросите за съдържанието. Избягвайте прибързано изтриване или покупка на нови инструменти само заради краткосрочни колебания. Няма гаранция за класиране.'] },
    ],
    srcH: 'Източници', srcDate: 'Проверено на 28.12.2026 г.', otherLang: 'Други езици',
    ctaH: 'Как е подготвен вашият хотел по тези два въпроса?',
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

export default function BlogIndustryBriefing20261228({ lang }) {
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
          datePublished: '2026-12-28',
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
          <p className="text-white/50 text-sm mb-4">{t.byline}</p>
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
            <Link to="/hotel-ai-readiness-check" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors">
              {t.cta2}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
