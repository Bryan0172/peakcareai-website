import { Link } from 'react-router-dom'
import BriefingSignupBox from '../components/BriefingSignupBox'
import SEO from '../components/SEO'

// Branchenbriefing 14.12.2026 in drei festen Sprachfassungen (DE/EN/BG), je eigene Route.
// Text: dot-Delta CHATGPT-PCAI-BRANCHENBRIEF-20261214-V1, oeffentliche Fassungen (Wortlaut unveraendert), direkte Quellenlinks im Text.
// Sichtbare KI-Unterstuetzungsangabe (byline) laut Paket beibehalten. Aufbau wie BlogIndustryBriefing20261207, ohne Schlusskasten (im Paket keiner).

export const BRIEFING_ROUTES = {
  de: '/blog/branchenbriefing-2026-12-14',
  en: '/blog/industry-briefing-2026-12-14',
  bg: '/blog/branshov-obzor-2026-12-14',
}

const DAILYPOINT = 'https://www.dailypoint.com/newsroom/press/dailypoint-launches-ai-agent-hotel-teams-can-now-talk-to-their-guest-data'
const HOTELRUNNER = 'https://hotelrunner.com/en/news/corporate/booking-com-seamless-experience/'
const FEEDS = 'https://support.google.com/hotelprices/answer/18988713'
const SUPPLIER = 'https://developers.google.com/search/docs/appearance/supplier-feature'

const SOURCES = [
  { label: 'dailypoint, 9 December 2026', url: DAILYPOINT },
  { label: 'HotelRunner, 9 December 2026', url: HOTELRUNNER },
  { label: 'Google Hotel Center Help, 2 December 2026', url: FEEDS },
  { label: 'Google Search Central, Supplier feature', url: SUPPLIER },
]

// Textteile: String oder [Linktext, URL]
const T = {
  de: {
    seoTitle: 'Branchenbriefing 14. Dezember 2026: dailypoint AI Agent, HotelRunner und Booking.com, Googles Frist für Aggregator-Feeds | Peak Care AI Consulting',
    desc: 'dailypoints Datenassistent, HotelRunners Booking.com-Partnerstatus und Googles Frist für Aggregator-Feeds: drei Prüfpunkte für Hotelteams, mit Quellen.',
    crumb: 'Branchenbriefing', badge: 'Branchenbriefing', date: '14. Dezember 2026',
    h1: 'Hotel-Tech-Briefing', h1b: '14. Dezember 2026',
    byline: 'Von Peak Care AI Consulting · KI-gestützt recherchiert und redaktionell aufbereitet.',
    lead: 'Gäste brauchen richtige Angebote und zuverlässigen Service. Hotelteams brauchen weniger unnötige Such- und Doppelarbeit. Zwei aktuelle Anbietermeldungen und ein älterer Fristenhinweis verdienen deshalb eine konkrete Prüfung.',
    meaning: 'Bedeutung – unsere Einschätzung', practice: 'Schritt',
    items: [
      { h: 'dailypoint veröffentlicht einen Datenassistenten.',
        p: ['Laut ', ['Mitteilung vom 9. Dezember', DAILYPOINT], ' ist der AI Agent für alle dailypoint-Kunden verfügbar; die Verbindung zu externen Assistenten über den eigenen MCP-Server wird als Add-on angeboten. Das erweitert die bereits früher eingeführte MCP-Unterstützung.'],
        m: ['Für Hotels mit diesem System kann ein anderer Zugriff auf vorhandene Gästedaten hilfreich sein. Konkrete Freischaltung und Vertragsumfang bleiben im Hotel zu prüfen. Eine unabhängige Zeitersparnis ist nicht belegt.'],
        n: ['Vergleichen Sie zuerst einen bestehenden Bericht mit einer klar begrenzten Abfrage anhand von Testdaten. Prüfen Sie Richtigkeit, Rollenrechte und Aufwand einschließlich Korrekturen. Gäste müssen einen Menschen erreichen können; sensible Daten gehören nicht ungeprüft in zusätzliche Assistenten.'] },
      { h: 'HotelRunner meldet einen erweiterten Booking.com-Partnerstatus.',
        p: ['Der Anbieter ', ['meldet am 9. Dezember', HOTELRUNNER], ' den Status „Seamless Experience“. Die Bewertung umfasst zentrale Schnittstellen, unter anderem für Raten, Verfügbarkeit, Inhalte und Zahlungen. Das Meldedatum belegt nicht den erstmaligen Start jeder Funktion.'],
        m: ['Für Hotels, die HotelRunner bereits nutzen, ist das Anlass, doppelte Pflege zu überprüfen. Der Status garantiert weder weniger Überbuchungen im eigenen Betrieb noch mehr Direktbuchungen.'],
        n: ['Lassen Sie für Ihr Konto dokumentieren, welche Änderungen tatsächlich übertragen werden und welche Ausnahmen bleiben. Prüfen Sie den Übertragungsnachweis einer ohnehin anstehenden Änderung. Erfinden Sie keine Live-Buchung für einen Test.'] },
      { h: 'Fristenhinweis: Googles Übergang für Aggregator-Feeds läuft Ende 2026 aus.',
        p: ['Die ', ['Google-Hilfe vom 2. Dezember', FEEDS], ' nennt für den Übergang zum POI-Feed einen Konverter bis Jahresende. Dies ist keine neue Meldung aus dieser Woche. Sie betrifft die Aggregator-Teilnahme für EWR-Nutzer, etwa in Deutschland und Österreich. Die separate ', ['Supplier-Dokumentation', SUPPLIER], ' verlangt für einzelne direkte Anbieter weiterhin keinen zusätzlichen Feed über crawlbare Inhalte hinaus.'],
        m: ['Verwechselte Rollen könnten unnötige Integrationskosten verursachen.'],
        n: ['Klären Sie mit Ihrem Distributionspartner, ob Sie überhaupt unter den Aggregator-Pfad fallen und wer gegebenenfalls den Übergang übernimmt. Daraus folgt kein pauschaler Feed-Auftrag an jedes Hotel und kein Rankingversprechen.'] },
    ],
    srcH: 'Quellen', srcDate: 'Stand 14.12.2026', otherLang: 'Weitere Sprachen',
    ctaH: 'Wie steht Ihr Haus bei diesen drei Punkten?',
    ctaP: 'Peak Care AI Consulting unterstützt Hotels bei AI-Readiness-Assessments, Schnittstellen und Workflow-Automatisierung.',
    cta: 'Gespräch anfragen', cta2: 'AI-Readiness-Assessment',
  },
  en: {
    seoTitle: 'Industry Briefing 14 December 2026: dailypoint AI Agent, HotelRunner and Booking.com, Google’s aggregator-feed deadline | Peak Care AI Consulting',
    desc: 'dailypoint’s data assistant, HotelRunner’s Booking.com partner status and Google’s aggregator-feed deadline: three sourced checks for hotel teams.',
    crumb: 'Industry Briefing', badge: 'Industry Briefing', date: '14 December 2026',
    h1: 'Hotel Technology Briefing', h1b: '14 December 2026',
    byline: 'By Peak Care AI Consulting · Researched and editorially prepared with AI assistance.',
    lead: 'Guests need accurate offers and reliable service. Hotel teams need less unnecessary searching and duplicate work. Two current vendor announcements and an older deadline notice warrant practical checks.',
    meaning: 'Implication — our assessment', practice: 'Action',
    items: [
      { h: 'dailypoint releases a data assistant.',
        p: ['Its ', ['9 December announcement', DAILYPOINT], ' says the AI Agent is available to all dailypoint customers; access from external assistants through its own MCP server is offered as an add-on. This extends earlier MCP support.'],
        m: ['Hotels already using the system may benefit from another way to access existing guest information. Account activation and contractual scope still need checking. Independent evidence of time savings is not provided.'],
        n: ['First compare an existing report with a narrowly defined query using test data. Check accuracy, role permissions and effort including corrections. Guests must retain access to a person; do not send sensitive information to additional assistants without assessment.'] },
      { h: 'HotelRunner reports an enhanced Booking.com partner status.',
        p: ['The company ', ['announced “Seamless Experience” status on 9 December', HOTELRUNNER], '. The assessment covers core interfaces, including rates, availability, content and payments. The announcement date does not establish when each function first launched.'],
        m: ['Hotels already using HotelRunner have a reason to review duplicate administration. The status does not guarantee fewer overbookings at a particular property or more direct bookings.'],
        n: ['Have the functions and remaining exceptions documented for your account. Check the transfer record of an operational change that is already due. Do not invent a live booking for testing.'] },
      { h: 'Deadline reminder: Google’s aggregator-feed transition ends in late 2026.',
        p: [['Google’s 2 December help notice', FEEDS], ' describes a converter for the transition to POI feeds through year-end. This is not a new announcement from the past week. It concerns aggregator participation for EEA users, including Germany and Austria. The separate ', ['supplier documentation', SUPPLIER], ' still says individual direct providers do not need additional data beyond crawlable content.'],
        m: ['Confusing these roles could create unnecessary integration costs.'],
        n: ['Ask your distribution partner whether the aggregator route applies and who would handle any transition. This is not a universal feed requirement for every hotel, nor a ranking promise.'] },
    ],
    srcH: 'Sources', srcDate: 'Checked 14 December 2026', otherLang: 'Other languages',
    ctaH: 'Where does your property stand on these three points?',
    ctaP: 'Peak Care AI Consulting supports hotels with AI readiness assessments, integrations and workflow automation.',
    cta: 'Request a conversation', cta2: 'AI readiness assessment',
  },
  bg: {
    seoTitle: 'Браншов обзор 14 декември 2026 г.: AI Agent на dailypoint, HotelRunner и Booking.com, срокът за агрегаторните емисии на Google | Peak Care AI Consulting',
    desc: 'Асистентът за данни на dailypoint, партньорският статус на HotelRunner с Booking.com и срокът за агрегаторните емисии на Google: три проверки с източници за хотелските екипи.',
    crumb: 'Браншов обзор', badge: 'Браншов обзор', date: '14 декември 2026 г.',
    h1: 'Хотелски технологии: седмичен обзор', h1b: '14 декември 2026 г.',
    byline: 'От Peak Care AI Consulting · Проучен и редакционно подготвен с помощта на изкуствен интелект.',
    lead: 'Гостите имат нужда от точни оферти и надеждно обслужване. Хотелските екипи имат нужда от по-малко излишно търсене и дублирана работа. Две актуални съобщения на доставчици и едно по-старо напомняне за срок заслужават конкретна проверка.',
    meaning: 'Значение — наша преценка', practice: 'Стъпка',
    items: [
      { h: 'dailypoint пуска асистент за работа с данни.',
        p: ['Според ', ['съобщението от 9 декември', DAILYPOINT], ' AI Agent е достъпен за всички клиенти на dailypoint; връзката с външни асистенти чрез собствения MCP сървър се предлага като допълнение. Това надгражда по-рано въведената поддръжка на MCP.'],
        m: ['За хотелите, които вече използват системата, друг начин за достъп до наличните данни за гостите може да бъде полезен. Активирането и договорният обхват трябва да се проверят за конкретния хотел. Независимо доказано спестяване на време не е посочено.'],
        n: ['Първо сравнете съществуващ отчет с ясно ограничена заявка с тестови данни. Проверете точността, правата на ролите и времето за работа, включително корекциите. Гостите трябва да могат да се свържат с човек; не изпращайте чувствителни данни към допълнителни асистенти без проверка.'] },
      { h: 'HotelRunner съобщава за разширен партньорски статус с Booking.com.',
        p: ['Компанията ', ['обявява статуса „Seamless Experience“ на 9 декември', HOTELRUNNER], '. Оценката обхваща основни интерфейси, включително цени, наличности, съдържание и плащания. Датата на съобщението не доказва кога всяка функция е заработила за първи път.'],
        m: ['Хотелите, които вече използват HotelRunner, имат повод да проверят дублираната работа. Статусът не гарантира по-малко свръхрезервации в конкретния хотел или повече директни резервации.'],
        n: ['Поискайте описание на функциите и оставащите изключения за своя профил. Проверете записа за прехвърляне на реална, така или иначе предстояща промяна. Не създавайте фиктивна резервация в работещата система за тест.'] },
      { h: 'Напомняне за срок: преходът за агрегаторните емисии на Google приключва в края на 2026 г.',
        p: [['Помощната страница на Google от 2 декември', FEEDS], ' посочва конвертор за прехода към POI емисии до края на годината. Това не е новина от изминалата седмица. Отнася се до участието на агрегатори за потребители в ЕИП, включително България, Германия и Австрия. Отделната ', ['документация за директни доставчици', SUPPLIER], ' продължава да посочва, че не са нужни допълнителни данни извън достъпното чрез обхождане съдържание.'],
        m: ['Смесването на ролите може да доведе до ненужни разходи за интеграция.'],
        n: ['Уточнете с партньора по дистрибуция дали агрегаторният път въобще е приложим и кой би поел прехода. Това не е общо изискване за нова емисия към всеки хотел и не обещава по-добро класиране.'] },
    ],
    srcH: 'Източници', srcDate: 'Проверено на 14.12.2026 г.', otherLang: 'Други езици',
    ctaH: 'Как е подготвен вашият хотел по тези три въпроса?',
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

export default function BlogIndustryBriefing20261214({ lang }) {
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
          datePublished: '2026-12-14',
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
