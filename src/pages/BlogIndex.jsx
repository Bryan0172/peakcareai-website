import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLang } from '../context/LanguageContext'

// 02.12.2026 (BG-Umbau Stufe 2, PCAI): BG-Ansicht. Bei lang === 'bg' nur BG-Briefings und die fünf Artikel mit BG-Kopie,
// Titel/Teaser auf Bulgarisch (Felder title_bg / bg). ENTWURF, vor Livegang muttersprachliche Prüfung (dot/Andreas).
// Neue Briefings: Feld `bg` (Teaser) immer mitpflegen.

const CAL = 'https://calendly.com/peakcare-peak-care/ai-readiness-call-peak-care-ai'

const POSTS = [
  { to: '/blog/branchenbriefing-2026-12-28', lang: 'DE', date: '2026-12-28',
    title: 'Branchenbriefing 28. Dezember 2026',
    de: 'Canary und Clock verbinden Gästeprozesse mit dem PMS, Googles Dezember-Update lässt sich jetzt auswerten: zwei Prüfpunkte. Auch auf Englisch und Bulgarisch.',
    en: 'The Canary–Clock connection and assessing Google’s December update: two checks. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-12-28', lang: 'EN', date: '2026-12-28',
    title: 'Industry Briefing 28 December 2026',
    de: 'Englische Fassung des Branchenbriefings vom 28. Dezember.',
    en: 'The new Canary–Clock connection and Google’s December update, now ready for assessment: two sourced checks.' },
  { to: '/blog/branshov-obzor-2026-12-28', lang: 'BG', date: '2026-12-28',
    title: 'Браншов обзор, 28 декември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 28. Dezember.',
    en: 'Bulgarian edition of the 28 December industry briefing.',
    bg: 'Работи ли обменът на данни? Какво показват данните след актуализацията на Google? Две проверки.' },
  { to: '/blog/branchenbriefing-2026-12-21', lang: 'DE', date: '2026-12-21',
    title: 'Branchenbriefing 21. Dezember 2026',
    de: 'Mehrsprachige Nachrichten in Gastfreund und ein neuer Test der Google-KI-Suche: zwei Prüfpunkte. Auch auf Englisch und Bulgarisch.',
    en: 'Gastfreund’s multilingual messages and a new test of Google’s AI search: two checks. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-12-21', lang: 'EN', date: '2026-12-21',
    title: 'Industry Briefing 21 December 2026',
    de: 'Englische Fassung des Branchenbriefings vom 21. Dezember.',
    en: 'Gastfreund’s recurring multilingual messages and a new test of Google’s AI search: two sourced checks.' },
  { to: '/blog/branshov-obzor-2026-12-21', lang: 'BG', date: '2026-12-21',
    title: 'Браншов обзор, 21 декември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 21. Dezember.',
    en: 'Bulgarian edition of the 21 December industry briefing.',
    bg: 'Верни ли са езикът, срокът и сравнението на хотела? Две практически проверки.' },
  { to: '/blog/branchenbriefing-2026-12-14', lang: 'DE', date: '2026-12-14',
    title: 'Branchenbriefing 14. Dezember 2026',
    de: 'dailypoints Datenassistent, HotelRunners Booking.com-Status und Googles Frist für Aggregator-Feeds: drei Prüfpunkte. Auch auf Englisch und Bulgarisch.',
    en: 'dailypoint’s data assistant, HotelRunner’s Booking.com status and Google’s aggregator-feed deadline: three checks. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-12-14', lang: 'EN', date: '2026-12-14',
    title: 'Industry Briefing 14 December 2026',
    de: 'Englische Fassung des Branchenbriefings vom 14. Dezember.',
    en: 'dailypoint’s data assistant, HotelRunner’s Booking.com partner status and Google’s aggregator-feed deadline: three sourced checks.' },
  { to: '/blog/branshov-obzor-2026-12-14', lang: 'BG', date: '2026-12-14',
    title: 'Браншов обзор, 14 декември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 14. Dezember.',
    en: 'Bulgarian edition of the 14 December industry briefing.',
    bg: 'Използвайте данните целенасочено, проверете прехвърлянето към OTA и уточнете ролята си в Google. Три проверки за хотела.' },
  { to: '/blog/branchenbriefing-2026-12-07', lang: 'DE', date: '2026-12-07',
    title: 'Branchenbriefing 7. Dezember 2026',
    de: 'Direkte Hotelanbieter in Googles KI-Suche, Klicks und CTR für KI-Suche in Search Console, Ende einer KI-Übergangsfrist: drei Prüfpunkte. Auch auf Englisch und Bulgarisch.',
    en: 'Direct hotel providers in Google’s AI search, AI-search clicks in Search Console, the end of an AI transition period: three checks. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-12-07', lang: 'EN', date: '2026-12-07',
    title: 'Industry Briefing 7 December 2026',
    de: 'Englische Fassung des Branchenbriefings vom 7. Dezember.',
    en: 'Direct hotel providers in Google’s AI search, AI-search clicks and CTR in Search Console and an expired AI transition period: three sourced checks.' },
  { to: '/blog/branshov-obzor-2026-12-07', lang: 'BG', date: '2026-12-07',
    title: 'Браншов обзор, 7 декември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 7. Dezember.',
    en: 'Bulgarian edition of the 7 December industry briefing.',
    bg: 'Проверете откриваемостта в търсенето с ИИ, пътя към резервация и ясното информиране на гостите. Три проверки за седмицата.' },
  { to: '/blog/branchenbriefing-2026-11-30', lang: 'DE', date: '2026-11-30',
    title: 'Branchenbriefing 30. November 2026',
    de: 'Google-Core-Update abgeschlossen, Hotelanzeigen wechseln zu Search campaigns for Travel: zwei Prüfungen für Hotelteams. Auch auf Englisch und Bulgarisch.',
    en: 'Google core update complete, Hotel campaigns move to Search campaigns for Travel: two checks for hotel teams. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-11-30', lang: 'EN', date: '2026-11-30',
    title: 'Industry Briefing 30 November 2026',
    de: 'Englische Fassung des Branchenbriefings vom 30. November.',
    en: 'Google’s November core update is complete and Hotel campaigns move to Search campaigns for Travel: two sourced checks.' },
  { to: '/blog/branshov-obzor-2026-11-30', lang: 'BG', date: '2026-11-30',
    title: 'Браншов обзор, 30 ноември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 30. November.',
    en: 'Bulgarian edition of the 30 November industry briefing.',
    bg: 'Основната актуализация на Google приключи, хотелските реклами преминават към Search campaigns for Travel: две проверки за хотелските екипи.' },
  { to: '/blog/branchenbriefing-2026-11-09', lang: 'DE', date: '2026-11-09',
    title: 'Branchenbriefing 9. November 2026',
    de: 'Gästefeedback nach dem Check-out, Portfolio-Kalender für mehrere Häuser, Zimmertechnik am Check-in. Auch auf Englisch und Bulgarisch.',
    en: 'Guest feedback after checkout, a portfolio calendar across properties, room systems at check-in. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-11-09', lang: 'EN', date: '2026-11-09',
    title: 'Industry Briefing 9 November 2026',
    de: 'Englische Fassung des Branchenbriefings vom 9. November.',
    en: 'Guest feedback after checkout, a single calendar view across properties and room systems announced for check-in.' },
  { to: '/blog/branshov-obzor-2026-11-09', lang: 'BG', date: '2026-11-09',
    title: 'Браншов обзор, 9 ноември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 9. November.',
    en: 'Bulgarian edition of the 9 November industry briefing.',
    bg: 'Обратна връзка от гостите след напускане, общ календар за няколко хотела, системи в стаите при настаняване.' },
  { to: '/blog/branchenbriefing-2026-11-02', lang: 'DE', date: '2026-11-02',
    title: 'Branchenbriefing 2. November 2026',
    de: 'Ausweichwege bei Nachrichtenausfall, OTA-Inhalte für KI-Vergleiche, Nettobuchungen als Kennzahl. Auch auf Englisch und Bulgarisch.',
    en: 'Messaging fallback, OTA content for AI comparisons, net bookings as a metric. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-11-02', lang: 'EN', date: '2026-11-02',
    title: 'Industry Briefing 2 November 2026',
    de: 'Englische Fassung des Branchenbriefings vom 2. November.',
    en: 'Messaging fallback procedures, accurate OTA content for AI comparisons and net bookings as a revenue metric.' },
  { to: '/blog/branshov-obzor-2026-11-02', lang: 'BG', date: '2026-11-02',
    title: 'Браншов обзор, 2 ноември 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 2. November.',
    en: 'Bulgarian edition of the 2 November industry briefing.',
    bg: 'Резервни канали при прекъсване на съобщенията, съдържание в OTA платформите за сравнения с ИИ, нетните резервации като показател.' },
  { to: '/blog/branchenbriefing-2026-10-26', lang: 'DE', date: '2026-10-26',
    title: 'Branchenbriefing 26. Oktober 2026',
    de: 'Entscheidungsgrenzen für KI-Preise, Googles präzisierte Suchkontrollen, Cloudbeds und Muse. Auch auf Englisch und Bulgarisch.',
    en: 'Decision limits for AI pricing, Google\'s clarified search controls, Cloudbeds and Muse. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-10-26', lang: 'EN', date: '2026-10-26',
    title: 'Industry Briefing 26 October 2026',
    de: 'Englische Fassung des Branchenbriefings vom 26. Oktober.',
    en: 'AI pricing limits, Google search controls, the Cloudbeds Muse announcement and three checks for independent hotels.' },
  { to: '/blog/branshov-obzor-2026-10-26', lang: 'BG', date: '2026-10-26',
    title: 'Браншов обзор, 26 октомври 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 26. Oktober.',
    en: 'Bulgarian edition of the 26 October industry briefing.',
    bg: 'Граници на решенията при цените с ИИ, уточнените контроли за търсене на Google, Cloudbeds и Muse.' },
  { to: '/blog/branchenbriefing-2026-10-19', lang: 'DE', date: '2026-10-19',
    title: 'Branchenbriefing 19. Oktober 2026',
    de: 'Phishing mit Buchungsdaten, offizielle Sterne in KI-Antworten, erklärbare Preisempfehlungen. Auch auf Englisch und Bulgarisch.',
    en: 'Phishing with booking data, official stars in AI answers, explainable pricing. Also in English and Bulgarian.' },
  { to: '/blog/industry-briefing-2026-10-19', lang: 'EN', date: '2026-10-19',
    title: 'Industry Briefing 19 October 2026',
    de: 'Englische Fassung des Branchenbriefings vom 19. Oktober.',
    en: 'Booking-data phishing, hotel stars in AI answers, Mews pricing beta and four checks for independent hotels.' },
  { to: '/blog/branshov-obzor-2026-10-19', lang: 'BG', date: '2026-10-19',
    title: 'Браншов обзор, 19 октомври 2026 г.',
    de: 'Bulgarische Fassung des Branchenbriefings vom 19. Oktober.',
    en: 'Bulgarian edition of the 19 October industry briefing.',
    bg: 'Фишинг с данни от резервации, официални звезди в отговорите на ИИ, обясними препоръки за цените.' },
  { to: '/blog/eu-ai-act-provider-or-deployer', lang: 'EN', date: '2026-09-30',
    title: 'EU AI Act for hotels: provider or deployer?',
    title_bg: 'Регламентът за ИИ на ЕС за хотели: доставчик или внедрител?',
    de: 'Wessen Pflicht ist der KI-Hinweis im Gäste-Chat? Ein praktischer Test zu Art. 3 und Art. 50.',
    en: 'Whose duty is the AI disclosure in a guest chat? A practical test under Articles 3 and 50.',
    bg: 'Чие задължение е уведомлението за ИИ в чата с гости? Практически тест по членове 3 и 50.' },
  { to: '/blog/eu-ai-act-hotels-2026', lang: 'EN', date: '2026-05-02',
    title: 'EU AI Act Article 50: what hotels must disclose',
    title_bg: 'Регламентът за ИИ на ЕС, член 50: какво трябва да оповестяват хотелите',
    de: 'Welche KI-Systeme im Hotel betroffen sind und was dokumentiert werden sollte.',
    en: 'Which AI systems in a hotel are affected and what should be documented.',
    bg: 'Кои ИИ системи в хотела са засегнати и какво трябва да се документира.' },
  { to: '/blog/eu-ai-act-hotel-checklist-2026', lang: 'EN', date: '2026-05-27',
    title: 'EU AI Act hotel checklist: what to document',
    title_bg: 'Контролен списък за хотели по Регламента за ИИ на ЕС: какво да документирате',
    de: 'Was ein unabhängiges Haus dokumentieren sollte und was dafür ausreicht.',
    en: 'What an independent hotel should document and what counts as sufficient.',
    bg: 'Какво трябва да документира един независим хотел и какво е достатъчно.' },
  { to: '/blog/shadow-ai-hotels', lang: 'DE', date: '2026-05-18',
    title: 'Schatten-KI im Hotel: Was Ihr Team bereits nutzt',
    title_bg: 'Скритият ИИ в хотела: какво вече използва вашият екип',
    de: 'Welche KI Ihr Team schon im Alltag einsetzt und wie Sie Datenschutz und Verantwortung regeln.',
    en: 'Which AI your team already uses day to day, and how to settle data protection and responsibility.',
    bg: 'Какъв ИИ вашият екип вече използва в ежедневната работа и как да уредите защитата на данните и отговорността.' },
  { to: '/blog/hotel-ai-vendor-questions', lang: 'EN', date: '2026-05-27',
    title: 'Questions to ask any AI vendor before signing',
    title_bg: 'Въпроси към всеки доставчик на ИИ преди подписване',
    de: '15 Fragen zu Daten, Pflichten, Kosten und Umsetzung, bevor ein Hotel unterschreibt.',
    en: '15 questions on data, obligations, cost and implementation before a hotel signs.',
    bg: '15 въпроса за данните, задълженията, разходите и внедряването, преди хотелът да подпише.' },
]

// 06.12.2026 (BG-Pruefung, Prio A): Im BG-Modus Sprache der Originalfassung offen benennen.
const BG_LANG = { EN: 'на английски', DE: 'на немски', BG: 'BG' }
const BG_NOTE = { EN: 'Статия на английски език.', DE: 'Статия на немски език.' }

export default function BlogIndex() {
  const { lang } = useLang()
  const de = lang === 'de'
  const bg = lang === 'bg'
  const tx = bg
    ? { title: 'Статии: ИИ в хотела | Peak Care AI Consulting', h1: 'Статии: ИИ в хотела',
        intro: 'Как хотелите отговарят по-бързо на запитвания, как използват ИИ безопасно в екипа и какво всъщност изисква Регламентът за ИИ на ЕС.',
        upd: 'Актуализация', cta_h2: 'Въпроси за вашия хотел?', cta: 'Заявете безплатен 30-минутен разговор' }
    : de
    ? { title: 'Fachbeiträge: KI im Hotel | Peak Care AI Consulting', h1: 'Fachbeiträge: KI im Hotel',
        intro: 'Wie Hotels Anfragen schneller beantworten, KI im Team sicher einsetzen und was der EU AI Act tatsächlich verlangt.',
        upd: 'Stand', cta_h2: 'Fragen zu Ihrem Haus?', cta: 'Kostenloses Erstgespräch anfragen' }
    : { title: 'Articles: AI in hotels | Peak Care AI Consulting', h1: 'Articles: AI in hotels',
        intro: 'How hotels answer enquiries faster, use AI safely in the team, and what the EU AI Act actually requires.',
        upd: 'Updated', cta_h2: 'Questions about your hotel?', cta: 'Request a free initial call' }
  // BG: nur Einträge, die auf Bulgarisch vorliegen (BG-Briefings + Artikel mit BG-Kopie).
  const posts = bg ? POSTS.filter((p) => p.lang === 'BG' || p.title_bg) : POSTS

  return (
    <>
      <SEO
        title={tx.title}
        description={tx.intro}
        canonical="https://peakcareai.com/blog"
      />

      <section className="bg-navy-900 py-20">
        <div className="container-main">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">{tx.h1}</h1>
            <p className="text-white/65 text-lg leading-relaxed">{tx.intro}</p>
          </div>
        </div>
      </section>

      <section className="section-white">
        <div className="container-main">
          <ul className="max-w-3xl mx-auto divide-y divide-slate-100">
            {posts.map((p) => (
              <li key={p.to} className="py-6">
                <Link to={p.to} className="group block">
                  {/* 03.12.2026 (dot): BG-Fassungen der Fachartikel bis zur Pruefung heraus; Titel und Sprachkennung
                      zeigen die tatsaechlich ausgelieferte Originalfassung (EN/DE). title_bg bleibt fuer spaeter stehen. */}
                  <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">{tx.upd} {p.date} · {bg ? BG_LANG[p.lang] : p.lang}</p>
                  <h2 className="text-xl font-bold text-navy-900 group-hover:text-gold-600 mb-2">{p.title}</h2>
                  <p className="text-slate-600 leading-relaxed">{bg ? ((BG_NOTE[p.lang] ? BG_NOTE[p.lang] + ' ' : '') + (p.bg || p.en)) : de ? p.de : p.en}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-900 py-20">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white mb-8">{tx.cta_h2}</h2>
          <a href={CAL} target="_blank" rel="noopener noreferrer" className="btn-primary">{tx.cta}</a>
        </div>
      </section>
    </>
  )
}
