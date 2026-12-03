// netlify/functions/lead.js — PCAI-Kontaktanfragen → Brevo-Mail (Zustellung in den Posteingang, wie BC).
// AJAX-Endpoint: liefert JSON-Status (kein Redirect). Bei Versand-Fehler 502 → der Client zeigt KEIN
// falsches "gesendet" (verhindert stillen Lead-Verlust). Benötigt env BREVO_API_KEY (Netlify-Site-Settings).
const BREVO_URL = 'https://api.brevo.com/v3/smtp/email';
const SENDER = { email: 'peakcare@peak-care.com', name: 'Peak Care AI Website' };

// PATCH 03.09.2026 (SEO/GEO, REQ-2026-09-02-PCAI-BITTET-SEO-GEO-UM-DIE-SERVERSEITIGE-
// FORMULAR-HAERTUNG): Fail-Verhalten auf das PC/BC-Muster umgestellt (31.07.2026, teuer
// gelernt). Vorher fiel ein FEHLENDES Token genauso "open" (=> durchgelassen) wie ein
// technischer Cloudflare-Fehler — die eine Zeile, die einen echten Bot von einem
// Verifikations-Hickup unterscheidet, fehlte. Jetzt: fehlendes/leeres Token faellt CLOSED
// (false), jeder technische Fehler (HTTP, Parse, Netzwerk) faellt weiterhin OPEN (true) —
// ein Cloudflare-Ausfall darf nie einen echten Lead stumm killen.
//
// PATCH 08.09.2026 (SEO/GEO, REQ-2026-09-04-A440-PCAI-BITTET-ANDREAS-...): "failing open"
// hiess bisher woertlich "wie ein bestandener Check behandeln" -- am 04.09. kam dadurch ein
// erfundener Token als ganz normaler, unmarkierter Lead durch, weil ein technischer Fehler
// beim Cloudflare-Aufruf (nicht das Secret, das war laut token-inventory.md seit 11.07.
// gesetzt) nicht von einem echten "success:true" zu unterscheiden war. Rueckgabewert daher
// jetzt ein Tri-State ('pass' | 'fail' | 'error') statt boolean: 'error' liefert den Lead
// weiterhin aus (kein stummer Verlust bei einem Cloudflare-Hickup), aber sichtbar
// gekennzeichnet statt ununterscheidbar von einer echten Verifikation -- s. Handler unten.
async function verifyTurnstile(token, ip) {
  if (!token) return 'fail';
  try {
    const body = new URLSearchParams();
    body.append('secret', process.env.CLOUDFLARE_TURNSTILE_SECRET || '');
    body.append('response', token);
    if (ip) body.append('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', body,
    });
    if (!res.ok) {
      console.error(`Turnstile siteverify HTTP ${res.status} — treating as unverified, not as pass`);
      return 'error';
    }
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch (e) {
      console.error('Turnstile siteverify returned non-JSON — treating as unverified, not as pass', text.slice(0, 200));
      return 'error';
    }
    return json.success === true ? 'pass' : 'fail';
  } catch (e) {
    console.error('Turnstile verification threw — treating as unverified, not as pass', (e && e.message) || String(e));
    return 'error';
  }
}

// PATCH 03.09.2026 (SEO/GEO, dieselbe REQ): eine blockierte PCAI-Einsendung verschwand
// bisher spurlos ("still akzeptieren, kein Mailversand"). Uebernommen aus dem PC/BC-Muster
// (09.08.2026): eine sichtbare Alarm-Mail mit Rohdaten, Verdikt und Feld-Whitelist (nur
// Feldnamen, die dieses Formular kennt, zaehlen — verhindert, dass injizierte Zusatzfelder
// die Zaehlung verzerren, A386-SEO).
async function notifyBlocked(reason, data, formName, client) {
  // PATCH 17.09.2026 (SEO/GEO, auf REQ-2026-09-17-DIE-VERIFY-TEST-AUSNAHME-FUER-DIE-TURNSTILE-
  // WARNMAIL-IST-DOKUMENTIERT-ABER-IM-CODE-NICHT-VORHANDEN-DREI-FEHLALARME-PRO-AUDIT-TAG):
  // Der taegliche Funnel-Outcome-Check (`daily-system-health-audit`, SCHRITT 4.5) sendet drei
  // synthetische Anfragen und loest die Turnstile-Challenge per Konstruktion NICHT. Jede davon
  // erzeugte bisher eine Warnmail in genau dem Kanal, der einen ECHTEN blockierten Lead melden
  // soll — die Abstumpfung, die die Ausnahme verhindern sollte. Die Ausnahme steht seit dem
  // 10.07.2026 in der Task-Definition, war aber nie im Produktivcode vorhanden.
  // ‼️ Bewusst KEIN stiller Abbruch: der Vorgang geht ins Netlify-Funktionslog, damit eine
  // missbraeuchliche Verwendung des Markers nachweisbar bleibt und nichts spurlos verschwindet.
  // ‼️ Ein echter Interessent ist nicht betroffen: dieser Pfad wird ausschliesslich erreicht,
  // wenn die Uebermittlung ohnehin schon blockiert ist — unterdrueckt wird die MELDUNG, nie
  // eine Zustellung. Der Marker wird ueber ALLE Werte geprueft, weil der Audit ihn je nach
  // Marke in `name`, `message`, `company` oder `role` traegt.
  const VERIFY_MARKER = 'system verify-test';
  if (Object.values(data || {}).some((v) => String(v).toLowerCase().includes(VERIFY_MARKER))) {
    console.log('notifyBlocked suppressed: SYSTEM VERIFY-TEST marker present', { reason, formName });
    return;
  }
  try {
    const KNOWN_FIELDS = ['anliegen', 'name', 'company', 'email', 'role', 'message']; // anliegen: 03.12.2026 (P1)
    const payload = Object.entries(data).filter(([k]) => KNOWN_FIELDS.includes(k));
    const rows = payload
      .map(([k, v]) => `<tr><td style="padding:4px 12px;font-weight:600;vertical-align:top;border-bottom:1px solid #eee">${esc(k)}</td><td style="padding:4px 12px;border-bottom:1px solid #eee">${esc(v)}</td></tr>`)
      .join('')
      // PATCH 12.09.2026 (SEO/GEO, REQ-2026-09-12-DIE-PCAI-BLOCKIERMAIL-ZEIGT-DAS-TURNSTILE-FELD-NICHT):
      // Token-Fingerabdruck-Zeile aus PC/BC (11.09.) hierher gespiegelt, aus Konsistenz. Rein
      // additiv, NICHT Teil von `payload`/`filled` — Bot-Erkennung bleibt unveraendert.
      + (() => {
          const tok = String(data['cf-turnstile-response'] || '');
          const fp = tok ? `${esc(tok.slice(0, 12))}… · ${tok.length} Z.` : '(leer)';
          return `<tr><td style="padding:4px 12px;font-weight:600;vertical-align:top;border-bottom:1px solid #eee;color:#888">cf-turnstile-response</td><td style="padding:4px 12px;border-bottom:1px solid #eee;color:#888">${fp}</td></tr>`;
        })();
    const filled = payload.filter(([, v]) => String(v || '').trim() !== '').length;
    // PATCH 03.09.2026 (SEO/GEO, REQ-2026-08-26-SEO-SE4-ZUSTELLTEST-..., aus PC mitgezogen fuer
    // Konsistenz): bekannte Nicht-Browser-User-Agents bekommen ein eigenes Verdikt statt als
    // "MENSCH MOEGLICH" durchzurutschen — rein additive Praezisierung, aendert die Blockade nicht.
    const ua = (client && client.ua) || '';
    const NON_BROWSER_UA = /\bcurl\/|\bwget\/|python-requests|node-fetch|axios\/|Go-http-client|PostmanRuntime/i;
    // PATCH 19.09.2026 (SEO/GEO, A510-SEO, Andreas-Go im Chat "ja, mach das so"): die Einstufung
    // war bisher NUR ein HTML-Text und damit maschinell nicht auswertbar. A510 verlangt, BOT-
    // Faelle nicht mehr zuzustellen -- dafuer braucht es ein Flag. Bewusst als EIN Objekt je
    // Zweig statt einer zweiten, danebenlaufenden Bedingungsliste: eine spaeter ergaenzte
    // Heuristik muss ihr `bot`-Flag zwangsweise mitangeben und kann nicht still in die falsche
    // Klasse rutschen. Der Verdikt-TEXT ist gegenueber der Vorfassung unveraendert.
    // ‼️ PCAI kennt bewusst WENIGER Bot-Zweige als BC/PC (kein arrival-Feld, kein
    // botContentSignals) -- das ist Bestand, nicht Teil dieses Patches. Folge fuer A510: hier
    // wird WENIGER unterdrueckt als auf BC/PC, nie mehr. Die Richtung ist die sichere.
    const verdictInfo = filled === 0
      ? { bot: true, html: '<strong style="color:#b00">BOT (sehr wahrscheinlich)</strong> — kein einziges Nutzfeld ausgefuellt; ein Mensch haette mindestens eines befuellt.' }
      : NON_BROWSER_UA.test(ua)
      ? { bot: true, html: '<strong style="color:#b00">TESTVERKEHR/BOT (Nicht-Browser-User-Agent)</strong> — Nutzfelder gefuellt, aber der User-Agent stammt erkennbar nicht aus einem Browser.' }
      : { bot: false, html: '<strong style="color:#0a0">MENSCH MOEGLICH</strong> — es wurden Nutzfelder ausgefuellt, bitte inhaltlich pruefen.' };
    const verdict = verdictInfo.html;
    // A510-Torschluss. Ausnahme SE4: ausfuehrliche Begruendung in banskoconcierge-website/
    // netlify/functions/lead.js (gleiche Stelle). Kurz: SE4s EINZIGER Beleg ist genau diese
    // Mail; wuerde sie unterdrueckt, meldete SE4 Gruen auf einer Messung, die nie stattfand.
    const SE4_MARKER = 'se4-wirksamkeitsnachweis';
    const isSe4Proof = Object.values(data || {}).some((v) => String(v).toLowerCase().includes(SE4_MARKER));
    // PATCH 04.10.2026 (SEO/GEO, REQ-2026-10-04-TURNSTILE-WARNMAILS-EIGENE-TESTS-NICHT-AN-ANDREAS-,
    // Andreas im Chat: "Go Turnstile"): der SE4-Beleg bleibt erhalten (die Mail wird weiter gesendet),
    // geht aber NUR an den Hub, ohne Bcc, und traegt [TEST] + Einstufung EIGENTEST. Alle uebrigen
    // Faelle laufen unveraendert wie bisher (TO + BCC Andreas).
    const HUB_ONLY = [{ email: 'peakcare@peak-care.com', name: 'Peak Care Hub' }];
    if (verdictInfo.bot && !isSe4Proof) {
      // Kein stiller Abbruch (A510 verlangt internes Logging): strukturiert ins Netlify-
      // Funktionslog. Ein Zaehler je Marke in einer Datei ist hier nicht moeglich -- die
      // Function ist stateless, ihr Dateisystem read-only bzw. pro Aufruf verworfen.
      console.log('A510 notifyBlocked suppressed: bot-classified', JSON.stringify({
        marker: 'A510_BOT_SUPPRESSED', brand: 'PCAI', reason, formName,
        filled, ua, ip: (client && client.ip) || '', at: new Date().toISOString(),
      }));
      return;
    }
    // PATCH 03.09.2026 (SEO/GEO, REQ-2026-09-02-EIN-TEIL-DER-LEAD-BLOCKIERT-ALARME-KOMMT-VON-
    // UNSERER-EIGENEN-IP, ursprünglich für PC gemeldet, hier aus Konsistenz mitgezogen):
    // Kennzeichnung statt Unterdrückung — s. Begründung in peak-care.com/netlify/functions/lead.cjs.
    const KNOWN_OWN_IPS = ['149.62.204.85'];
    const srcIp = (client && client.ip) || '';
    const srcLabel = KNOWN_OWN_IPS.some(ip => srcIp.includes(ip))
      ? '<strong style="color:#666">eigene Infrastruktur (bekannte IP)</strong>'
      : '<strong style="color:#0a0">extern</strong>';
    const verdictShown = isSe4Proof
      ? '<strong style="color:#666">EIGENTEST</strong> — SE4-Wirksamkeitsnachweis der SEO-Lane, kein echter Interessent.'
      : verdict;
    const diag = `<p style="font-size:13px;margin:10px 0 0;padding:8px 10px;background:#f6f6f6;border-left:3px solid #999">
          Einschaetzung: ${verdictShown}<br>
          Nutzfelder gesamt: <strong>${payload.length}</strong> · davon ausgefuellt: <strong>${filled}</strong>
          · Quelle: ${srcLabel}
          · IP: ${esc(srcIp || 'unbekannt')}
          · User-Agent: ${esc((client && client.ua) || 'unbekannt')}
        </p>`;
    await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY || '', 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        sender: SENDER,
        to: isSe4Proof ? HUB_ONLY : TO,
        bcc: isSe4Proof ? undefined : BCC,
        subject: isSe4Proof
          ? `[TEST] SE4-Wirksamkeitsnachweis PCAI — erwartete Turnstile-Blockade (${formName})`
          : `⚠️ PCAI-Anfrage blockiert (${reason}) — evtl. echter Lead, bitte prüfen (${formName})`,
        htmlContent: `<div style="font-family:Arial,sans-serif;color:#1a1a1a">
          <h2 style="margin:0 0 12px">${isSe4Proof ? '🧪 Eigentest (SE4) — ' : '⚠️ Peak-Care-AI-Anfrage blockiert — '}${esc(reason)}</h2>
          <p style="font-size:14px;margin:0 0 12px">${isSe4Proof
            ? 'Eigener Testverkehr der SEO-Lane, keine Aktion nötig. Die Mail belegt, dass der Alarmweg dieser Marke funktioniert.'
            : 'Diese Übermittlung wurde <strong>nicht</strong> als Lead zugestellt. Der Absender hat im Formular „gesendet" gesehen. Bitte prüfen, ob es ein echter Interessent war.'}</p>
          <table style="border-collapse:collapse;font-size:14px">${rows}</table>
          ${diag}
          <p style="color:#888;font-size:12px;margin-top:14px">Quelle: peakcareai.com · Formular „${esc(formName)}" · Grund: ${esc(reason)}</p>
        </div>`,
      }),
    });
  } catch (e) {
    console.error('notifyBlocked failed', (e && e.message) || String(e));
  }
} // in Brevo verifizierter Absender
const TO = [{ email: 'kontakt.ki.hotel@gmail.com', name: 'Peak Care AI' }];
const BCC = [{ email: 'andy7203@googlemail.com' }];

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Server-seitiger Spam-Filter (Honeypot allein reicht nicht — Bots fuellen die echten Felder).
// Verwirft leere Probe-Submissions + Score aus Casino-/Jackpot-Keywords, Links, fehlender Mail.
function isSpam(data) {
  const name = String(data.name || data.Name || data.fullname || '').trim();
  const email = String(data.email || data.Email || '').trim();
  const msg = String(data.message || data.Message || data.nachricht || '').trim();
  const hay = (name + ' ' + msg + ' ' + (data.service || '')).toLowerCase();
  // Komplett leere / Endpunkt-Probe (kein Name, keine Mail, keine Nachricht) -> Bot.
  if (!name && !email && !msg) return true;
  let score = 0;
  // Geldbetrag-Muster entfernt (11.07., wie BC/PC 05a3e4c): ein genannter Betrag ("$500,000")
  // ist bei einem Hotel-/Investoren-Kontaktformular ein Kaufintent-Signal, kein Spam-Signal —
  // wurde zuvor still gedroppt. Echter Geld-Spam bleibt über Keywords/URLs/Invalid-Mail gefangen.
  if (/jackpot|casino|lottery|\blotto\b|viagra|cialis|bitcoin|crypto|forex|\bwinner\b|you won|you have won|congratulations|earn \$|make money|gift ?card|inheritance|loan offer|backlink|seo service|escort|\bnude\b|\bsex\b/i.test(hay)) score += 4;
  const urlCount = (hay.match(/https?:\/\/|www\.|\b\w+\.(ru|cn|tk|top|xyz|click|loan|win)\b/gi) || []).length;
  if (urlCount >= 2) score += 4; else if (urlCount === 1) score += 2;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) score += 2;
  return score >= 4;
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  let data = {};
  try {
    const ct = (event.headers['content-type'] || event.headers['Content-Type'] || '').toLowerCase();
    let raw = event.body || '';
    if (event.isBase64Encoded) raw = Buffer.from(raw, 'base64').toString('utf8');
    if (ct.includes('application/json')) data = JSON.parse(raw);
    else for (const [k, v] of new URLSearchParams(raw)) data[k] = v;
  } catch (e) {
    data = {};
  }

  const formName = data['form-name'] || 'contact';

  // Honeypot: gefülltes Bot-Feld → still akzeptieren (kein Mailversand), damit Bots keinen Fehler sehen.
  // Bewusst OHNE Benachrichtigung: das Feld ist im Formular unsichtbar, ein Mensch kann es
  // nicht ausfuellen — hier gibt es keinen Zweifelsfall, den jemand pruefen muesste.
  if (data['bot-field']) return { statusCode: 200, body: JSON.stringify({ ok: true }) };

  // Turnstile: nur aktiv wenn CLOUDFLARE_TURNSTILE_SECRET gesetzt.
  let turnstileUnverified = false;
  if (process.env.CLOUDFLARE_TURNSTILE_SECRET) {
    const token = data['cf-turnstile-response'];
    const ip = event.headers['cf-connecting-ip'] || event.headers['x-forwarded-for'] || '';
    const verdict = await verifyTurnstile(token, ip);
    if (verdict === 'fail') {
      // PATCH 03.09.2026: dieser Zweig verlor bisher still. Ein FEHLENDES/abgelaufenes Token
      // (Turnstile-Tokens leben ~300s) trifft auch echte Menschen, die laenger schreiben.
      await notifyBlocked(token ? 'Turnstile-Verifikation fehlgeschlagen' : 'Turnstile-Token fehlte oder war abgelaufen', data, formName, { ip, ua: event.headers['user-agent'] || event.headers['User-Agent'] || '' });
      // PATCH 14.10.2026 (SEO/GEO): 403 statt 200, damit das Formular die Ablehnung zeigt; Warnmail unveraendert.
      return { statusCode: 403, body: JSON.stringify({ ok: false, reason: 'verification' }) };
    }
    // GO 08.09.2026 (Andreas, A453-PCAI): der PATCH 08.09-Fassung dieses Zweigs ("error"
    // liefert sichtbar markiert aus) ging davon aus, dass ein Cloudflare-Fehler selten ist.
    // Live-Messung desselben Tages zeigt: auf dieser Strecke ist er der Normalfall, nicht die
    // Ausnahme -- jede Uebermittlung MIT irgendeinem (auch erfundenem) Token landete im Lead-
    // Postfach statt geblockt zu werden. notifyBlocked() verliert dabei niemanden (dieselben
    // Rohdaten gehen als Warnmail raus, manuell einschaetzbar) -- nur der Zustellpfad wechselt
    // vom Lead- ins Warn-Postfach, wie bei 'fail'.
    if (verdict === 'error') {
      await notifyBlocked('Turnstile technisch nicht prüfbar — Verifikation ausgefallen', data, formName, { ip, ua: event.headers['user-agent'] || event.headers['User-Agent'] || '' });
      return { statusCode: 503, body: JSON.stringify({ ok: false, reason: 'verification-unavailable' }) };
    }
  }

  // Spam still verwerfen (200 zurück, damit der Bot „Erfolg" sieht und keine echte Mail rausgeht).
  if (isSpam(data)) return { statusCode: 200, body: JSON.stringify({ ok: true }) };

  const name = data.name || data.Name || '';
  const email = data.email || data.Email || '';

  const rows = Object.entries(data)
    // 03.12.2026 (Andreas: "bauen und testen"): Turnstile-Token und Test-Steuerfeld nicht in die Lead-Mail.
    .filter(([k]) => !['form-name', 'bot-field', 'cf-turnstile-response', '_funnel_test'].includes(k))
    .map(([k, v]) => `<tr><td style="padding:4px 12px;font-weight:600;vertical-align:top;border-bottom:1px solid #eee">${esc(k)}</td><td style="padding:4px 12px;border-bottom:1px solid #eee">${esc(v)}</td></tr>`)
    .join('');

  // REQ-2026-08-17-JEDE-FUNNEL-TESTMAIL-TRAEGT-DENSELBEN-BETREFF-WIE-EIN-ECHTER-HOTEL-LEAD (PCAI, 17.08.):
  // funnel-check test submissions were indistinguishable from real leads by subject line alone,
  // because both go through this exact same code path (that sameness IS the delivery proof).
  // Fix: an explicit opt-in flag only SEO/GEO's own test payloads set — never present in a real
  // form submission — swaps the subject prefix without touching delivery, replyTo, or the Brevo
  // call itself. The proof stays "did it arrive", not "does it say the right words".
  const isFunnelTest = String(data['_funnel_test'] || '').toLowerCase() === 'true';

  const unverifiedBanner = turnstileUnverified
    ? `<p style="font-size:13px;margin:0 0 12px;padding:8px 10px;background:#fff8e1;border-left:3px solid #e0a800">
        ⚠️ Turnstile konnte diese Übermittlung technisch nicht prüfen (Cloudflare-Aufruf fehlgeschlagen) —
        zugestellt, damit kein echter Interessent verloren geht, aber ohne Bot-Verifikation. Bitte inhaltlich einschätzen.
      </p>`
    : '';
  const html = `<div style="font-family:Arial,sans-serif;color:#1a1a1a">
    <h2 style="margin:0 0 12px">${isFunnelTest ? '🧪 Funnel-Testmail' : '🏨 Neue PCAI-Anfrage'} — ${esc(formName)}</h2>
    ${unverifiedBanner}
    <table style="border-collapse:collapse;font-size:14px">${rows}</table>
    <p style="color:#888;font-size:12px;margin-top:14px">Quelle: peakcareai.com · Formular „${esc(formName)}"</p>
  </div>`;

  const payload = {
    sender: SENDER,
    to: TO,
    bcc: BCC,
    subject: `${isFunnelTest ? '🧪 PCAI-TEST' : turnstileUnverified ? '⚠️🏨 PCAI-Lead (unverifiziert)' : '🏨 PCAI-Lead'}: ${formName}${name ? ' — ' + name : ''}`,
    htmlContent: html,
  };
  if (email && /\S+@\S+\.\S+/.test(email)) payload.replyTo = { email, name: name || email };

  try {
    const res = await fetch(BREVO_URL, {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY || '', 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error('Brevo send failed', res.status, await res.text());
      return { statusCode: 502, body: JSON.stringify({ ok: false }) };
    }
  } catch (e) {
    console.error('lead handler exception', e && e.message);
    return { statusCode: 502, body: JSON.stringify({ ok: false }) };
  }

  return { statusCode: 200, body: JSON.stringify({ ok: true }) };
};
