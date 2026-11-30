import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

// /ki-telefonassistent-hotel — Startfassung DE nach dot (DOT_BRAIN_20261129_SICHTBARKEIT_3_MARKEN, 09:01 Sofia).
// Vorbereitet 29.11.2026 durch Dispatcher HP. NICHT gemergt, NICHT deployt, kein Indexierungsantrag.
// Regeln: kein Demo-Knopf, keine Garantien, keine PMS-Zusage, keine pauschale Datenschutz-Zusage.
// /ai-offer-assistant-hotels ist eine andere Leistung und bleibt unberührt.
// Messung: Klick auf den Pilot-Button ist nur ein Klick-Ereignis (pcai_phone_pilot_click),
// eine bestätigte Anfrage zählt erst über den bestehenden Kontaktweg (generate_lead auf /contact).

function trackPilotClick(position) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'pcai_phone_pilot_click', { cta_position: position, page_path: '/ki-telefonassistent-hotel' })
    }
  } catch { /* Messung darf die Navigation nie blockieren */ }
}

const PILOT_COVERS =
  'Ihr Hotel legt fest, welche Anrufe weitergeleitet werden und welche Antworten der Assistent geben darf. Er beantwortet freigegebene Standardfragen, erfasst Reservierungswünsche und Rückrufdaten und übergibt die übrigen Anliegen nach Ihren Regeln. Im Einstiegspilot bestätigt er keine Zimmerbuchungen, nimmt keine Zahlungen entgegen und gibt keine unbestätigten Preise oder Verfügbarkeiten durch.'

const BENEFIT =
  'Wir vergleichen eine vereinbarte Ausgangswoche mit dem Pilot: Welche Anrufe wurden erfasst? Welche Rückrufbitten erreichten Ihr Team vollständig? Wie viele Minuten hat die Rezeption für Rückrufe und Nachbearbeitung aufgewendet? So sehen Sie, ob es sich in Ihrem Betrieb lohnt.'

const BENEFIT_NOTE =
  'Beim Vergleich berücksichtigen wir Wochentage, Anrufvolumen und die Art der Anliegen. Eine bestimmte Einsparung sagen wir nicht zu.'

const TEAM_KEEPS =
  'Sie behalten die Kontrolle über Antworten, Öffnungszeiten, Weiterleitung und Eskalation. Wir vereinbaren vor dem Start, wie sich der Assistent zu erkennen gibt, welche Daten für die Bearbeitung erforderlich sind und an wen er schwierige Fälle übergibt.'

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'KI-Telefonassistent für Hotels (Pilot)',
  provider: { '@type': 'Organization', name: 'Peak Care AI', url: 'https://peakcareai.com' },
  description:
    'Pilot für unabhängige Hotels: Ein KI-Telefonassistent nimmt Anrufe bei besetzter Leitung und außerhalb der Rezeptionszeiten entgegen, beantwortet freigegebene Standardfragen und übergibt Reservierungswünsche und Rückrufbitten geordnet an das Team.',
  audience: { '@type': 'Audience', audienceType: 'Hoteldirektion, Rezeptionsleitung unabhängiger Hotels' },
  url: 'https://peakcareai.com/ki-telefonassistent-hotel',
  inLanguage: 'de',
}

function PilotButton({ position, label }) {
  return (
    <Link
      to="/contact"
      onClick={() => trackPilotClick(position)}
      className="inline-flex items-center justify-center gap-2 bg-gold-400 hover:bg-gold-500 text-navy-900 font-bold px-8 py-4 rounded-xl transition-colors duration-200 text-base shadow-lg shadow-gold-400/20"
    >
      {label}
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
      </svg>
    </Link>
  )
}

export default function KiTelefonassistentHotel() {
  return (
    <>
      <SEO
        lang="de"
        title="KI-Telefonassistent für Hotels | Peak Care AI"
        description="Verpasste Hotelanrufe auffangen, Reservierungswünsche geordnet übergeben und die Rezeption entlasten. Pilot für unabhängige Hotels anfragen."
        jsonLd={[SCHEMA]}
      />

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-900">
        <div className="container-main relative py-20 md:py-24">
          <div className="max-w-3xl">
            <p className="text-gold-400 text-xs font-semibold tracking-[0.15em] uppercase mb-6">
              KI-Telefonassistent · Pilot für unabhängige Hotels
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-[1.08] tracking-tight mb-6">
              Wenn Ihre Rezeption nicht abheben kann.
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-2xl">
              Ein KI-Telefonassistent für unabhängige Hotels, der Anrufe bei besetzter Leitung und außerhalb Ihrer
              Rezeptionszeiten entgegennimmt. Ihre Gäste bekommen eine Antwort auf häufige Fragen.
              Reservierungswünsche, späte Anreisen und Rückrufbitten gehen geordnet an Ihr Team. Sie entscheiden, bei
              welchen Anliegen ein Mensch übernimmt.
            </p>
            <PilotButton position="hero" label="Pilot für mein Hotel anfragen" />
            <p className="text-sm text-white/55 leading-relaxed mt-4 max-w-xl">
              Wir schauen zuerst gemeinsam, wann Anrufe liegen bleiben und was Ihr Team dafür heute aufwenden muss.
              Danach erhalten Sie einen konkreten Vorschlag für den Pilot. Eine Anfrage verpflichtet zu nichts.
            </p>
          </div>
        </div>
      </section>

      {/* ─── WAS DER PILOT ABDECKT ────────────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">Was der Pilot abdeckt</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{PILOT_COVERS}</p>
          </div>
        </div>
      </section>

      {/* ─── WORAN SIE DEN NUTZEN ERKENNEN ───────────────────────────── */}
      <section className="section-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">Woran Sie den Nutzen erkennen</h2>
            <p className="text-slate-600 leading-relaxed text-lg mb-4">{BENEFIT}</p>
            <p className="text-slate-500 text-sm leading-relaxed">{BENEFIT_NOTE}</p>
          </div>
        </div>
      </section>

      {/* ─── WAS BEI IHREM TEAM BLEIBT ───────────────────────────────── */}
      <section className="section-light">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">Was bei Ihrem Team bleibt</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{TEAM_KEEPS}</p>
          </div>
        </div>
      </section>

      {/* ─── ABSCHLUSS ────────────────────────────────────────────────── */}
      <section className="bg-navy-900 py-20">
        <div className="container-main text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight max-w-3xl mx-auto">
            Wie viele Hotelanrufe bleiben in einer normalen Woche liegen? Lassen Sie uns das an Ihrem Betrieb prüfen.
          </h2>
          <PilotButton position="abschluss" label="Pilot anfragen" />
        </div>
      </section>
    </>
  )
}
