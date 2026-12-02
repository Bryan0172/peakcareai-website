import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import { useLang } from '../context/LanguageContext'
import TXT from '../i18n/tools/assessment'

// Texte kommen aus t.results.*; Farbe und Ziel-Link bleiben hier (keine Texte).
function getResult(score, t) {
  if (score >= 7) {
    return {
      ...t.results.high,
      color: 'red',
      ctaLink: '/contact',
    }
  }
  if (score >= 4) {
    return {
      ...t.results.medium,
      color: 'amber',
      ctaLink: '/hotel-ai-readiness-check',
    }
  }
  return {
    ...t.results.low,
    color: 'green',
    ctaLink: '/blog/eu-ai-act-hotels-2026',
  }
}

export default function Assessment() {
  const { lang } = useLang() || {}
  const t = TXT[lang] || TXT.en
  const shownLang = TXT[lang] ? lang : 'en'
  const QUESTIONS = t.questions

  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])
  const [selected, setSelected] = useState(null)

  const handleAnswer = (value) => {
    setSelected(value)
  }

  const handleNext = () => {
    if (selected === null) return
    const next = [...answers, selected]
    setAnswers(next)
    setSelected(null)
    setCurrent((c) => c + 1)
  }

  const total = QUESTIONS.length
  const done = current >= total
  const score = answers.reduce((a, b) => a + b, 0)
  const result = done ? getResult(score, t) : null

  const colorMap = {
    red: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-800', btn: 'bg-red-600 hover:bg-red-700 text-white' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-100 text-amber-800', btn: 'bg-amber-500 hover:bg-amber-600 text-white' },
    green: { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-100 text-green-800', btn: 'bg-green-600 hover:bg-green-700 text-white' },
  }

  return (
    <>
      <SEO
        lang={shownLang}
        title={t.seo.title}
        description={t.seo.description}
      />

      {/* HERO */}
      <section className="bg-navy-900 py-16">
        <div className="container-main max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 bg-gold-400/15 border border-gold-400/30 text-gold-400 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest mb-5">
            {t.hero.badge}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t.hero.titleLine1}<br />
            <span className="text-gold-400">{t.hero.titleHighlight}</span>
          </h1>
          <p className="text-white/60 leading-relaxed">
            {t.hero.intro}
          </p>
        </div>
      </section>

      {/* ASSESSMENT */}
      <section className="section-white">
        <div className="container-main max-w-xl mx-auto">

          {!done ? (
            <div>
              {/* Progress */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400 font-medium">{t.progress.question.replace('{n}', current + 1).replace('{total}', total)}</span>
                <span className="text-xs text-slate-400">{t.progress.complete.replace('{pct}', Math.round(((current) / total) * 100))}</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 mb-8">
                <div
                  className="bg-gold-400 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${(current / total) * 100}%` }}
                />
              </div>

              {/* Question */}
              <div className="bg-navy-50 rounded-2xl p-7 mb-6">
                <h2 className="text-lg font-bold text-navy-900 mb-2">{QUESTIONS[current].text}</h2>
                <p className="text-slate-500 text-sm leading-relaxed">{QUESTIONS[current].sub}</p>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {QUESTIONS[current].options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleAnswer(opt.value)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all text-sm font-medium ${
                      selected === opt.value
                        ? 'border-navy-700 bg-navy-50 text-navy-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full border-2 mr-3 shrink-0 align-middle ${
                      selected === opt.value ? 'border-navy-700 bg-navy-700' : 'border-slate-300'
                    }`}>
                      {selected === opt.value && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </span>
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={selected === null}
                className="w-full bg-navy-900 hover:bg-navy-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors text-sm"
              >
                {current < total - 1 ? t.nextQuestion : t.seeResult}
              </button>
            </div>
          ) : (
            /* RESULT */
            <div>
              <div className="text-center mb-6">
                <div className={`inline-block px-4 py-2 rounded-full text-sm font-bold mb-4 ${colorMap[result.color].badge}`}>
                  {result.badge}
                </div>
                <h2 className="text-2xl font-bold text-navy-900 mb-3">{result.headline}</h2>
              </div>

              <div className={`rounded-2xl p-6 border ${colorMap[result.color].bg} ${colorMap[result.color].border} mb-6`}>
                <p className="text-slate-700 leading-relaxed text-sm">{result.body}</p>
              </div>

              {/* Recommended action */}
              <div className="bg-navy-900 rounded-2xl p-6 text-center mb-6">
                <p className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2">{t.recommendedNextStep}</p>
                <h3 className="text-white font-bold text-lg mb-1">{result.cta}</h3>
                <p className="text-white/50 text-sm mb-4">{result.ctaSub}</p>
                <Link
                  to={result.ctaLink}
                  className="inline-flex items-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-3.5 rounded-xl transition-colors text-sm"
                >
                  {result.cta} →
                </Link>
              </div>

              {/* Share / restart */}
              <div className="text-center space-y-3">
                <button
                  onClick={() => { setCurrent(0); setAnswers([]); setSelected(null) }}
                  className="text-sm text-slate-400 hover:text-slate-600 underline transition-colors"
                >
                  {t.startOver}
                </button>
                <p className="text-slate-400 text-xs">
                  {t.questionsContact}{' '}
                  <a href="mailto:kontakt.ki.hotel@gmail.com" className="underline hover:text-navy-700">
                    kontakt.ki.hotel@gmail.com
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA */}
      {!done && (
        <section className="bg-amber-50 border-t border-amber-200 py-8">
          <div className="container-main text-center">
            <p className="text-amber-800 text-sm">
              <strong>{t.bottomCta.notice}</strong>{' '}
              <Link to="/webinar" className="font-bold underline">{t.bottomCta.link}</Link>
            </p>
          </div>
        </section>
      )}
    </>
  )
}
