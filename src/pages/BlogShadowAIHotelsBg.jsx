// ENTWURF PCAI 02.12.2026 · BG-Kopie von src/pages/BlogShadowAIHotels.jsx (Branch bg-gesamtseite). Code unverändert, nur Texte übersetzt. Vor Livegang muttersprachliche BG-Prüfung (dot/Andreas).
// PRÜFEN: Die Quelle _quelle_en/BlogShadowAIHotels.jsx ist deutsch (lang="de"), nicht englisch. Übersetzt wurde aus dem Deutschen.
// PRÜFEN: SEO-Prop lang="de" auf lang="bg" gesetzt und JSON-LD "inLanguage" von "de" auf "bg" geändert (Seite ist bulgarisch). Bitte bestätigen.
// PRÜFEN: "AI Readiness Call" / "AI Readiness Check" als Angebotsnamen unübersetzt gelassen (nicht im Glossar).
// PRÜFEN: "Datenverarbeitungsvereinbarung" als „договор за обработване на лични данни“ (DSGVO Art. 28) übersetzt.
// PRÜFEN: Autorenname Andreas Donner in Lateinschrift belassen (wie im JSON-LD).
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function BlogShadowAIHotelsBg() {
  return (
    <>
      <SEO
        lang="bg"
        title="Shadow AI в хотелите: какво вече използва екипът ви и защо трябва да знаете | peakcareai.com"
        description="Служителите в хотелите използват ИИ инструменти по собствена инициатива, често без знанието на ръководството. Какво означава Shadow AI в хотелската дейност, какви рискове възникват и как да получите яснота в три стъпки."
        ogTitle="Shadow AI в хотелите: какво вече използва екипът ви"
        ogDescription="Shadow AI в хотелската дейност: рискове, защита на данните и три прагматични стъпки за хотелските мениджъри."
        canonical="https://peakcareai.com/blog/shadow-ai-hotels"
        jsonLd={[{
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "Shadow AI в хотелите: какво вече използва екипът ви и защо трябва да знаете",
          "inLanguage": "bg",
          "author": { "@type": "Person", "name": "Andreas Donner", "url": "https://peakcareai.com/about" },
          "publisher": { "@type": "Organization", "name": "Peak Care AI", "url": "https://peakcareai.com" },
          "datePublished": "2026-05-18",
          "dateModified": "2026-10-16",
          "description": "Shadow AI в хотелската дейност: какво използват служителите по собствена инициатива, какви рискове възникват и три прагматични първи стъпки за хотелските мениджъри."
        }, {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Shadow AI в хотела проблем на съответствието ли е, или управленски проблем?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "И двете. Измерението на съответствието възниква, когато данни на гости се въвеждат във външни системи с ИИ, без да е налице валиден договор за обработване на лични данни. Управленското измерение възниква, когато качеството на комуникацията и последователността на марката вече не могат да се управляват."
              }
            },
            {
              "@type": "Question",
              "name": "Колко време отнема описът на Shadow AI в хотела?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "По опит 60–90 минути: 30 минути среща с екипа и 30–60 минути структурирана обработка. Не е ИТ проект и не е нужен външен консултант."
              }
            },
            {
              "@type": "Question",
              "name": "Колко струва разговорът за готовност за ИИ с Peak Care AI Consulting?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Първата стъпка, 30-минутен разговор, е безплатна. Структуриран ИИ анализ за хотели с писмен резултат се предлага като отделна оферта."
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
            <span className="text-gold-400 text-sm">Наръчник за Shadow AI</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest mb-5">
            Регламентът за ИИ на ЕС, член 4 · ИИ грамотност, прилага се от 2 февруари 2025 г.
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-5">
            Shadow AI в хотелите:<br />
            <span className="text-gold-400">Какво вече използва екипът ви</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed mb-6">
            За хотелски мениджъри и оперативни екипи: без юридически език и без всяване на паника.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/40">
            <span>От <strong className="text-white/70">Andreas Donner</strong></span>
            <span>·</span>
            <span>Публикувано май 2026 г. · актуализирано октомври 2026 г.</span>
            <span>·</span>
            <span>7 мин. четене</span>
          </div>
        </div>
      </section>

      {/* ARTICLE */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 max-w-5xl mx-auto">

            {/* Main content */}
            <article className="lg:col-span-3 prose prose-slate max-w-none">

              <p className="text-lg text-slate-700 leading-relaxed font-medium">
                През последните 18 месеца разговарях с хотелски мениджъри от Австрия, Швейцария и Германия.
                Почти всички описват една и съща ситуация: <em>служителите им използват ИИ (изкуствен интелект) инструменти, но никой не знае точно кои, за какво и какви данни на гости се въвеждат в тях.</em>
              </p>
              <p className="text-slate-600 leading-relaxed">
                Това не е изключение. Това е нормалното състояние в европейското хотелиерство през 2026 г.
              </p>
              <p className="text-slate-600 leading-relaxed">
                ИИ инструментите вече не са скъпи, не са сложни и не са невидими. Те са безплатни,
                интуитивни и са на всеки смартфон. Често липсва не самото използване, а структурата около него.
              </p>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Какво конкретно означава Shadow AI в хотела</h2>
              <p className="text-slate-600 leading-relaxed">
                Shadow AI („скрит ИИ“) описва проста ситуация: служителите използват ИИ инструменти по собствена инициатива,
                без ръководството или ИТ отделът да знаят кои инструменти се използват, какви данни
                се въвеждат в тях и дали това използване е съвместимо с вътрешните правила или с външните
                изисквания.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Структурно това е същото явление като „Shadow IT“ преди 15 години. Разликата:
                ИИ инструментите обработват език, а езикът съдържа контекст, данни на гости и
                поверителна оперативна информация.
              </p>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Типични ситуации в хотелската дейност</h2>

              <div className="space-y-4 mb-8">
                {[
                  {
                    title: 'Комуникация с гостите',
                    text: 'Служител на рецепцията съставя отговори до гостите с ChatGPT. При това въвежда името на госта, датата на резервацията, типа стая и конкретното запитване. Безплатните акаунти в ChatGPT могат да използват въведеното за обучение на модела. Това е описано в условията за ползване, но в ежедневната работа рядко се осъзнава.',
                  },
                  {
                    title: 'Управление на оплаквания',
                    text: 'Оперативна мениджърка използва ИИ инструмент, за да формулира отговор на трудно оплакване от гост. Тя копира оригиналното съобщение на госта, включително името и данните за контакт, в инструмента. Дали за инструмента има договор за обработване на лични данни, остава неизяснено.',
                  },
                  {
                    title: 'Маркетингови текстове и социални мрежи',
                    text: 'Маркетинговият екип използва инструменти с ИИ за описания и публикации. Генерираните текстове може да не са съгласувани с одобрената комуникация на марката на хотела.',
                  },
                  {
                    title: 'Преводи',
                    text: 'Служителите превеждат многоезичната кореспонденция с гостите в Google Translate или DeepL, като и двата вече имат компоненти с ИИ. При това поверителни данни за резервации преминават през външни сървъри.',
                  },
                  {
                    title: 'Управление на приходите с функции на ИИ',
                    text: 'Някои системи за управление на приходите са вградили препоръки за цени, базирани на ИИ. Тяхната оценка от гледна точка на защитата на данните и регулаторните изисквания е различна според доставчика и конфигурацията и в много хотели все още не е проверена официално.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <span className="text-gold-500 mt-1 shrink-0">→</span>
                    <div>
                      <h3 className="font-bold text-navy-900 mb-1">{item.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Защо това е актуално сега</h2>
              <p className="text-slate-600 leading-relaxed">
                От 2 февруари 2025 г. член 4 от Регламента за ИИ на ЕС (EU AI Act) изисква от доставчиците и внедрителите на системи с ИИ да предприемат мерки, за да насърчават
                ИИ грамотността на своя персонал. Това предполага хотелът да знае кои инструменти се използват. От
                2 август 2026 г. към това се добавят задълженията за прозрачност по член 50. Те засягат най-вече доставчиците на системи с ИИ,
                например указанието в чат с гости, че там отговаря ИИ.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Ако екипът ви използва ИИ инструменти, независимо дали закупени, или донесени по собствена инициатива, и тези
                инструменти работят с данни на гости, от това може да възникне задължение за документиране.
                Точната оценка зависи от съответната система и от контекста на използването ѝ.
              </p>
              <p className="text-slate-600 leading-relaxed">
                <strong>Проблемът не е използването само по себе си. Проблемът е, когато липсват контрол
                и документация.</strong>
              </p>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 my-8">
                <p className="font-bold text-amber-800 mb-2">Простият изходен въпрос</p>
                <p className="text-amber-700 text-sm leading-relaxed mb-3">Можете ли да отговорите днес на тези три въпроса?</p>
                <ul className="space-y-2 text-sm text-amber-800">
                  <li className="flex items-start gap-2"><span className="text-amber-500 mt-0.5">→</span> Кои ИИ инструменти се използват в хотела ви, официално и по собствена инициатива?</li>
                  <li className="flex items-start gap-2"><span className="text-amber-500 mt-0.5">→</span> Въвеждат ли се при това данни на гости?</li>
                  <li className="flex items-start gap-2"><span className="text-amber-500 mt-0.5">→</span> Имате ли валидни договори за обработване на лични данни за тези инструменти?</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Три конкретни риска</h2>

              <div className="space-y-5 mb-8">
                {[
                  {
                    n: '01',
                    title: 'Излагане на риск за защитата на данните',
                    text: 'Данни на гости се въвеждат във външни системи с ИИ, за които може да няма валиден договор за обработване на лични данни. Това е конкретен риск, който може да се адресира с ясни правила и съзнателен избор на инструменти.',
                  },
                  {
                    n: '02',
                    title: 'Неконтролиран стил на комуникация',
                    text: 'Когато различни служители съставят комуникацията с гостите с различни ИИ инструменти, е трудно да се поддържа единен облик на комуникацията, особено в критични моменти като оплаквания или комуникация за ъпгрейд.',
                  },
                  {
                    n: '03',
                    title: 'Липсваща основа за документиране',
                    text: 'Без опис и документация липсва основата за ясна оценка кои системи с ИИ се използват в хотела ви и кои изисквания биха могли да бъдат относими към тях.',
                  },
                ].map((step) => (
                  <div key={step.n} className="flex gap-5 items-start bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <span className="text-2xl font-bold text-gold-400 shrink-0 w-10">{step.n}</span>
                    <div>
                      <h3 className="font-bold text-navy-900 mb-1.5">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-4">Три прагматични първи стъпки</h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                Shadow AI не се решава със забрани. Служителите ще използват ИИ инструменти. Въпросът
                е дали това ще става с ясна рамка, или без нея.
              </p>

              <div className="space-y-5 mb-8">
                {[
                  {
                    n: '01',
                    title: 'Съставете опис, без оценки',
                    text: 'Помолете екипа си в открит разговор, без одит и без последствия, да състави списък на всички ИИ инструменти, които се използват в работата. По опит се събират 8–15 инструмента, от които ръководството е познавало 2–3.',
                  },
                  {
                    n: '02',
                    title: 'Проверка на данните за всеки инструмент',
                    text: 'За всеки инструмент един прост въпрос: въвеждат ли се при това данни на гости? Име, имейл, данни за резервацията, оплаквания: да или не? Това бързо свежда относимия списък до 3–5 инструмента, при които е смислена по-подробна проверка.',
                  },
                  {
                    n: '03',
                    title: 'Просто правило вместо забрана',
                    text: 'Едно-единствено правило може значително да намали риска за защитата на данните: никакви данни на гости в непроверени ИИ инструменти. Без сложна политика и без внедряване от ИТ отдела. Едно ясно решение, съобщено и документирано.',
                  },
                ].map((step) => (
                  <div key={step.n} className="flex gap-5 items-start bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <span className="text-2xl font-bold text-gold-400 shrink-0 w-10">{step.n}</span>
                    <div>
                      <h3 className="font-bold text-navy-900 mb-1.5">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-slate-600 leading-relaxed">
                Тези три стъпки не решават темата напълно, но преместват позицията
                от <em>„не знаем“</em> към <em>„имаме обща представа“</em>.
                Точно тази обща представа е нужна на един хотел, за да изпълни задължението за насърчаване на ИИ грамотността (член 4), което се прилага от 2 февруари 2025 г.
              </p>

              {/* FAQ */}
              <h2 className="text-2xl font-bold text-navy-900 mt-10 mb-5">Често задавани въпроси</h2>
              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {[
                  {
                    q: 'Shadow AI в хотела проблем на съответствието ли е, или управленски проблем?',
                    a: 'И двете. Измерението на съответствието възниква, когато данни на гости се въвеждат във външни системи с ИИ, без да е налице валиден договор за обработване на лични данни. Управленското измерение възниква, когато качеството на комуникацията и последователността на марката вече не могат да се управляват. И двете могат да се адресират със същите мерки: опис и просто правило.',
                  },
                  {
                    q: 'Могат ли служителите да използват ИИ инструменти на личния си смартфон, ако ги ползват за работа?',
                    a: 'Това зависи от вътрешните правила и от трудовия договор. Като обща насока: ако с личен инструмент се обработват данни на гости, за дружеството може да възникне риск за защитата на данните, независимо дали инструментът е придобит лично, или служебно. За обвързваща оценка препоръчваме консултация с адвокат.',
                  },
                  {
                    q: 'Колко време отнема описът на Shadow AI в хотела?',
                    a: 'По опит 60–90 минути: 30 минути среща с екипа и 30–60 минути структурирана обработка. Не е ИТ проект и не е нужен външен консултант.',
                  },
                  {
                    q: 'Колко струва разговорът за готовност за ИИ с Peak Care AI Consulting?',
                    a: 'Първата стъпка, 30-минутен разговор, е безплатна. Структуриран ИИ анализ за хотели с писмен резултат се предлага като отделна оферта. Подробности при запитване.',
                  },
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

              {/* Disclaimer */}
              <p className="text-slate-400 text-xs leading-relaxed mt-8 pt-6 border-t border-slate-100">
                Тази статия е с обща информационна цел и не представлява правен съвет.
                Тя не замества правна проверка на конкретния случай. По въпроси за съответствието с Общия регламент относно защитата на данните (GDPR) или
                за класифицирането на системи с ИИ съгласно Регламент (ЕС) 2024/1689 препоръчваме да се свържете със
                специализиран адвокат.
              </p>

              {/* Author */}
              <div className="mt-10 pt-8 border-t border-slate-100 flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center font-bold shrink-0">AD</div>
                <div>
                  <p className="font-bold text-navy-900">Andreas Donner</p>
                  <p className="text-slate-500 text-sm">Основател, peakcareai.com · дипл. инж. · 25 години международни хотелски и строителни проекти, включително за Meliá, Aldiana и Thomas Cook.</p>
                </div>
              </div>

              <p className="mt-6 text-xs text-slate-400">Ориентация, а не правен съвет.</p>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-5">
              <div className="bg-navy-900 rounded-2xl p-5 text-center sticky top-20">
                <div className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">Брифинг за ръководители</div>
                <p className="text-white font-bold text-sm mb-1">Shadow AI и ИИ грамотност за хотели</p>
                <p className="text-white/50 text-xs mb-4">30 мин. · индивидуален разговор · за хотелиери</p>
                <a
                  href="https://calendly.com/peakcare-peak-care/ai-readiness-call-peak-care-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold py-3 rounded-xl transition-colors text-sm"
                >
                  Запазете разговор за готовност за ИИ →
                </a>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center">
                <div className="text-amber-700 text-xs font-bold uppercase tracking-widest mb-2">5-минутна проверка</div>
                <p className="text-navy-900 font-bold text-sm mb-1">Засегнат ли е хотелът ви?</p>
                <p className="text-slate-500 text-xs mb-4">5 въпроса · незабавен резултат · безплатно</p>
                <Link to="/assessment" className="block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 rounded-xl transition-colors text-sm">
                  Започнете анализа →
                </Link>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 text-center">
                <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Свързана статия</div>
                <p className="text-navy-900 font-bold text-sm mb-3">Член 50 от Регламента за ИИ на ЕС за хотели: кой какво трябва да оповести</p>
                <Link to="/blog/eu-ai-act-hotels-2026" className="block bg-navy-900 hover:bg-navy-700 text-white font-bold py-3 rounded-xl transition-colors text-sm">
                  Прочетете статията →
                </Link>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-navy-900 py-16">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            Знайте какво се случва в хотела ви.
          </h2>
          <p className="text-white/55 mb-8 leading-relaxed">
            30 минути, индивидуален разговор. Конкретна оценка за вашия хотел, без рекламно представяне и без оферта за проект.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/peakcare-peak-care/ai-readiness-call-peak-care-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors"
            >
              Запазете разговор за готовност за ИИ →
            </a>
            <Link to="/assessment" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors">
              5-минутен анализ
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
