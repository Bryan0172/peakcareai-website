import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLang } from '../context/LanguageContext'
import TXT from '../i18n/tools/readiness'

// ─── Icons ───────────────────────────────────────────────────────────────────

const IconInventory = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
)
const IconCompliance = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
)
const IconEfficiency = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)
const IconAutomation = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
)
const IconDocument = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
)
const IconRoadmap = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
  </svg>
)

// ─── Data ─────────────────────────────────────────────────────────────────────

// Texte liegen in ../i18n/tools/readiness.js. Reihenfolge = t.deliverables.items.
const DELIVERABLE_ICONS = [IconInventory, IconCompliance, IconEfficiency, IconAutomation, IconDocument, IconRoadmap]

// ─── FAQ Item ─────────────────────────────────────────────────────────────────

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="border-b border-slate-200 last:border-0 cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-start justify-between gap-4 py-5">
        <span className="font-semibold text-navy-900 text-base leading-snug pr-4">{q}</span>
        <svg
          className={`w-5 h-5 text-gold-500 shrink-0 mt-0.5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </div>
      {open && (
        <p className="text-slate-500 text-sm leading-relaxed pb-5 -mt-2">{a}</p>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HotelAIReadinessCheck() {
  const { lang } = useLang() || {}
  const t = TXT[lang] || TXT.en
  const shownLang = TXT[lang] ? lang : 'en'
  return (
    <>
      <SEO
        lang={shownLang}
        title={t.seo.title}
        description={t.seo.description}
        ogTitle={t.seo.ogTitle}
        ogDescription={t.seo.ogDescription}
        type="website"
        canonical="https://peakcareai.com/hotel-ai-readiness-check"
        jsonLd={[{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: t.jsonLd.serviceName,
          provider: { '@type': 'Organization', name: 'Peak Care AI', url: 'https://peakcareai.com' },
          description: t.jsonLd.serviceDescription,
          areaServed: [
            { '@type': 'Country', name: 'Germany' },
            { '@type': 'Country', name: 'Austria' },
            { '@type': 'Country', name: 'Switzerland' },
            { '@type': 'Country', name: 'France' },
            { '@type': 'Country', name: 'Netherlands' },
            { '@type': 'Country', name: 'Belgium' },
            { '@type': 'Country', name: 'United Kingdom' }
          ],
          audience: { '@type': 'Audience', audienceType: t.jsonLd.audienceType },
        }, {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": t.jsonLd.faq.map(({ q, a }) => ({
            "@type": "Question",
            "name": q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": a
            }
          }))
        }]}
      />

      {/* ─── HERO ──────────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-[78vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `
            linear-gradient(105deg, rgba(7,22,40,0.97) 0%, rgba(11,33,55,0.90) 50%, rgba(11,33,55,0.70) 100%),
            url('https://images.unsplash.com/photo-1582719508461-905c673771fd?q=85&w=1920&auto=format&fit=crop')
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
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
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors duration-200 text-base shadow-lg shadow-gold-400/20"
              >
                {t.hero.ctaPrimary}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a
                href="#scope"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 hover:border-white/30 transition-colors duration-200 text-base backdrop-blur-sm"
              >
                {t.hero.ctaSecondary}
              </a>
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

      {/* ─── SOLUTION ──────────────────────────────────────────────────────── */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.solution.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">
                {t.solution.title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-5">
                {t.solution.p1}
              </p>
              <p className="text-slate-600 leading-relaxed">
                {t.solution.p2}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {t.solution.scores.map(({ label, color, text }) => (
                <div key={label} className={`rounded-xl p-5 border-l-4 ${color} shadow-sm`}>
                  <div className="font-bold text-navy-900 text-sm mb-1.5">{label}</div>
                  <div className="text-slate-500 text-xs leading-relaxed">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── DELIVERABLES ──────────────────────────────────────────────────── */}
      <section id="scope" className="section-light">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.deliverables.eyebrow}</p>
            <h2 className="section-heading">{t.deliverables.title}</h2>
            <p className="section-subheading">{t.deliverables.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.deliverables.items.map(({ number, title, text }, idx) => {
              const Icon = DELIVERABLE_ICONS[idx]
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

      {/* ─── PROCESS ───────────────────────────────────────────────────────── */}
      <section className="section-dark">
        <div className="container-main">
          <div className="text-center mb-12">
            <p className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.process.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t.process.title}</h2>
            <p className="text-white/55 text-lg max-w-2xl mx-auto">{t.process.subtitle}</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-0">
            {t.process.steps.map(({ step, title, duration, text }, i) => (
              <div key={step} className="relative flex gap-6 items-start pb-8 last:pb-0">
                {/* Line connector */}
                {i < t.process.steps.length - 1 && (
                  <div className="absolute left-5 top-12 w-0.5 h-full bg-white/10" />
                )}
                <div className="w-10 h-10 rounded-full bg-gold-400 text-navy-900 font-bold text-sm flex items-center justify-center shrink-0 z-10">
                  {step}
                </div>
                <div className="flex-1 bg-white/5 border border-white/10 rounded-xl p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-bold text-white">{title}</h3>
                    <span className="text-xs font-semibold text-gold-400 bg-gold-400/10 border border-gold-400/20 px-2.5 py-1 rounded-full shrink-0">
                      {duration}
                    </span>
                  </div>
                  <p className="text-white/55 text-sm leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors text-base shadow-lg shadow-gold-400/20"
            >
              {t.process.cta}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TARGET GROUP ──────────────────────────────────────────────────── */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.target.eyebrow}</p>
              <h2 className="text-3xl font-bold text-navy-900 mb-5 leading-tight">
                {t.target.title}
              </h2>
              <p className="text-slate-600 leading-relaxed mb-6">
                {t.target.intro}
              </p>
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">{t.target.fitLabel}</div>
                {t.target.fitItems.map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-emerald-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="bg-slate-50 rounded-2xl p-7 border border-slate-100 h-full flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{t.target.lessLabel}</div>
                  <div className="space-y-2.5 mb-8">
                    {t.target.lessItems.map(item => (
                      <div key={item} className="flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-slate-500 text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
                  <div className="text-xs font-bold text-gold-600 uppercase tracking-widest mb-2">{t.target.unsureLabel}</div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {t.target.unsureText}
                  </p>
                  <Link to="/contact" className="btn-primary text-sm px-5 py-2.5 inline-block">
                    {t.target.unsureCta}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY NOW ───────────────────────────────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="max-w-3xl">
            <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.whyNow.eyebrow}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">
              {t.whyNow.title}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              {t.whyNow.p1}
            </p>
            <p className="text-slate-600 leading-relaxed">
              {t.whyNow.p2}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
            <div className="bg-white rounded-xl p-5 border-l-4 border-amber-400 shadow-sm">
              <div className="font-bold text-navy-900 mb-2 text-sm">{t.whyNow.literacyTitle}</div>
              <p className="text-slate-500 text-sm leading-relaxed">{t.whyNow.literacyText}</p>
            </div>
            <div className="bg-white rounded-xl p-5 border-l-4 border-red-400 shadow-sm">
              <div className="font-bold text-navy-900 mb-2 text-sm">{t.whyNow.gdprTitle}</div>
              <p className="text-slate-500 text-sm leading-relaxed">{t.whyNow.gdprText}</p>
            </div>
            <div className="bg-white rounded-xl p-5 border-l-4 border-emerald-400 shadow-sm">
              <div className="font-bold text-navy-900 mb-2 text-sm">{t.whyNow.efficiencyTitle}</div>
              <p className="text-slate-500 text-sm leading-relaxed">{t.whyNow.efficiencyText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── RESULTS ───────────────────────────────────────────────────────── */}
      <section className="section-white">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <p className="text-gold-500 font-semibold text-sm uppercase tracking-widest mb-3">{t.results.eyebrow}</p>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">
                {t.results.title}
              </h2>
              <div className="space-y-3">
                {t.results.items.map(item => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-navy-900" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-700 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-navy-900 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 rounded-2xl bg-gold-400/15 border border-gold-400/40 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div className="text-white/50 text-xs uppercase tracking-widest font-semibold mb-1">{t.results.reportLabel}</div>
                <div className="text-white font-bold text-xl mb-4">{t.results.reportTitleLine1}<br />{t.results.reportTitleLine2}</div>
                <p className="text-white/50 text-sm leading-relaxed">
                  {t.results.reportText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PILOT PRICING ─────────────────────────────────────────────────── */}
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
                <h2 className="text-2xl font-bold text-white">{t.pilot.titleLine1}<br /><span className="text-gold-400">{t.pilot.titleHighlight}</span></h2>
              </div>
              <div className="px-8 py-7">
                <p className="text-slate-600 leading-relaxed mb-6">
                  {t.pilot.intro}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-6">
                  <div>
                    <div className="text-slate-400 text-xs uppercase tracking-wide font-semibold mb-1">{t.pilot.pricingLabel}</div>
                    <div className="text-3xl font-bold text-navy-900">{t.pilot.pricingValue}</div>
                  </div>
                  <div className="h-px sm:h-12 sm:w-px bg-slate-200" />
                  <div className="text-slate-500 text-sm leading-relaxed">
                    {t.pilot.scopeNote}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors text-base shadow-md shadow-gold-400/20"
                  >
                    {t.pilot.ctaPrimary}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link to="/contact" className="btn-secondary inline-flex items-center justify-center text-base px-8 py-4">
                    {t.pilot.ctaSecondary}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="section-white">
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
            linear-gradient(135deg, rgba(7,22,40,0.97) 0%, rgba(11,33,55,0.93) 100%),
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
          <p className="text-white/55 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            {t.finalCta.text}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-10 py-4 rounded-xl transition-colors text-base shadow-lg shadow-gold-400/20"
            >
              {t.finalCta.ctaPrimary}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/assessment"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-xl border border-white/20 transition-colors text-base"
            >
              {t.finalCta.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
