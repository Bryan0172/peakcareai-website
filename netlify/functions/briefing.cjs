// netlify/functions/briefing.js — PCAI Branchenbriefing, einmalige Testausgabe: Anmeldung mit eigenem Double-Opt-In
// (SEO/GEO 11.11.2026, Vorgang A853-PCAI / V-PCAI-NEWSLETTER; Bauweise wie BC-Briefing banskoconcierge.com, live seit 06.10.).
// Ablauf, zustandslos:
//   1) POST {action:'subscribe'} -> Turnstile + Einwilligung pruefen, Bestaetigungsmail mit signiertem Link senden.
//      Kein Brevo-Listeneintrag und KEINE Mail an Andreas. Verarbeitet wird trotzdem: Versand der Bestaetigungsmail
//      ueber Brevo (Versandprotokoll mit Empfaengeradresse), Turnstile-Pruefung bei Cloudflare, Server-/Funktionslogs
//      bei Netlify. Der Link traegt E-Mail, ggf. Hotel, Quelle, Sprache, Zeitpunkt, Einwilligungsversion
//      VERSCHLUESSELT (AES-256-GCM, dot-Restpunkt 1, 13.11.): ohne Schluessel nicht lesbar, Manipulation faellt auf.
//   2) Link /briefing-anmeldung#c=TOKEN (DE) bzw. /briefing-signup#c=TOKEN (EN). Das Token steht im FRAGMENT (#):
//      Browser senden es nie an Netlify (kein Server-Log), nie im Referer; index.html entfernt es vor dem
//      GA4-Seitenaufruf aus der Adresszeile (kein Token in page_location). Seite zeigt Knopf "Bestaetigen"
//      (Mail-Scanner koennen so nicht still bestaetigen).
//   3) POST {action:'confirm'} -> Token pruefen (AES-GCM, 7 Tage) -> Kontakt in Brevo-Liste #12
//      "PCAI Branchenbriefing Test 2026-12" (MARKETING 11.11.).
//      V4 (A919, dot-Restfehler 13.11. Punkt 4, 15.11.): Nachweis-Attribute sind LISTENSPEZIFISCH (Praefix PCAI_),
//      weil das BC Briefing im selben Brevo-Konto die globalen DOI_ANGEFORDERT/DOI_BESTAETIGT/SPRACHE fuehrt:
//      ein BC-Nachweis darf hier weder als Widerruf zaehlen noch von hier ueberschrieben werden.
//      Attribute: PCAI_SPRACHE, PCAI_QUELLE, PCAI_DOI_ANGEFORDERT, PCAI_DOI_BESTAETIGT, PCAI_EINWILLIGUNG, HOTEL.
//      Gezaehlt fuer die Schwelle 27.11. wird NUR PCAI_DOI_BESTAETIGT.
//      Widerrufssperre (V4, dot-Restfehler Punkt 2): Regel "ein Link, der vor dem letzten Zustandswechsel
//      ausgestellt wurde, aendert nichts mehr". Vor dem Eintrag GET /contacts/{email}:
//        - emailBlacklisted (globale Abmeldung bei Brevo)                       -> 409 withdrawn
//        - PCAI_GESPERRT gesetzt und Link aelter als die Sperre                  -> 409 withdrawn
//        - schon bestaetigt, nicht mehr in Liste 12, Link aelter als Bestaetigung -> 409 withdrawn
//        - schon bestaetigt und in Liste 12                                      -> 200 already (Nachweis bleibt)
//      Ein NACH der Sperre neu angeforderter Link (neue Einwilligung) darf wieder eintragen.
//      Loeschpfad: scripts/briefing-sperre.cjs (Liste 12 austragen, PCAI-Angaben leeren, PCAI_GESPERRT setzen;
//      endgueltige Loeschung des Restkontakts erst, wenn die Sperre aelter als die Link-Gueltigkeit von 7 Tagen ist,
//      dann ist jeder vor der Sperre ausgestellte Link abgelaufen).
//   Protokolle: console.error schreibt nur Statuscodes, nie E-Mail, Hotel oder Brevo-Antworttext.
// Env: BREVO_API_KEY, CLOUDFLARE_TURNSTILE_SECRET (beide schon in den PCAI-Site-Settings, genutzt von lead.js).
// Schluessel wird aus BREVO_API_KEY abgeleitet; kein zusaetzliches Secret. FEHLT BREVO_API_KEY, antwortet die
// Funktion 503 und tut nichts (fail-closed, V4 Punkt 5) - es gibt keinen Ersatzschluessel.
// VORAUSSETZUNG vor Deploy (MARKETING, Brevo-Oberflaeche): Kontaktattribute PCAI_SPRACHE, PCAI_QUELLE (Text),
// PCAI_DOI_ANGEFORDERT, PCAI_DOI_BESTAETIGT, PCAI_GESPERRT, PCAI_EINWILLIGUNG (alle als Text, ISO-Zeit) anlegen,
// sonst lehnt Brevo den Eintrag ab (502, kein falsches OK).
const crypto = require('crypto');

const LIST_ID = 12;
const SENDER = { email: 'peakcare@peak-care.com', name: 'Peak Care AI Consulting' }; // in Brevo verifiziert (wie lead.js)
const REPLY_TO = { email: 'kontakt.ki.hotel@gmail.com', name: 'Peak Care AI Consulting' }; // PCAI-Absenderadresse laut Hausregel
const BASE = { de: 'https://peakcareai.com/briefing-anmeldung', en: 'https://peakcareai.com/briefing-signup', bg: 'https://peakcareai.com/briefing-zapisvane' };
// 02.12.2026 (BG Stufe 2): Sprache der Anmeldung de/en/bg; alles andere faellt auf en zurueck.
// BG-Wortlaut (Mail, Fusszeile) ENTWURF PCAI: vor Livegang muttersprachliche UND rechtliche Pruefung (Double-Opt-in).
const pickLang = (x) => (x === 'de' || x === 'bg' ? x : 'en');
const MAX_AGE_MS = 7 * 24 * 3600 * 1000;
const QUELLEN = ['gespraech', 'linkedin', 'firmenseite', 'empfehlung'];

const json = (statusCode, obj) => ({
  statusCode,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  body: JSON.stringify(obj),
});

// Einwilligungsversion = Wortlaut Haekchen + Datenschutzabschnitt; Zuordnung Version -> Wortlaut im Fachblatt A919 und in git.
const CONSENT_VERSION = 'pcai-briefing-test-v4-2026-11-15';
// Fail-closed (V4 Punkt 5): ohne BREVO_API_KEY kein Schluessel, kein Ersatzwert; der Handler prueft das vor allem anderen.
const hasKey = () => typeof process.env.BREVO_API_KEY === 'string' && process.env.BREVO_API_KEY.length >= 16;
const key = () => {
  if (!hasKey()) throw new Error('config');
  return crypto.createHash('sha256').update('pcai-briefing-doi-enc|' + process.env.BREVO_API_KEY).digest();
};
const ms = (v) => { const n = Date.parse(v || ''); return Number.isFinite(n) ? n : 0; };
function seal(payload) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const ct = Buffer.concat([c.update(JSON.stringify(payload), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), ct]).toString('base64url');
}
function open(token) {
  try {
    const buf = Buffer.from(String(token || ''), 'base64url');
    if (buf.length < 29 || buf.length > 2000) return null;
    const d = crypto.createDecipheriv('aes-256-gcm', key(), buf.subarray(0, 12));
    d.setAuthTag(buf.subarray(12, 28));
    const p = JSON.parse(Buffer.concat([d.update(buf.subarray(28)), d.final()]).toString('utf8'));
    if (!p.e || !p.t || Date.now() - p.t > MAX_AGE_MS || p.t > Date.now() + 60000) return null;
    return p;
  } catch (e) { return null; }
}

async function verifyTurnstile(token, ip) {
  if (!token) return 'fail';
  try {
    const body = new URLSearchParams();
    body.append('secret', process.env.CLOUDFLARE_TURNSTILE_SECRET || '');
    body.append('response', token);
    if (ip) body.append('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    if (!res.ok) return 'error';
    const j = JSON.parse(await res.text());
    return j.success === true ? 'pass' : 'fail';
  } catch (e) {
    return 'error';
  }
}

function parseBody(event) {
  let raw = event.body || '';
  if (event.isBase64Encoded) raw = Buffer.from(raw, 'base64').toString('utf8');
  try { return JSON.parse(raw); } catch (e) { return {}; }
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const FOOT = {
  de: 'Peak Care AI Consulting &middot; „PEAK CARE“ EDPK, Bansko, Bulgarien &middot; <a href="https://peakcareai.com/privacy" style="color:#E8D5B0">Datenschutz</a> &middot; <a href="https://peakcareai.com/imprint" style="color:#E8D5B0">Impressum</a>',
  en: 'Peak Care AI Consulting &middot; "PEAK CARE" EDPK, Bansko, Bulgaria &middot; <a href="https://peakcareai.com/privacy" style="color:#E8D5B0">Privacy</a> &middot; <a href="https://peakcareai.com/imprint" style="color:#E8D5B0">Imprint</a>',
  bg: 'Peak Care AI Consulting &middot; „ПИЙК КЕЪР“ ЕДПК, Банско, България &middot; <a href="https://peakcareai.com/privacy" style="color:#E8D5B0">Поверителност</a> &middot; <a href="https://peakcareai.com/imprint" style="color:#E8D5B0">Данни за дружеството</a>',
};
const MAIL = {
  de: ['Bitte bestätigen Sie Ihre Anmeldung - Peak Care AI Consulting Branchenbriefing (Testausgabe)', 'Bitte bestätigen Sie Ihre Anmeldung',
    'Vielen Dank für Ihr Interesse an der Testausgabe des Peak Care AI Consulting Branchenbriefings: höchstens drei Punkte für Inhaber und Betriebsleitung unabhängiger Hotels, je Punkt mit Quelle und Prüffrage.',
    'Anmeldung bestätigen',
    'Falls Sie diese Anmeldung nicht veranlasst haben, ignorieren Sie diese Nachricht einfach. Ohne Ihre Bestätigung erfolgt keine Anmeldung. Sie können sich jederzeit abmelden.'],
  en: ['Please confirm your subscription - Peak Care AI Consulting Industry Briefing (test issue)', 'Please confirm your subscription',
    'Thank you for your interest in the test issue of the Peak Care AI Consulting Industry Briefing: no more than three points for owners and general managers of independent hotels, each with its source and a question to check.',
    'Confirm subscription',
    'If you did not request this, simply ignore this message. No subscription is made until you confirm. You can unsubscribe at any time.'],
  bg: ['Моля, потвърдете записването си - браншов обзор на Peak Care AI Consulting (тестов брой)', 'Моля, потвърдете записването си',
    'Благодарим ви за интереса към тестовия брой на браншовия обзор на Peak Care AI Consulting: най-много три точки за собственици и управители на независими хотели, всяка с източник и въпрос за проверка.',
    'Потвърдете записването',
    'Ако не сте заявили това записване, просто пренебрегнете това съобщение. Без вашето потвърждение записване няма да бъде направено. Можете да се отпишете по всяко време.'],
};
function mailHtml(lg, url) {
  const [, h, p, btn, small] = MAIL[lg];
  return '<!DOCTYPE html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#F5F7FA;font-family:Arial,sans-serif;color:#0B1F33">' +
    '<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">' +
    '<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-top:4px solid #C9A84C"><tr><td style="padding:32px 36px">' +
    '<p style="margin:0 0 6px;font-size:12px;letter-spacing:2px;color:#C9A84C">PEAK CARE AI CONSULTING</p>' +
    '<h1 style="margin:0 0 18px;font-size:22px;font-weight:bold">' + h + '</h1>' +
    '<p style="margin:0 0 24px;font-size:16px;line-height:1.55">' + p + '</p>' +
    '<p style="margin:0 0 28px"><a href="' + url + '" style="background:#0B1F33;color:#ffffff;text-decoration:none;padding:14px 28px;font-size:15px;display:inline-block">' + btn + '</a></p>' +
    '<p style="margin:0;font-size:13px;line-height:1.5;color:#555">' + small + '</p>' +
    '</td></tr><tr><td style="padding:16px 36px;background:#0B1F33;font-size:11px;line-height:1.5;color:#d9d3c3">' + FOOT[lg] + '</td></tr></table></td></tr></table></body></html>';
}

const brevo = (path, method, body) => fetch('https://api.brevo.com/v3' + path, {
  method,
  headers: { 'api-key': process.env.BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return json(405, { ok: false, error: 'method' });
  if (!hasKey()) { console.error('pcai briefing config missing'); return json(503, { ok: false, error: 'config' }); }
  const data = parseBody(event);

  // ---- Schritt 3: Bestaetigung ----
  if (data.action === 'confirm') {
    const p = open(data.token);
    if (!p) return json(400, { ok: false, error: 'token' });
    const lg = pickLang(p.l);
    let blockedAt = 0;
    try {
      // Widerrufssperre: alter, noch gueltiger Link darf eine Abmeldung nicht aufheben.
      const g = await fetch('https://api.brevo.com/v3/contacts/' + encodeURIComponent(p.e), {
        headers: { 'api-key': process.env.BREVO_API_KEY, accept: 'application/json' },
      });
      if (g.status === 200) {
        const c = JSON.parse(await g.text());
        const a = c.attributes || {};
        const inList = Array.isArray(c.listIds) && c.listIds.includes(LIST_ID);
        const confirmedAt = ms(a.PCAI_DOI_BESTAETIGT); // nur der PCAI-Nachweis zaehlt, nie DOI_BESTAETIGT einer anderen Liste
        blockedAt = ms(a.PCAI_GESPERRT);
        if (c.emailBlacklisted === true) return json(409, { ok: false, error: 'withdrawn' });
        if (blockedAt && p.t <= blockedAt) return json(409, { ok: false, error: 'withdrawn' });
        if (confirmedAt && inList && !blockedAt) return json(200, { ok: true, lang: lg, already: true }); // wiederholter Klick, Nachweis bleibt
        if (confirmedAt && !inList && p.t <= confirmedAt) return json(409, { ok: false, error: 'withdrawn' });
      } else if (g.status !== 404) {
        console.error('pcai briefing confirm lookup status', g.status);
        return json(502, { ok: false, error: 'send' });
      }
    } catch (e) { console.error('pcai briefing confirm lookup threw'); return json(502, { ok: false, error: 'send' }); }
    const attributes = {
      PCAI_SPRACHE: lg,
      PCAI_QUELLE: QUELLEN.includes(p.q) ? p.q : 'firmenseite',
      PCAI_DOI_ANGEFORDERT: new Date(p.t).toISOString(),
      PCAI_DOI_BESTAETIGT: new Date().toISOString(),
      PCAI_EINWILLIGUNG: p.v || CONSENT_VERSION,
    };
    if (p.h) attributes.HOTEL = String(p.h).slice(0, 120);
    if (blockedAt) attributes.PCAI_GESPERRT = ''; // neue Einwilligung nach frueherer Sperre (Link juenger als die Sperre, oben geprueft)
    try {
      const res = await brevo('/contacts', 'POST', { email: p.e, listIds: [LIST_ID], updateEnabled: true, attributes });
      if (res.ok || res.status === 204) return json(200, { ok: true, lang: lg });
      console.error('pcai briefing confirm rejected status', res.status);
    } catch (e) { console.error('pcai briefing confirm threw'); }
    return json(502, { ok: false, error: 'send' });
  }

  // ---- Schritt 1: Anmeldung anfordern ----
  if (data.website) return json(200, { ok: true }); // Honeypot: stiller Erfolg, nichts senden

  const email = String(data.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) return json(400, { ok: false, error: 'email' });
  if (data.consent !== true) return json(400, { ok: false, error: 'consent' });
  const hotel = String(data.hotel || '').trim().slice(0, 120); // freiwillig (dot-Review 11.11.)

  const ip = (event.headers && (event.headers['cf-connecting-ip'] || event.headers['x-forwarded-for'])) || '';
  const verdict = await verifyTurnstile(data.token, ip);
  if (verdict !== 'pass') return json(400, { ok: false, error: verdict === 'error' ? 'captcha-unavailable' : 'captcha' });

  const lg = pickLang(data.lang);
  const q = QUELLEN.includes(data.quelle) ? data.quelle : 'firmenseite';
  const url = BASE[lg] + '#c=' + seal(Object.assign({ e: email, q, l: lg, t: Date.now(), v: CONSENT_VERSION }, hotel ? { h: hotel } : {}));

  try {
    const res = await brevo('/smtp/email', 'POST', {
      sender: SENDER, replyTo: REPLY_TO, to: [{ email }],
      subject: MAIL[lg][0], htmlContent: mailHtml(lg, esc(url)),
      tags: ['pcai-briefing-doi'],
    });
    if (res.ok) return json(200, { ok: true });
    console.error('pcai briefing DOI mail rejected status', res.status);
  } catch (e) { console.error('pcai briefing DOI mail threw'); }
  return json(502, { ok: false, error: 'send' });
};
