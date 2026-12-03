import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLang } from '../context/LanguageContext'
import TXT from '../i18n/tools/offer'

// ─── Icons ────────────────────────────────────────────────────────────────────

const IconCapture = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
)
const IconStructure = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h10M4 18h6" />
  </svg>
)
const IconDraft = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
)
const IconHandover = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
  </svg>
)
const IconFollowup = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)
const IconReview = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)

// ─── Data ─────────────────────────────────────────────────────────────────────

const CALENDLY = 'https://calendly.com/peakcare-peak-care/ai-readiness-call-peak-care-ai'

// Texte liegen in src/i18n/tools/offer.js. Hier nur die Icons je Schritt (gleiche Reihenfolge wie t.whatItDoes.steps).
const STEP_ICONS = [IconCapture, IconStructure, IconDraft, IconHandover, IconFollowup, IconReview]

// ─── Sub-components ───────────────────────────────────────────────────────────

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-slate-200 last:border-0 cursor-pointer" onClick={() => setOpen(!open)}>
      <div className="flex items-start justify-between gap-4 py-5">
        <span className="font-semibold text-navy-900 text-base leading-snug pr-4">{q}</span>
        <svg
          className={`w-5 h-5 text-gold-500 shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      {open && <p className="text-slate-500 text-sm leading-relaxed pb-5 -mt-2">{a}</p>}
    </div>
  )
}

function WorkflowCard({ type, scenario, before, after, tags, labels }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 pt-6 pb-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map(tag => (
            <span key={tag} className="text-xs font-semibold text-navy-700 bg-navy-900/5 border border-navy-900/10 px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <h3 className="font-bold text-navy-900 text-lg mb-1">{type}</h3>
        <p className="text-slate-500 text-sm italic mb-4">{scenario}</p>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm font-semibold text-gold-600 hover:text-gold-700 flex items-center gap-1.5 transition-colors"
        >
          {expanded ? labels.hide : labels.show}
          <svg className={`w-4 h-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
      {expanded && (
        <div className="px-6 pb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50 border border-red-100 rounded-xl p-4">
            <div className="text-xs font-bold text-red-600 uppercase tracking-widest mb-2">{labels.withoutLabel}</div>
            <p className="text-slate-600 text-sm leading-relaxed">{before}</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4">
            <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">{labels.withLabel}</div>
            <p className="text-slate-600 text-sm leading-relaxed">{after}</p>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Schema ───────────────────────────────────────────────────────────────────

const buildSchema = (t) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: t.schema.serviceName,
      provider: { '@type': 'Organization', name: 'Peak Care AI', url: 'https://peakcareai.com' },
      description: t.schema.serviceDescription,
      areaServed: ['DE', 'AT', 'CH'],
      audience: { '@type': 'Audience', audienceType: t.schema.audienceType },
    },
    {
      '@type': 'FAQPage',
      mainEntity: t.faq.items.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ],
})

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AiOfferAssistant() {
  const { lang } = useLang() || {}
  const t = TXT[lang] || TXT.en
  const shownLang = TXT[lang] ? lang : 'en'
  const SCHEMA = buildSchema(t)
  return (
    <>
      <SEO
        lang={shownLang}
        title={t.seo.title}
        description={t.seo.description}
        jsonLd={[SCHEMA]}
      />

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[78vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(105deg, rgba(7,22,40,0.97) 0%, rgba(11,33,55,0.91) 55%, rgba(11,33,55,0.72) 100%),
            url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=85&w=1920&auto=format&fit=crop')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(196,152,10,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(196,152,10,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div className="container-main relative py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-gold-400 text-xs font-semibold tracking-[0.15em] uppercase">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6">
              {t.hero.titleLine1}<br />
              <span className="text-gold-400">{t.hero.titleHighlight}</span>
            </h1>

            <p className="text-xl text-white/65 leading-relaxed mb-5 max-w-2xl font-light">
              {t.hero.intro}
            </p>

            <p className="text-sm text-white/40 mb-10 flex flex-wrap gap-x-4 gap-y-1.5">
              {t.hero.tags.map(tag => (
                <span key={tag} className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-gold-400/60" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {tag}
                </span>
              ))}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors duration-200 text-base shadow-lg shadow-gold-400/20"
              >
                {t.cta.bookPilot}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 hover:border-white/30 transition-colors duration-200 text-base backdrop-blur-sm"
              >
                {t.cta.requestReview}
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent" />
      </section>

      {/* ─── PROBLEM ───────────────────────────────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.problem.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">
              {t.problem.title}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8 text-lg">
              {t.problem.intro}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.problem.items.map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <span className="text-lg shrink-0 mt-0.5">{icon}</span>
                  <span className="text-slate-700 text-sm leading-relaxed">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHO IT IS FOR ─────────────────────────────────────────────────── */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.whoFor.eyebrow}</p>
              <h2 className="text-3xl font-bold text-navy-900 mb-5 leading-tight">
                {t.whoFor.title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {t.whoFor.intro}
              </p>
              <div className="space-y-2.5">
                {t.whoFor.items.map(item => (
                  <div key={item} className="flex items-start gap-2.5">
                    <svg className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700 text-sm leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-7 border border-slate-100">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{t.whoFor.pilotCoversLabel}</div>
              <div className="space-y-3 mb-7">
                {t.whoFor.pilotFacts.map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-2 border-b border-slate-200 last:border-0">
                    <span className="text-slate-500 text-sm">{label}</span>
                    <span className="font-semibold text-navy-900 text-sm text-right">{value}</span>
                  </div>
                ))}
              </div>
              <a
                href={CALENDLY}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-6 py-3.5 rounded-xl transition-colors text-sm shadow-md shadow-gold-400/20"
              >
                {t.cta.bookPilot}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT IT DOES ──────────────────────────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.whatItDoes.eyebrow}</p>
            <h2 className="section-heading">{t.whatItDoes.title}</h2>
            <p className="section-subheading">{t.whatItDoes.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.whatItDoes.steps.map(({ number, title, text }, i) => {
              const Icon = STEP_ICONS[i]
              return (
              <div key={number} className="card p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                    <Icon />
                  </div>
                  <span className="text-xs font-bold text-slate-400 tracking-widest">{number}</span>
                </div>
                <div>
                  <h3 className="font-bold text-navy-900 mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
                </div>
              </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── WORKFLOWS ─────────────────────────────────────────────────────── */}
      <section className="section-dark">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.workflows.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.workflows.title}</h2>
            <p className="text-white/55 text-lg max-w-2xl mx-auto">{t.workflows.subtitle}</p>
          </div>
          <div className="space-y-4 max-w-4xl mx-auto">
            {t.workflows.items.map((w) => (
              <WorkflowCard key={w.type} {...w} labels={t.workflows} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── DELIVERABLES ──────────────────────────────────────────────────── */}
      <section id="scope" className="section-white">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.deliverables.eyebrow}</p>
            <h2 className="section-heading">{t.deliverables.title}</h2>
            <p className="section-subheading">{t.deliverables.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.deliverables.items.map(({ title, text }, i) => (
              <div key={title} className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gold-400/10 border border-gold-400/30 flex items-center justify-center">
                    <span className="text-gold-600 font-bold text-xs">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="font-bold text-navy-900 text-sm">{title}</h3>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PILOT OFFER ───────────────────────────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="bg-navy-900 px-8 py-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 bg-gold-400/15 text-gold-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {t.pilot.badge}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {t.pilot.titleLine1}<br />
                  <span className="text-gold-400">{t.pilot.titleHighlight}</span>
                </h2>
              </div>
              <div className="px-8 py-7">
                <p className="text-slate-600 leading-relaxed mb-6">
                  {t.pilot.intro}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                  <div>
                    <div className="text-slate-400 text-xs uppercase tracking-wide font-semibold mb-1">{t.pilot.investmentLabel}</div>
                    <div className="text-3xl font-bold text-navy-900">{t.pilot.investmentValue}</div>
                    <div className="text-slate-500 text-xs mt-1">{t.pilot.investmentNote}</div>
                  </div>
                  <div className="space-y-2">
                    {t.pilot.items.map(item => (
                      <div key={item} className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-slate-700 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href={CALENDLY}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors text-base shadow-md shadow-gold-400/20"
                  >
                    {t.cta.bookPilot}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                  <Link to="/contact" className="btn-secondary inline-flex items-center justify-center text-base px-8 py-4">
                    {t.cta.requestReview}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY PEAK CARE AI ──────────────────────────────────────────────── */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-2">
              <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.why.eyebrow}</p>
              <h2 className="text-3xl font-bold text-navy-900 mb-5 leading-tight">
                {t.why.title}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {t.why.intro}
              </p>
            </div>
            <div className="lg:col-span-3 space-y-4">
              {t.why.items.map(({ title, text }) => (
                <div key={title} className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                  <h3 className="font-bold text-navy-900 mb-2 text-sm">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.faq.eyebrow}</p>
            <h2 className="section-heading">{t.faq.title}</h2>
          </div>
          <div className="max-w-3xl mx-auto divide-y divide-slate-200">
            {t.faq.items.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─────────────────────────────────────────────────────── */}
      <section
        className="relative py-24 overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(135deg, rgba(7,22,40,0.97) 0%, rgba(11,33,55,0.94) 100%),
            url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1920&auto=format&fit=crop')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container-main text-center relative">
          <p className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-4">{t.finalCta.eyebrow}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            {t.finalCta.titleLine1}<br />
            <span className="text-gold-400">{t.finalCta.titleHighlight}</span>
          </h2>
          <p className="text-white/55 text-lg mb-4 max-w-xl mx-auto leading-relaxed">
            {t.finalCta.intro}
          </p>
          <p className="text-white/35 text-sm mb-10">{t.finalCta.note}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-10 py-4 rounded-xl transition-colors text-base shadow-lg shadow-gold-400/20"
            >
              {t.cta.bookPilot}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors text-base"
            >
              {t.cta.requestReview}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
