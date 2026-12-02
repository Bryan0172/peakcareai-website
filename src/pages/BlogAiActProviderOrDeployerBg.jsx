// ENTWURF PCAI 02.12.2026 · BG-Kopie von src/pages/BlogAiActProviderOrDeployer.jsx (Branch bg-gesamtseite). Code unverändert, nur Texte übersetzt. Vor Livegang muttersprachliche BG-Prüfung (dot/Andreas).
// PRÜFEN: Im Original enthält die JSON-LD-Frage 3 die Zeichenfolge \\\"obvious\\\" (im Ergebnis sichtbarer Backslash). In der BG-Kopie durch „очевидно“ ersetzt, ohne Escapes. Original ggf. ebenfalls korrigieren.
// PRÜFEN: JSON-LD-FAQ 4 sagt „in the hotel“, die sichtbare FAQ „in the house“; beides mit „в хотела“ übersetzt. „house“ im ganzen Text als „хотел“ übersetzt.
// PRÜFEN: Bulgarische Bezeichnungen nach amtlicher Fassung der Verordnung (EU) 2024/1689: „доставчик“, „внедрител“, „пуска в действие“; Artikelangaben als „член 3, точка 3“ und „член 50, параграф 1“. lang/inLanguage auf „bg“ gesetzt.
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function BlogAiActProviderOrDeployerBg() {
  return (
    <>
      <SEO
        lang="bg"
        title="Регламентът за ИИ на ЕС за хотели: доставчик или внедрител? | peakcareai.com"
        description="Чие задължение е разкриването на ИИ в чата с гости? Решава името на прозореца на чата. Ориентация по член 3, точка 3 и член 50, параграф 1 от Регламента за ИИ на ЕС (EU AI Act)."
        ogTitle="Регламентът за ИИ на ЕС за хотели: доставчик или внедрител?"
        ogDescription="Името на прозореца на чата решава чие задължение е разкриването на ИИ. Практически тест за асистентите за гости в хотелите по член 3, точка 3 и член 50, параграф 1."
        type="article"
        canonical="https://peakcareai.com/blog/eu-ai-act-provider-or-deployer"
        jsonLd={[{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Регламентът за ИИ на ЕС за хотели: доставчик или внедрител сте на своя асистент за гости?",
          "inLanguage": "bg",
          "author": { "@type": "Person", "name": "Andreas Donner", "url": "https://peakcareai.com/about" },
          "publisher": { "@type": "Organization", "name": "Peak Care AI", "url": "https://peakcareai.com" },
          "datePublished": "2026-09-30",
          "keywords": "Регламент за ИИ доставчик внедрител, EU AI Act provider deployer, член 3 Регламент за ИИ, член 50 Регламент за ИИ, разкриване на ИИ в хотел, чатбот за гости Регламент за ИИ, съответствие на асистент за гости в хотел",
          "description": "Чие задължение е разкриването на ИИ в чата с гости? Ориентация по член 3, точка 3 и член 50, параграф 1 от Регламента за ИИ на ЕС за асистентите за гости в хотелите."
        }, {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Важи ли това еднакво за асистента на уебсайта и за този в WhatsApp?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Задължението не зависи от канала, а от това дали гостът говори пряко със система с ИИ. Чатът на уебсайта, месинджърът и телефонните съобщения се разглеждат всеки поотделно."
              }
            },
            {
              "@type": "Question",
              "name": "Достатъчна ли е бележка в импресума или в политиката за поверителност?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Задължението цели гостът да може да го разпознае по време на разговора. Затова бележка на друго място е слаба защита. Решаващо е какво вижда гостът в прозореца на чата."
              }
            },
            {
              "@type": "Question",
              "name": "Важи ли изключението „очевидно“ за асистент с човешко собствено име?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Човешко собствено име, снимка или естествен разговорен тон говорят против това да е очевидно. Който се позовава на изключението, трябва да може да го обоснове писмено."
              }
            },
            {
              "@type": "Question",
              "name": "Кой в хотела трябва да изясни това?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Който е избрал асистента или му е дал име, знае договорния път до агенцията или производителя. Класификацията трябва да се запише веднъж, с дата."
              }
            }
          ]
        }]}
      />

      {/* HERO */}
      <section className="bg-navy-900 py-16">
        <div className="container-main max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <Link to="/" className="text-white/40 hover:text-white/70 text-sm transition-colors">Начало</Link>
            <span className="text-white/20">/</span>
            <Link to="/blog/eu-ai-act-hotels-2026" className="text-white/40 hover:text-white/70 text-sm transition-colors">Ръководство за Регламента за ИИ на ЕС</Link>
            <span className="text-white/20">/</span>
            <span className="text-gold-400 text-sm">Доставчик или внедрител</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Член 3, точка 3 и член 50, параграф 1
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            Регламентът за ИИ на ЕС за хотели:<br />
            <span className="text-gold-400">доставчик или внедрител сте на своя асистент за гости?</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-6">
            Чие задължение е разкриването на ИИ в чата с гости? Решава името на прозореца на чата.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
            <span>Автор: <strong className="text-white/70">Андреас Донер</strong></span>
            <span>·</span>
            <span>септември 2026 г.</span>
            <span>·</span>
            <span>5 минути четене</span>
          </div>
        </div>
      </section>

      {/* ARTICLE */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 max-w-5xl mx-auto">

            <article className="lg:col-span-3 prose prose-slate max-w-none">

              <p className="text-lg text-slate-700 leading-relaxed font-medium">
                От 2 август 2026 г. гост, който разговаря с ИИ асистент, трябва да може да разбере, че това е машина.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Член 50, параграф 1 от Регламента за ИИ на ЕС (EU AI Act) възлага това задължение на <strong>доставчика</strong> на системата, а не на
                този, който само я използва. Изключението обхваща онова, което вече е очевидно от обстоятелствата за един
                разумно добре информиран човек.
              </p>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Контролният въпрос: чие име стои на прозореца на чата?</h2>
              <p className="text-slate-600 leading-relaxed">
                Съгласно член 3, точка 3 доставчик е този, който разработва система с ИИ или възлага разработването ѝ и я пуска
                в действие под свое име или търговска марка. Внедрител е този, който използва система на своя
                отговорност, без да я предоставя в този смисъл.
              </p>

              <div className="overflow-x-auto my-8">
                <table className="w-full text-sm border border-slate-200 rounded-xl overflow-hidden">
                  <thead>
                    <tr className="bg-navy-900 text-white">
                      <th className="text-left px-5 py-4 font-semibold">Ситуация</th>
                      <th className="text-left px-5 py-4 font-semibold">Вероятна класификация</th>
                      <th className="text-left px-5 py-4 font-semibold">Какво следва</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white">
                      <td className="px-5 py-4 text-slate-600 align-top">Асистент консиерж с име „Попитайте Анна“ (Ask Anna) на собствения уебсайт на хотела, създаден или адаптиран от агенция и пуснат под името на хотела</td>
                      <td className="px-5 py-4 text-slate-600 align-top font-semibold">Хотелът е доставчик на системата</td>
                      <td className="px-5 py-4 text-slate-600 align-top">Разкриването „говорите с ИИ“ е собствено задължение на хотела</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="px-5 py-4 text-slate-600 align-top">Стандартна джаджа (уиджет), която работи под името на производителя</td>
                      <td className="px-5 py-4 text-slate-600 align-top font-semibold">Хотелът е внедрител</td>
                      <td className="px-5 py-4 text-slate-600 align-top">Разкриването е задължение на производителя; хотелът проверява дали то наистина се вижда в прозореца на чата</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-slate-600 leading-relaxed">
                Повечето хотели никога не са проверявали кой от двата случая се отнася за тях. Рядко е записано, и
                обикновено се решава от този, който е избрал името на асистента.
              </p>

              {/* FAQ */}
              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-5">Четири въпроса, които хотелите задават</h2>
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {[
                  { q: 'Важи ли това еднакво за асистента на уебсайта и за този в WhatsApp?', a: 'Задължението не зависи от канала, а от това дали гостът говори пряко със система с ИИ. Чатът на уебсайта, месинджърът и телефонните съобщения се разглеждат всеки поотделно.' },
                  { q: 'Достатъчна ли е бележка в импресума или в политиката за поверителност?', a: 'Задължението цели гостът да може да го разпознае по време на разговора. Затова бележка на друго място е слаба защита. Решаващо е какво вижда гостът в прозореца на чата.' },
                  { q: 'Важи ли изключението „очевидно“ за асистент с човешко собствено име?', a: 'Човешко собствено име, снимка или естествен разговорен тон говорят против това да е очевидно. Който се позовава на изключението, трябва да може да го обоснове писмено.' },
                  { q: 'Кой в хотела трябва да изясни това?', a: 'Който е избрал асистента или му е дал име, знае договорния път до агенцията или производителя. Класификацията трябва да се запише веднъж, с дата.' },
                ].map((item, i) => (
                  <details key={i} className="group">
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4">
                      <span className="font-semibold text-navy-900 text-sm">{item.q}</span>
                      <svg className="w-4 h-4 text-gold-500 shrink-0 transition-transform group-open:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </summary>
                    <p className="px-5 pb-4 text-slate-500 text-sm leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Вашият асистент на една страница</h2>
              <p className="text-slate-600 leading-relaxed">
                Кажете ни кои асистенти са достъпни за гостите ви и под какви имена се показват. Ще ви изпратим
                една страница, на която за всеки от тях е посочено кой от двата случая е най-вероятен и какво следва от това.
              </p>
              <p className="text-slate-400 text-sm italic leading-relaxed mt-6">
                Ориентация, а не правен съвет. Обхват: ЕС. За обвързващо тълкуване в конкретен случай потърсете правна консултация.
              </p>

              {/* Author */}
              <div className="mt-12 pt-8 border-t border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-bold shrink-0">AD</div>
                <div>
                  <p className="font-bold text-navy-900">Андреас Донер</p>
                  <p className="text-slate-500 text-sm">Основател, peakcareai.com · дипл. инж. · 25 години международни хотелски и строителни проекти, сред тях за Meliá, Aldiana и Thomas Cook.</p>
                </div>
              </div>

            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-5">
              <div className="bg-navy-900 rounded-2xl p-5 text-center sticky top-20">
                <div className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">Вашият асистент на една страница</div>
                <p className="text-white font-bold text-sm mb-1">Изпратете запитване</p>
                <p className="text-white/50 text-xs mb-4">Кажете ни кои асистенти използвате — ще ви изпратим класификацията</p>
                <Link to="/contact" className="block bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold py-3 rounded-xl transition-colors text-sm">
                  Изпратете запитване →
                </Link>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center">
                <div className="text-amber-700 text-xs font-bold uppercase tracking-widest mb-2">5-минутна проверка</div>
                <p className="text-navy-900 font-bold text-sm mb-1">Засегнат ли е вашият хотел?</p>
                <p className="text-slate-500 text-xs mb-4">5 въпроса · незабавен резултат · безплатно</p>
                <Link to="/assessment" className="block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl transition-colors text-sm">
                  Направете проверката →
                </Link>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Още за Регламента за ИИ на ЕС</div>
                <ul className="space-y-2 text-sm">
                  <li><Link to="/blog/eu-ai-act-hotels-2026" className="text-navy-700 hover:text-gold-500 font-medium">Член 50: какво трябва да разкриват хотелите →</Link></li>
                  <li><Link to="/blog/eu-ai-act-hotel-checklist-2026" className="text-navy-700 hover:text-gold-500 font-medium">Контролният списък за съответствие →</Link></li>
                  <li><Link to="/blog/hotel-ai-vendor-questions" className="text-navy-700 hover:text-gold-500 font-medium">Въпроси към доставчика ви на ИИ →</Link></li>
                </ul>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-navy-900 py-16">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            Който е избрал името на асистента ви, е направил правна класификация, без да знае.
          </h2>
          <p className="text-white/55 mb-8 leading-relaxed">
            Кажете ни кои асистенти са достъпни за гостите ви — ще ви изпратим по една страница за всеки асистент.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors">
              Изпратете запитване →
            </Link>
            <Link to="/assessment" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors">
              Направете 5-минутната проверка
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
