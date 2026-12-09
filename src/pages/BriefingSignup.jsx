import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import SEO from '../components/SEO'

// PCAI Branchenbriefing · einmalige Testausgabe · Anmeldung mit Double-Opt-In (SEO/GEO 11.11.2026, A853-PCAI).
// Text: Umsetzungsblatt 06.11., Fassung 07.11. nach dot-ANPASSEN, von MARKETING 11.11. unverändert freigegeben.
// 11.11. nachmittags nach dot-Fachreview: Häkchen-Wortlaut von dot (DE/EN), Feld Hotel freiwillig, Bestätigungs-Ereignis ohne generate_lead.
// Kein Preis, kein Laufversprechen. Feste Sprache je Route (DE /briefing-anmeldung, EN /briefing-signup).
// Bestätigungslink aus der Mail führt mit #c=TOKEN (Fragment, verschlüsselt; A919 13.11.) auf dieselbe Seite und zeigt einen Knopf
// (kein stilles Bestätigen durch Mail-Scanner).

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || ''
const QUELLEN = ['gespraech', 'linkedin', 'firmenseite', 'empfehlung']
// 02.12.2026 (BG-Umbau Stufe 2, PCAI): BG-Route /briefing-zapisvane. ENTWURF, vor Livegang muttersprachliche Prüfung (dot/Andreas);
// Einwilligungstext ist Rechtstext → zusätzlich rechtliche Prüfung. SEO prüft, ob netlify/functions/briefing.cjs lang 'bg' annimmt (sonst Fallback-Sprache der Mail).
export const SIGNUP_ROUTES = { de: '/briefing-anmeldung', en: '/briefing-signup', bg: '/briefing-zapisvane' }

const T = {
  de: {
    metaTitle: 'Branchenbriefing Testausgabe anfordern | Peak Care AI Consulting',
    metaDesc: 'Einmalige Testausgabe des Peak Care AI Consulting Branchenbriefings für unabhängige Hotels: höchstens drei Punkte, je Punkt Quelle, Prüffrage und Zuständigkeit.',
    label: 'Peak Care AI Consulting Branchenbriefing · Testausgabe',
    h1: 'Eine einmalige Ausgabe für unabhängige Hotels.',
    p: 'Höchstens drei Punkte für Inhaber und Betriebsleitung: was sich geändert hat, woher die Angabe stammt, welche Frage Sie in Ihrem Haus prüfen sollten und wer dafür zuständig ist. Ob weitere Ausgaben folgen, entscheiden wir nach diesem Test.',
    email: 'E-Mail', hotel: 'Hotel (freiwillig)',
    consent: 'Ich möchte die einmalige Testausgabe des Peak Care AI Consulting Branchenbriefings per E-Mail erhalten. Ich kann meine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Hinweise zur Verarbeitung meiner Daten stehen in der Datenschutzerklärung.',
    button: 'Testausgabe erhalten', sending: 'Wird gesendet …',
    below: 'Sie erhalten eine Mail zur Bestätigung. Erst danach sind Sie eingetragen. Abmeldung jederzeit über den Link in der Mail.',
    privacy: 'Datenschutz',
    captchaWait: 'Sicherheitsprüfung wird geladen …',
    doneH: 'Bitte prüfen Sie Ihr Postfach.',
    doneP: 'Wir haben Ihnen eine Mail mit einem Bestätigungslink geschickt. Erst nach der Bestätigung sind Sie eingetragen. Keine Mail erhalten? Bitte auch den Spam-Ordner prüfen.',
    err: { email: 'Bitte eine gültige E-Mail-Adresse angeben.', hotel: 'Bitte den Namen Ihres Hotels angeben.', consent: 'Bitte die Einwilligung bestätigen.', captcha: 'Die Sicherheitsprüfung ist fehlgeschlagen. Bitte erneut versuchen.', send: 'Das hat leider nicht geklappt. Bitte später erneut versuchen oder an kontakt.ki.hotel@gmail.com schreiben.' },
    confH: 'Anmeldung bestätigen',
    confP: 'Mit einem Klick bestätigen Sie Ihre Anmeldung zur Testausgabe.',
    confBtn: 'Jetzt bestätigen',
    confOkH: 'Vielen Dank, Sie sind eingetragen.',
    confOkP: 'Sie erhalten die Testausgabe per E-Mail. Abmeldung jederzeit über den Link in der Mail.',
    confErr: 'Der Bestätigungslink ist ungültig oder abgelaufen (7 Tage). Bitte melden Sie sich erneut an.',
    confWithdrawn: 'Diese Adresse ist abgemeldet. Wir tragen sie nicht erneut ein. Möchten Sie die Testausgabe doch erhalten, schreiben Sie uns an kontakt.ki.hotel@gmail.com.',
    back: 'Zu den Branchenbriefings',
  },
  en: {
    metaTitle: 'Get the Industry Briefing test issue | Peak Care AI Consulting',
    metaDesc: 'A single test issue of the Peak Care AI Consulting Industry Briefing for independent hotels: no more than three points, each with its source, a question to check and who is responsible.',
    label: 'Peak Care AI Consulting Industry Briefing · Test issue',
    h1: 'A single issue for independent hotels.',
    p: 'No more than three points for owners and general managers: what changed, where the information comes from, which question to check in your property and who is responsible for it. Whether further issues follow will be decided after this test.',
    email: 'Email', hotel: 'Hotel (optional)',
    consent: 'I would like to receive the one-off test issue of the Peak Care AI Consulting industry briefing by email. I can withdraw my consent at any time with effect for the future. Information about how my data is processed is available in the privacy notice.',
    button: 'Get the test issue', sending: 'Sending …',
    below: 'We will send you an email to confirm. You are only added after that. Unsubscribe at any time using the link in the email.',
    privacy: 'Privacy',
    captchaWait: 'Loading security check …',
    doneH: 'Please check your inbox.',
    doneP: 'We have sent you an email with a confirmation link. You are only added after you confirm. No email? Please also check your spam folder.',
    err: { email: 'Please enter a valid email address.', hotel: 'Please enter the name of your hotel.', consent: 'Please confirm your consent.', captcha: 'The security check failed. Please try again.', send: 'Something went wrong. Please try again later or write to kontakt.ki.hotel@gmail.com.' },
    confH: 'Confirm your subscription',
    confP: 'One click confirms your subscription to the test issue.',
    confBtn: 'Confirm now',
    confOkH: 'Thank you, you are subscribed.',
    confOkP: 'You will receive the test issue by email. Unsubscribe at any time using the link in the email.',
    confErr: 'This confirmation link is invalid or has expired (7 days). Please sign up again.',
    confWithdrawn: 'This address has unsubscribed, so we will not add it again. If you would like the test issue after all, write to kontakt.ki.hotel@gmail.com.',
    back: 'Industry briefings',
  },
  bg: {
    metaTitle: 'Заявете тестов брой на браншовия обзор | Peak Care AI Consulting',
    metaDesc: 'Еднократен тестов брой на браншовия обзор на Peak Care AI Consulting за независими хотели: най-много три точки, всяка с източник, въпрос за проверка и отговорно лице.',
    label: 'Браншов обзор на Peak Care AI Consulting · Тестов брой',
    h1: 'До три промени, които засягат вашия хотел – в един кратък имейл.',
    p: 'За собственици и управители на независими хотели, които нямат време да следят всичко: най-много три точки, всяка с източник, конкретен въпрос за проверка във вашия хотел и кой трябва да се заеме с него. Без реклама на ИИ и без излишен шум. Това е еднократен тестов брой – ще продължим само ако се окаже полезен.',
    email: 'Имейл', hotel: 'Хотел (по желание)',
    consent: 'Желая да получа по имейл еднократния тестов брой на браншовия обзор на Peak Care AI Consulting. Мога да оттегля съгласието си по всяко време с действие занапред. Информация за обработването на моите данни има в Политиката за поверителност.',
    button: 'Получете тестовия брой', sending: 'Изпращане …',
    below: 'Ще ви изпратим имейл за потвърждение. Ще бъдете записани едва след това. Можете да се отпишете по всяко време чрез връзката в имейла.',
    privacy: 'Поверителност',
    captchaWait: 'Зареждане на проверката за сигурност …',
    doneH: 'Моля, проверете пощенската си кутия.',
    doneP: 'Изпратихме ви имейл с връзка за потвърждение. Ще бъдете записани едва след потвърждението. Не сте получили имейл? Моля, проверете и папката за спам.',
    err: { email: 'Моля, въведете валиден имейл адрес.', hotel: 'Моля, въведете името на вашия хотел.', consent: 'Моля, потвърдете съгласието си.', captcha: 'Проверката за сигурност не беше успешна. Моля, опитайте отново.', send: 'За съжаление нещо се обърка. Моля, опитайте отново по-късно или пишете на kontakt.ki.hotel@gmail.com.' },
    confH: 'Потвърдете записването',
    confP: 'С едно кликване потвърждавате записването си за тестовия брой.',
    confBtn: 'Потвърдете сега',
    confOkH: 'Благодарим ви, записани сте.',
    confOkP: 'Ще получите тестовия брой по имейл. Можете да се отпишете по всяко време чрез връзката в имейла.',
    confErr: 'Връзката за потвърждение е невалидна или е изтекла (7 дни). Моля, запишете се отново.',
    confWithdrawn: 'Този адрес е отписан и няма да го запишем отново. Ако все пак желаете тестовия брой, пишете ни на kontakt.ki.hotel@gmail.com.',
    back: 'Към браншовите обзори',
  },
}

export default function BriefingSignup({ lang = 'de' }) {
  const t = T[lang] || T.en
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  // Token kommt aus dem Fragment (#c=), das index.html vor GA4 entfernt und in window.__pcaiDoiC ablegt (A919, 13.11.).
  const [confirmToken] = useState(() => {
    if (typeof window === 'undefined') return ''
    if (window.__pcaiDoiC) return window.__pcaiDoiC
    const h = window.location.hash || ''
    return h.startsWith('#c=') ? decodeURIComponent(h.slice(3)) : ''
  })
  const qParam = params.get('q') || params.get('utm_source') || ''
  const quelle = QUELLEN.includes(qParam) ? qParam : 'firmenseite'

  const [email, setEmail] = useState('')
  const [hotel, setHotel] = useState('')
  const [consent, setConsent] = useState(false)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [confState, setConfState] = useState('idle') // idle | sending | ok | error | withdrawn

  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef(null)
  const turnstileWidgetId = useRef(null)

  // Explizites Rendern wie Contact.jsx (11.07.): impliziter Auto-Scan sieht den Div sonst oft nie.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || confirmToken) return
    let cancelled = false
    let pollTimer = null
    function renderWidget() {
      if (cancelled || !turnstileRef.current || turnstileWidgetId.current !== null) return
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (token) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken(''),
      })
    }
    if (window.turnstile) renderWidget()
    else pollTimer = setInterval(() => { if (window.turnstile) { clearInterval(pollTimer); renderWidget() } }, 200)
    return () => {
      cancelled = true
      if (pollTimer) clearInterval(pollTimer)
      if (turnstileWidgetId.current !== null && window.turnstile) {
        try { window.turnstile.remove(turnstileWidgetId.current) } catch (e) { /* noop */ }
      }
      turnstileWidgetId.current = null
    }
  }, [confirmToken])

  const resetTurnstile = () => {
    setTurnstileToken('')
    if (turnstileWidgetId.current !== null && window.turnstile) {
      try { window.turnstile.reset(turnstileWidgetId.current) } catch (e) { /* noop */ }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!consent) return setError(t.err.consent)
    if (TURNSTILE_SITE_KEY && !turnstileToken) return setError(t.err.captcha)
    setSending(true)
    try {
      const website = e.target.elements['website']?.value || ''
      const res = await fetch('/.netlify/functions/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'subscribe', email, hotel, consent: true, lang, quelle, website, token: turnstileToken }),
      })
      const j = await res.json().catch(() => ({}))
      if (!res.ok || !j.ok) {
        const code = j.error === 'captcha-unavailable' ? 'captcha' : j.error
        throw new Error(t.err[code] ? code : 'send')
      }
      setDone(true)
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        window.gtag('event', 'sign_up', { method: 'pcai_briefing_doi_request', quelle })
      }
    } catch (err) {
      setError(t.err[err.message] || t.err.send)
      resetTurnstile()
    } finally {
      setSending(false)
    }
  }

  const handleConfirm = async () => {
    setConfState('sending')
    try {
      const res = await fetch('/.netlify/functions/briefing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'confirm', token: confirmToken }),
      })
      const j = await res.json().catch(() => ({}))
      if (j.error === 'withdrawn') { setConfState('withdrawn'); return }
      if (!res.ok || !j.ok) throw new Error('confirm')
      try { window.__pcaiDoiC = '' } catch (e) { /* noop */ }
      setConfState('ok')
      if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
        // Bewusst KEIN generate_lead: ein DOI-Abonnent ist kein qualifizierter Kaeuferkontakt (dot-Review 11.11.).
        window.gtag('event', 'pcai_briefing_doi_confirmed', { method: 'doi' })
      }
    } catch (err) {
      setConfState('error')
    }
  }

  const inputCls = 'w-full border border-slate-300 rounded-lg px-4 py-3 text-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-400'

  return (
    <>
      <SEO
        title={t.metaTitle}
        description={t.metaDesc}
        lang={lang}
        canonical={'https://peakcareai.com' + SIGNUP_ROUTES[lang]}
        alternates={[
          { hreflang: 'de', href: 'https://peakcareai.com' + SIGNUP_ROUTES.de },
          { hreflang: 'en', href: 'https://peakcareai.com' + SIGNUP_ROUTES.en },
          { hreflang: 'bg', href: 'https://peakcareai.com' + SIGNUP_ROUTES.bg },
        ]}
      />

      <section className="bg-navy-900 py-16">
        <div className="container-main max-w-2xl">
          <p className="text-gold-400 font-semibold text-sm uppercase tracking-widest mb-3">{t.label}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">{t.h1}</h1>
          {!confirmToken && <p className="text-white/70 leading-relaxed">{t.p}</p>}
          <p className="mt-6 text-sm flex gap-4">
            {[['de', 'Deutsch'], ['en', 'English'], ['bg', 'Български']].filter(([l]) => l !== lang).map(([l, name]) => (
              <Link key={l} to={SIGNUP_ROUTES[l]} hrefLang={l} lang={l} className="text-white/60 hover:text-gold-400 underline">
                {name}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="container-main max-w-xl">
          {confirmToken ? (
            <div>
              {confState === 'ok' ? (
                <>
                  <h2 className="text-2xl font-bold text-navy-900 mb-3">{t.confOkH}</h2>
                  <p className="text-slate-600">{t.confOkP}</p>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-navy-900 mb-3">{t.confH}</h2>
                  <p className="text-slate-600 mb-6">{t.confP}</p>
                  <button type="button" onClick={handleConfirm} disabled={confState === 'sending' || confState === 'withdrawn'}
                    className="bg-gold-400 hover:bg-gold-500 disabled:opacity-60 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors">
                    {confState === 'sending' ? t.sending : t.confBtn}
                  </button>
                  {confState === 'withdrawn' && (
                    <p className="mt-4 text-slate-700" role="status">{t.confWithdrawn}</p>
                  )}
                  {confState === 'error' && (
                    <p className="mt-4 text-red-700" role="alert">
                      {t.confErr}{' '}
                      <Link to={SIGNUP_ROUTES[lang]} className="underline">{t.button}</Link>
                    </p>
                  )}
                </>
              )}
            </div>
          ) : done ? (
            <div role="status">
              <h2 className="text-2xl font-bold text-navy-900 mb-3">{t.doneH}</h2>
              <p className="text-slate-600">{t.doneP}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <label className="block text-sm font-semibold text-navy-900 mb-1" htmlFor="pb-email">{t.email}</label>
              <input id="pb-email" type="email" required autoComplete="email" value={email}
                onChange={(e) => setEmail(e.target.value)} className={inputCls + ' mb-4'} />

              <label className="block text-sm font-semibold text-navy-900 mb-1" htmlFor="pb-hotel">{t.hotel}</label>
              <input id="pb-hotel" type="text" autoComplete="organization" maxLength={120} value={hotel}
                onChange={(e) => setHotel(e.target.value)} className={inputCls + ' mb-4'} />

              {/* Honeypot, für Menschen unsichtbar */}
              <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
                <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-600 mb-5">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
                <span>{t.consent}</span>
              </label>

              <div ref={turnstileRef} className="turnstile-widget" style={{ marginBottom: '8px' }}></div>
              {TURNSTILE_SITE_KEY && !turnstileToken && !sending && (
                <p className="text-xs text-slate-400 mb-3">{t.captchaWait}</p>
              )}

              <button type="submit" disabled={sending || (TURNSTILE_SITE_KEY && !turnstileToken)}
                className="w-full bg-gold-400 hover:bg-gold-500 disabled:opacity-60 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors">
                {sending ? t.sending : t.button}
              </button>

              {error && <p className="mt-4 text-red-700" role="alert">{error}</p>}

              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                {t.below}{' '}
                <Link to="/privacy" className="underline hover:text-navy-600">{t.privacy}</Link>
              </p>
            </form>
          )}

          <p className="mt-10 text-sm">
            <Link to="/blog" className="text-navy-700 hover:text-gold-500 underline">{t.back}</Link>
          </p>
        </div>
      </section>
    </>
  )
}
