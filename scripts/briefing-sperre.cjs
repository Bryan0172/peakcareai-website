// scripts/briefing-sperre.cjs — Widerrufs-/Loeschpfad PCAI Branchenbriefing (A919 V4, dot-Restfehler 13.11. Punkt 2).
// Lokal ausfuehren, NICHT Teil der Website. BREVO_API_KEY nur aus der Umgebung (Registry/Env), nie im Code.
//   node scripts/briefing-sperre.cjs sperren <email>     Widerruf: aus Liste 12 austragen, PCAI-Angaben und HOTEL leeren,
//                                                         PCAI_GESPERRT = jetzt. Der Restkontakt (nur Adresse + Sperrzeit)
//                                                         bleibt als Sperrmerkmal: ein alter, noch gueltiger Link traegt
//                                                         nicht mehr ein (briefing.js -> 409 withdrawn).
//   node scripts/briefing-sperre.cjs endgueltig <email>  Loeschung auch des Restkontakts. Nur erlaubt, wenn PCAI_GESPERRT
//                                                         aelter als 7 Tage + 1 Stunde ist: dann ist jeder vor der Sperre
//                                                         ausgestellte Link abgelaufen, die Loeschung oeffnet keine Luecke.
//                                                         Ist der Kontakt noch fuer eine ANDERE Liste (z. B. BC Briefing) in
//                                                         Gebrauch, wird er NICHT geloescht, nur die PCAI-Angaben bleiben leer.
// Der globale Brevo-Sperrstatus (emailBlacklisted) wird bewusst NICHT gesetzt: er wuerde auch das BC Briefing sperren.
const LIST_ID = 12;
const LINK_MAX_MS = 7 * 24 * 3600 * 1000 + 3600 * 1000;
const PCAI_ATTR = ['PCAI_SPRACHE', 'PCAI_QUELLE', 'PCAI_DOI_ANGEFORDERT', 'PCAI_DOI_BESTAETIGT', 'PCAI_EINWILLIGUNG', 'HOTEL'];

async function brevo(path, method, body) {
  const k = process.env.BREVO_API_KEY;
  if (!k || k.length < 16) throw new Error('BREVO_API_KEY fehlt (fail-closed)');
  const res = await fetch('https://api.brevo.com/v3' + path, {
    method,
    headers: { 'api-key': k, 'content-type': 'application/json', accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res;
}

async function sperren(email, now = Date.now()) {
  const attributes = { PCAI_GESPERRT: new Date(now).toISOString() };
  for (const a of PCAI_ATTR) attributes[a] = '';
  const path = '/contacts/' + encodeURIComponent(email);
  let res = await brevo(path, 'PUT', { attributes, unlinkListIds: [LIST_ID] });
  if (res.status === 404) {
    // Unbestaetigte Anforderung oder schon geloescht: Sperrmerkmal trotzdem anlegen, ohne Liste.
    res = await brevo('/contacts', 'POST', { email, attributes: { PCAI_GESPERRT: attributes.PCAI_GESPERRT } });
  }
  if (!(res.ok || res.status === 204)) throw new Error('Brevo-Status ' + res.status);
  return 'gesperrt';
}

async function endgueltig(email, now = Date.now()) {
  const path = '/contacts/' + encodeURIComponent(email);
  const g = await brevo(path, 'GET');
  if (g.status === 404) return 'nicht vorhanden';
  if (g.status !== 200) throw new Error('Brevo-Status ' + g.status);
  const c = JSON.parse(await g.text());
  const t = Date.parse((c.attributes || {}).PCAI_GESPERRT || '');
  if (!Number.isFinite(t)) throw new Error('erst sperren (kein PCAI_GESPERRT)');
  if (now - t < LINK_MAX_MS) throw new Error('zu frueh: Sperre juenger als 7 Tage, alte Links koennten noch gelten');
  const andere = (c.listIds || []).filter((id) => id !== LIST_ID);
  if (andere.length) return 'nicht geloescht: Kontakt in anderer Liste ' + andere.join(',') + ' (PCAI-Angaben sind leer)';
  const d = await brevo(path, 'DELETE');
  if (!(d.ok || d.status === 204)) throw new Error('Brevo-Status ' + d.status);
  return 'geloescht';
}

module.exports = { sperren, endgueltig, LINK_MAX_MS };

if (require.main === module) {
  const [cmd, email] = process.argv.slice(2);
  const fn = { sperren, endgueltig }[cmd];
  if (!fn || !email) { console.error('Aufruf: node scripts/briefing-sperre.cjs sperren|endgueltig <email>'); process.exit(2); }
  fn(String(email).trim().toLowerCase()).then((r) => console.log(r)).catch((e) => { console.error(e.message); process.exit(1); });
}
