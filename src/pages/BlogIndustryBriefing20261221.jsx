import { Link } from 'react-router-dom'
import BriefingSignupBox from '../components/BriefingSignupBox'
import SEO from '../components/SEO'

// Branchenbriefing 21.12.2026 in drei festen Sprachfassungen (DE/EN/BG), je eigene Route.
// Text: dot-Delta CHATGPT-PCAI-BRANCHENBRIEF-20261221-V1, oeffentliche Fassungen (Wortlaut unveraendert), direkte Quellenlinks im Text.
// Sichtbare KI-Unterstuetzungsangabe (byline) laut Paket beibehalten. Aufbau wie BlogIndustryBriefing20261214.

export const BRIEFING_ROUTES = {
  de: '/blog/branchenbriefing-2026-12-21',
  en: '/blog/industry-briefing-2026-12-21',
  bg: '/blog/branshov-obzor-2026-12-21',
}

const GASTFREUND = 'https://gastfreund.net/kunden-release-notes/'
const LUMINA = 'https://www.hospitalitynet.org/opinion/4136145/google-ai-warned-about-a-busy-pool-at-a-resort-where-every-villa-has-its-own'

const SOURCES = [
  { label: 'Gastfreund, Release Notes, 18 December 2026', url: GASTFREUND },
  { label: 'Hospitality Net, Lumina, 17 December 2026', url: LUMINA },
]

// Textteile: String oder [Linktext, URL]
const T = {
  de: {
    seoTitle: 'Branchenbriefing 21. Dezember 2026: Mehrsprachige Nachrichten in Gastfreund, Vergleiche in der KI-Suche prüfen | Peak Care AI Consulting',
    desc: 'Gastfreunds wiederkehrende mehrsprachige Nachrichten und ein neuer Test der Google-KI-Suche: zwei Prüfpunkte für Hotelteams, mit Quellen.',
    crumb: 'Branchenbriefing', badge: 'Branchenbriefing', date: '21. Dezember 2026',
    h1: 'Hotel-Tech-Briefing', h1b: '21. Dezember 2026',
    byline: 'Von Peak Care AI Consulting · KI-gestützt recherchiert und redaktionell aufbereitet.',
    lead: 'Gäste brauchen verständliche Informationen und einen erreichbaren Menschen. Hotelteams brauchen verlässliche Abläufe. Eine Produktänderung und ein neuer KI-Suchtest liefern diese Woche zwei konkrete Prüfpunkte.',
    meaning: 'Bedeutung – unsere Einschätzung', practice: 'Schritt',
    items: [
      { h: 'Mehrsprachige Nachrichten mit Wiederholung in Gastfreund.',
        p: ['Die ', ['Release Notes zum 18. Dezember', GASTFREUND], ' beschreiben wiederkehrende Push-Nachrichten und mehrsprachige Neuigkeiten im überarbeiteten Editor. Wiederholungen lassen sich begrenzen; manuell verfasste Sprachtexte sollen erhalten bleiben. Das ist als verfügbare Funktion beschrieben, nicht als Pilot. Die Freischaltung Ihres Kontos und der Vertragsumfang bleiben zu prüfen.'],
        m: ['Für bestehende Nutzer kann dies wiederholte Redaktionsarbeit vereinfachen. Es belegt keine Zeitersparnis im eigenen Hotel.'],
        n: ['Prüfen Sie zuerst eine einfache Redaktionsliste mit Sprache, Verantwortlichem und Ablaufdatum. Testen Sie dann eine sachliche Nachricht in einer Testumgebung auf korrekten Inhalt, Sprachfallback und rechtzeitiges Ende. Wiederholung macht veraltete Information nicht richtig. Persönliche Ansprechbarkeit und Wahlfreiheit bei Benachrichtigungen erhalten.'] },
      { h: 'Bei KI-Suche auch Vergleiche und Auslassungen prüfen.',
        p: ['Ein ', ['Lumina-Beitrag vom 17. Dezember', LUMINA], ' berichtet über einen Test vom 15. Dezember: je eine englische Google-AI-Mode-Abfrage aus den USA für 34 Destinationen. Vier Antworten enthielten Hotel-Nachteile, auch für Wien. Das Bali-Beispiel zeigt eine unvollständige Pool-Gegenüberstellung.'],
        m: ['Eine Hotelnennung allein sagt wenig darüber aus, ob Gäste ein zutreffendes Gesamtbild erhalten. Der Anbietertest ist nicht repräsentativ für DACH; Häufigkeit und Buchungswirkung sind unbekannt.'],
        n: ['Prüfen Sie fünf typische Gästeentscheidungen und sichern Sie vollständige Antworten samt Tabellen. Gleichen Sie Fakten mit Ihrer Website und OTA-Angaben ab. Korrigieren Sie zuerst belegbare Informationslücken und prüfen Sie anschließend erneut. Ein Ranking- oder Umsatzversprechen lässt sich daraus nicht ableiten.'] },
    ],
    srcH: 'Quellen', srcDate: 'Stand 23.12.2026', otherLang: 'Weitere Sprachen',
    ctaH: 'Wie steht Ihr Haus bei diesen zwei Punkten?',
    ctaP: 'Peak Care AI Consulting unterstützt Hotels bei AI-Readiness-Assessments, Schnittstellen und Workflow-Automatisierung.',
    cta: 'Gespräch anfragen', cta2: 'AI-Readiness-Assessment',
  },
  en: {
    seoTitle: 'Industry Briefing 21 December 2026: Recurring multilingual messages in Gastfreund, checking AI-search comparisons | Peak Care AI Consulting',
    desc: 'Gastfreund’s recurring multilingual messages and a new test of Google’s AI search: two sourced checks for hotel teams.',
    crumb: 'Industry Briefing', badge: 'Industry Briefing', date: '21 December 2026',
    h1: 'Hotel Technology Briefing', h1b: '21 December 2026',
    byline: 'By Peak Care AI Consulting · Researched and editorially prepared with AI assistance.',
    lead: 'Guests need clear information and access to a person. Hotel teams need reliable processes. One product update and a new AI-search test provide two practical checks this week.',
    meaning: 'Implication — our assessment', practice: 'Action',
    items: [
      { h: 'Recurring multilingual messages in Gastfreund.',
        p: ['The ', ['18 December release notes', GASTFREUND], ' describe recurring push notifications and multilingual news in the rebuilt editor. Repetition can be limited, and manually written language versions are retained according to the vendor. This is described as an available feature, not a pilot. Activation and contractual scope still need checking for your account.'],
        m: ['Existing users may find repetitive editorial work easier. This does not establish time savings at an individual hotel.'],
        n: ['Start with a simple editorial list recording language, owner and expiry date. Then use a test environment to check one factual message for accuracy, language fallback and timely expiry. Repetition does not make outdated information correct. Preserve access to staff and guests’ choice over notifications.'] },
      { h: 'Check AI-search comparisons and omissions too.',
        p: ['A ', ['Lumina article published on 17 December', LUMINA], ' reports a 15 December test: one English Google AI Mode query from a US location for each of 34 destinations. Four answers included hotel drawbacks, including for Vienna. Its Bali example illustrates an incomplete comparison of pools.'],
        m: ['Being mentioned alone says little about whether guests receive an accurate overall picture. The vendor’s test is not representative of Germany, Austria and Switzerland; exposure and booking effects are unknown.'],
        n: ['Check five typical guest decisions and retain complete answers, including tables. Compare facts with your website and OTA information. First correct demonstrable information gaps, then check again. This provides no basis for ranking or revenue promises.'] },
    ],
    srcH: 'Sources', srcDate: 'Checked 23 December 2026', otherLang: 'Other languages',
    ctaH: 'Where does your property stand on these two points?',
    ctaP: 'Peak Care AI Consulting supports hotels with AI readiness assessments, integrations and workflow automation.',
    cta: 'Request a conversation', cta2: 'AI readiness assessment',
  },
  bg: {
    seoTitle: 'Браншов обзор 21 декември 2026 г.: Повтарящи се многоезични съобщения в Gastfreund, проверка на сравненията в търсенето с ИИ | Peak Care AI Consulting',
    desc: 'Повтарящите се многоезични съобщения в Gastfreund и нов тест на търсенето с ИИ на Google: две проверки с източници за хотелските екипи.',
    crumb: 'Браншов обзор', badge: 'Браншов обзор', date: '21 декември 2026 г.',
    h1: 'Хотелски технологии: седмичен обзор', h1b: '21 декември 2026 г.',
    byline: 'От Peak Care AI Consulting · Проучен и редакционно подготвен с помощта на изкуствен интелект.',
    lead: 'Гостите имат нужда от ясна информация и възможност да се свържат с човек. Хотелските екипи имат нужда от надеждни процеси. Една продуктова промяна и нов тест на търсенето с ИИ дават две практически проверки за седмицата.',
    meaning: 'Значение — наша преценка', practice: 'Стъпка',
    items: [
      { h: 'Повтарящи се многоезични съобщения в Gastfreund.',
        p: ['В ', ['бележките за версията от 18 декември', GASTFREUND], ' са описани повтарящи се push известия и многоезични новини в обновения редактор. Повторенията могат да се ограничават, а според доставчика ръчно написаните езикови версии се запазват. Функцията е представена като налична, а не като пилот. Активирането и договорният обхват за конкретния профил трябва да се проверят.'],
        m: ['За съществуващите потребители това може да улесни повтарящата се редакционна работа. Не доказва спестяване на време в конкретния хотел.'],
        n: ['Започнете с прост редакционен списък с език, отговорник и дата на изтичане. После проверете едно информационно съобщение в тестова среда: точност, резервен език и навременно прекратяване. Повтарянето не прави остарялата информация вярна. Запазете връзката с персонала и избора на гостите относно известията.'] },
      { h: 'Проверявайте и сравненията, и пропуските в търсенето с ИИ.',
        p: [['Материал на Lumina от 17 декември', LUMINA], ' описва тест от 15 декември: по една заявка на английски в Google AI Mode от местоположение в САЩ за 34 дестинации. Четири отговора съдържат недостатъци на хотели, включително във Виена. Примерът от Бали показва непълно сравнение на басейни.'],
        m: ['Самото споменаване на хотела не показва дали гостите получават вярна цялостна представа. Тестът на доставчика не е представителен за Германия, Австрия и Швейцария, нито за България; честотата на тези отговори и ефектът върху резервациите са неизвестни.'],
        n: ['Проверете пет типични решения на гостите и запазете целите отговори, включително таблиците. Сравнете фактите със сайта си и данните в OTA каналите. Първо поправете доказуемите информационни пропуски, после проверете отново. От това не следва обещание за класиране или приходи.'] },
    ],
    srcH: 'Източници', srcDate: 'Проверено на 23.12.2026 г.', otherLang: 'Други езици',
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

export default function BlogIndustryBriefing20261221({ lang }) {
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
          datePublished: '2026-12-21',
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
            <Link to="/assessment" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors">
              {t.cta2}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
