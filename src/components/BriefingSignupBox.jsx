import { Link } from 'react-router-dom'

// Hinweis am Ende der Branchenbrief-Artikel auf die Anmeldung zur einmaligen Testausgabe (SEO/GEO 11.11.2026, A853-PCAI).
// ?q=firmenseite = Pflichtattribut QUELLE.
// 02.12.2026 (BG-Umbau Stufe 1): BG-Text ergaenzt (Vorlage PCAI). Eine BG-Anmeldeseite gibt es erst in
// Stufe 2 (Einwilligungstext = Rechtsfrage), deshalb fuehrt der BG-Knopf auf die englische Anmeldung und sagt das.
// Unbekannte Sprache faellt auf EN zurueck, statt undefined zu liefern.
const TXT = {
  de: { h: 'Testausgabe des Branchenbriefings', p: 'Höchstens drei Punkte für Inhaber und Betriebsleitung, je Punkt mit Quelle und Prüffrage. Freiwillig und einmalig, Anmeldung mit Bestätigung per Mail.', btn: 'Testausgabe anfordern', to: '/briefing-anmeldung?q=firmenseite' },
  en: { h: 'Industry Briefing test issue', p: 'No more than three points for owners and general managers, each with its source and a question to check. Optional and one-off, sign-up confirmed by email.', btn: 'Get the test issue', to: '/briefing-signup?q=firmenseite' },
  bg: { h: 'Тестов брой на браншовия обзор', p: 'Най-много три точки за собственици и управители, всяка с източник и въпрос за проверка. Доброволно и еднократно, записване с потвърждение по имейл.', btn: 'Заявете тестовия брой (на английски)', to: '/briefing-signup?q=firmenseite' },
}

export default function BriefingSignupBox({ lang }) {
  const t = TXT[lang] || TXT.en
  if (!t) return null
  return (
    <section className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="container-main max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-bold text-navy-900 mb-3">{t.h}</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">{t.p}</p>
        <Link to={t.to} className="inline-flex items-center justify-center bg-navy-900 hover:bg-navy-800 text-white font-semibold px-8 py-4 rounded-xl transition-colors">
          {t.btn} →
        </Link>
      </div>
    </section>
  )
}
