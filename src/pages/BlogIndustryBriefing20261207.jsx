import { Link } from 'react-router-dom'
import BriefingSignupBox from '../components/BriefingSignupBox'
import SEO from '../components/SEO'

// Branchenbriefing 07.12.2026 in drei festen Sprachfassungen (DE/EN/BG), je eigene Route.
// Text: dot-Delta CHATGPT-PCAI-BRANCHENBRIEF-20261207-V1, oeffentliche Fassungen (Wortlaut unveraendert), direkte Quellenlinks im Text.
// Sichtbare KI-Unterstuetzungsangabe (byline) laut Paket beibehalten. Aufbau wie BlogIndustryBriefing20261130.

export const BRIEFING_ROUTES = {
  de: '/blog/branchenbriefing-2026-12-07',
  en: '/blog/industry-briefing-2026-12-07',
  bg: '/blog/branshov-obzor-2026-12-07',
}

const UPDATES = 'https://developers.google.com/search/updates'
const SUPPLIER = 'https://developers.google.com/search/docs/appearance/supplier-feature'
const INSIGHTS = 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights'
const FAQ50 = 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act'
const GUIDE = 'https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations'

const SOURCES = [
  { label: 'Google Search Central, Search updates (4 December 2026)', url: UPDATES },
  { label: 'Google Search Central, Supplier feature', url: SUPPLIER },
  { label: 'Google Search Central Blog, 1 December 2026', url: INSIGHTS },
  { label: 'European Commission, FAQ: Transparency obligations under Article 50 AI Act', url: FAQ50 },
  { label: 'European Commission, Guidelines on AI transparency obligations', url: GUIDE },
]

// Textteile: String oder [Linktext, URL]
const T = {
  de: {
    seoTitle: 'Branchenbriefing 7. Dezember 2026: Hotelanbieter in Googles KI-Suche, KI-Klicks in Search Console, Art. 50 AI Act | Peak Care AI Consulting',
    desc: 'Direkte Hotelanbieter in Googles KI-Suche, Klicks und CTR für KI-Suche in Search Console und das Ende einer KI-Übergangsfrist: drei Prüfpunkte für Hotelteams, mit Quellen.',
    crumb: 'Branchenbriefing', badge: 'Branchenbriefing', date: '7. Dezember 2026',
    h1: 'Hotel-Tech-Briefing', h1b: '7. Dezember 2026',
    byline: 'Von Peak Care AI Consulting · KI-gestützt recherchiert und redaktionell aufbereitet.',
    lead: 'Gäste brauchen richtige Informationen und einen erreichbaren Menschen. Hotelteams brauchen überprüfbare Daten, bevor sie neue Technik einkaufen. Drei aktuelle Prüfpunkte betreffen Auffindbarkeit, Messung und transparente KI-Kommunikation.',
    meaning: 'Bedeutung – unsere Einschätzung', practice: 'Schritt',
    items: [
      { h: 'Zusätzliche Darstellung für direkte Hotelanbieter in Googles KI-Suche.',
        p: ['Im ', ['Änderungsprotokoll vom 4. Dezember', UPDATES], ' bestätigt Google die Verfügbarkeit der Aggregator- und Supplier-Darstellungen auch in AI Mode und AI Overviews. Laut ', ['Supplier-Dokumentation', SUPPLIER], ' kann die Darstellung direkter Anbieter neben Aggregatoren erscheinen, wenn die Aggregator-Darstellung eingeblendet wird. Sie gilt für EWR-Nutzer, also auch in Deutschland und Österreich. Das schließt Schweizer Nutzer nicht pauschal ein; Schweizer Hotels mit EWR-Zielgruppe können dennoch betroffen sein. Die Einbeziehung der Website in generative Suchfunktionen ist Voraussetzung.'],
        m: ['Ein zusätzlicher möglicher Direktzugang verdient eine Prüfung, ohne zusätzliche Buchungen zu versprechen.'],
        n: ['Lassen Sie zunächst Einstellungen, crawlbare Hotelinformationen und den Übergang zur Buchung prüfen. Zusätzliche Feeds sind nicht generell erforderlich. Eine mögliche Zulassung garantiert keine Einblendung.'] },
      { h: 'Klicks und CTR für KI-Suche in Search Console.',
        p: ['Google ergänzt laut ', ['Mitteilung vom 1. Dezember', INSIGHTS], ' Klicks und Klickrate in den generativen Leistungsberichten. KI-Suchanfragengruppen und zusammengefasste Property-Gruppen werden dagegen zunächst schrittweise freigeschaltet. Der Impressionenanteil je Suchanfragengruppe erscheint erst über 100 Impressionen und nur als Bandbreite.'],
        m: ['Sichtbarkeit lässt sich bei freigeschalteten Konten besser prüfen; Klicks sind noch kein Buchungsumsatz.'],
        n: ['Nutzen Sie zuerst vorhandene Berichte. Dokumentieren Sie für einen begrenzten Test Datenverfügbarkeit und Buchungsübergang. Leiten Sie aus kleinen Fallzahlen keine Wirkung ab; ein zusätzlicher KI-Dienst ist für diesen ersten Check nicht nötig.'] },
      { h: 'Begrenzte KI-Übergangsfrist endete am 2. Dezember.',
        p: ['Die ', ['Kommissions-FAQ', FAQ50], ' nennt diesen Termin für die Kennzeichnungs- und Erkennbarkeitspflicht nach Artikel 50(2) bei erfassten Systemen, die vor dem 2. August auf den Markt kamen. Die FAQ ist älter; aktuell ist der Fristablauf. Die ', ['Leitlinienseite', GUIDE], ' wurde am 1. Dezember aktualisiert.'],
        m: ['Hotel und Systemanbieter müssen ihre jeweilige Rolle klären; nicht jede Anbieterpflicht wird zur Hotelpflicht. DE/AT sind EU-Märkte, Schweizer Fälle brauchen eine Prüfung des EU-Bezugs.'],
        n: ['Fragen Sie Ihren Anbieter nach einem Nachweis für die eingesetzte Version. Prüfen Sie bei direkter KI-Kommunikation eine klare Information zu Beginn und einen erreichbaren menschlichen Ansprechpartner. Der Interaktionshinweis gilt grundsätzlich bereits seit August; er ist keine neue Dezemberpflicht.'] },
    ],
    closing: 'Peak Care AI Consulting unterstützt Hotels dabei, Daten, Schnittstellen und Zuständigkeiten vor der Automatisierung zu prüfen. Entscheidend ist, ob ein Prozess im Alltag funktioniert und sein Ergebnis überprüfbar bleibt.',
    srcH: 'Quellen', srcDate: 'Stand 07.12.2026', otherLang: 'Weitere Sprachen',
    ctaH: 'Wie steht Ihr Haus bei diesen drei Punkten?',
    ctaP: 'Peak Care AI Consulting unterstützt Hotels bei AI-Readiness-Assessments, Schnittstellen und Workflow-Automatisierung.',
    cta: 'Gespräch anfragen', cta2: 'AI-Readiness-Assessment',
  },
  en: {
    seoTitle: 'Industry Briefing 7 December 2026: direct hotel providers in Google’s AI search, AI clicks in Search Console, Article 50 AI Act | Peak Care AI Consulting',
    desc: 'Direct hotel providers in Google’s AI search, AI-search clicks and CTR in Search Console and the end of an AI transition period: three sourced checks for hotel teams.',
    crumb: 'Industry Briefing', badge: 'Industry Briefing', date: '7 December 2026',
    h1: 'Hotel Technology Briefing', h1b: '7 December 2026',
    byline: 'By Peak Care AI Consulting · Researched and editorially prepared with AI assistance.',
    lead: 'Guests need accurate information and access to a person. Hotel teams need verifiable data before buying more technology. Three current checks concern discovery, measurement and transparent AI communication.',
    meaning: 'Implication — our assessment', practice: 'Action',
    items: [
      { h: 'An additional display for direct hotel providers in Google’s AI search.',
        p: ['Google’s ', ['4 December change log', UPDATES], ' confirms that aggregator and supplier features are now available in AI Mode and AI Overviews too. Its ', ['supplier documentation', SUPPLIER], ' says direct-provider results can appear alongside aggregators when the aggregator feature appears. This applies to users in the EEA, including Germany and Austria. It does not automatically include Swiss users; Swiss hotels serving EEA travellers may still be relevant. The website must be included in Search generative AI features.'],
        m: ['Another possible direct route merits checking, without promising more bookings.'],
        n: ['Start by reviewing existing settings, crawlable hotel information and the handoff to booking. Additional feeds are not universally required. Eligibility does not guarantee display.'] },
      { h: 'AI-search clicks and CTR in Search Console.',
        p: ['Google’s ', ['1 December announcement', INSIGHTS], ' adds clicks and click-through rate to generative AI performance reports. AI query groups and consolidated property groups, however, are initially rolling out to subsets. Impression share for a query group is shown only above 100 impressions and as a range.'],
        m: ['Eligible accounts can examine visibility more clearly; clicks are not booking revenue.'],
        n: ['Use existing reports first. In a limited test, document data availability and the booking handoff. Avoid drawing impact conclusions from small samples; this first check does not require an additional AI service.'] },
      { h: 'A limited AI transition period ended on 2 December.',
        p: ['The ', ['European Commission’s FAQ', FAQ50], ' sets that date for the marking and detectability obligation under Article 50(2) for covered systems placed on the market before 2 August. The FAQ is older; the deadline’s expiry is the current development. The ', ['guidelines page', GUIDE], ' was updated on 1 December.'],
        m: ['The hotel and system supplier must establish their respective roles; a provider obligation does not automatically become a hotel obligation. Germany and Austria are EU markets; Swiss cases require an assessment of the EU connection.'],
        n: ['Ask your supplier for evidence relating to the deployed version. For direct AI communication, check that guests receive a clear notice at the start and can reach a person. The interaction notice generally already applied from August; it is not a new December obligation.'] },
    ],
    closing: 'Peak Care AI Consulting helps hotels assess data, integrations and ownership before automating. A useful workflow must work in daily operations and produce results that can be checked.',
    srcH: 'Sources', srcDate: 'Checked 7 December 2026', otherLang: 'Other languages',
    ctaH: 'Where does your property stand on these three points?',
    ctaP: 'Peak Care AI Consulting supports hotels with AI readiness assessments, integrations and workflow automation.',
    cta: 'Request a conversation', cta2: 'AI readiness assessment',
  },
  bg: {
    seoTitle: 'Браншов обзор 7 декември 2026 г.: директни хотелски доставчици в търсенето с ИИ на Google, кликвания в Search Console, член 50 от Акта за ИИ | Peak Care AI Consulting',
    desc: 'Директните хотелски доставчици в търсенето с ИИ на Google, кликвания и CTR в Search Console и изтекъл преходен срок за ИИ: три проверки с източници за хотелските екипи.',
    crumb: 'Браншов обзор', badge: 'Браншов обзор', date: '7 декември 2026 г.',
    h1: 'Браншов обзор на Peak Care AI Consulting', h1b: '7 декември 2026 г.',
    byline: 'От Peak Care AI Consulting · Проучен и редакционно подготвен с помощта на изкуствен интелект.',
    lead: 'Гостите имат нужда от точна информация и възможност да се свържат с човек. Хотелските екипи се нуждаят от проверими данни, преди да купуват нови технологии. Три актуални проверки засягат откриваемостта, измерването и прозрачната комуникация с изкуствен интелект.',
    meaning: 'Значение — наша преценка', practice: 'Стъпка',
    items: [
      { h: 'Допълнително представяне на директните хотелски доставчици в търсенето с ИИ на Google.',
        p: ['В ', ['списъка с промени от 4 декември', UPDATES], ' Google потвърждава, че функциите за агрегатори и директни доставчици вече са достъпни и в AI Mode и AI Overviews. Според ', ['документацията за доставчиците', SUPPLIER], ' резултатите за директни доставчици могат да се показват до тези на агрегаторите, когато се показва функцията за агрегатори. Това важи за потребители в ЕИП, включително България, Германия и Австрия. Не включва автоматично потребителите в Швейцария; швейцарски хотели, обслужващи гости от ЕИП, все пак могат да бъдат засегнати. Сайтът трябва да е включен в генеративните функции на Google Search.'],
        m: ['Допълнителен възможен пряк път до хотела заслужава проверка, без обещание за повече резервации.'],
        n: ['Проверете съществуващите настройки, информацията за хотела, достъпна за обхождане, и прехода към резервация. Допълнителни емисии с данни не са задължителни във всички случаи. Допустимостта не гарантира показване.'] },
      { h: 'Кликвания и CTR за търсене с ИИ в Search Console.',
        p: ['В ', ['съобщение от 1 декември', INSIGHTS], ' Google добавя кликвания и честота на кликване към отчетите за генеративен ИИ. Групите от заявки за ИИ и обобщените групи от собствености обаче първоначално се въвеждат поетапно за част от профилите. Делът на импресиите за група заявки се показва само при повече от 100 импресии и като диапазон.'],
        m: ['При профили с достъп видимостта може да се проследява по-добре; кликванията не са приходи от резервации.'],
        n: ['Използвайте първо наличните отчети. В ограничен тест документирайте наличието на данни и прехода към резервационната система. Не правете изводи за ефект от малки извадки; за тази първа проверка не е нужна допълнителна ИИ услуга.'] },
      { h: 'Ограничен преходен срок за ИИ изтече на 2 декември.',
        p: [['Въпросите и отговорите на Европейската комисия', FAQ50], ' посочват тази дата за задължението за маркиране и разпознаваемост по член 50, параграф 2 за обхванатите системи, пуснати на пазара преди 2 август. Документът е по-стар; актуалното събитие е изтичането на срока. ', ['Страницата с насоки', GUIDE], ' е обновена на 1 декември.'],
        m: ['Хотелът и доставчикът трябва да уточнят ролите си; задължение на доставчика не става автоматично задължение на хотела. България, Германия и Австрия са пазари в ЕС; за швейцарските случаи трябва да се провери връзката с ЕС.'],
        n: ['Поискайте доказателство за използваната версия от доставчика. При пряка комуникация с ИИ проверете ясното уведомяване още в началото и възможността за връзка с човек. Уведомяването при взаимодействие по принцип се прилага още от август, а не е ново декемврийско задължение.'] },
    ],
    closing: 'Peak Care AI Consulting подпомага хотелите при проверка на данните, интеграциите и отговорностите преди автоматизация. Полезният процес трябва да работи в ежедневието и резултатите му да могат да се проверяват.',
    srcH: 'Източници', srcDate: 'Проверено на 07.12.2026 г.', otherLang: 'Други езици',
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

export default function BlogIndustryBriefing20261207({ lang }) {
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
          datePublished: '2026-12-07',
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
