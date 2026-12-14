// Statistik: Die Kachel mit dem Überstundenstand steht IMMER da (Alex, 14.12.2026).
//
// Befund: Bei einem Mitarbeiter, der ohne mitgebrachte Überstunden angefangen hatte, fehlte in der Statistik die
// Kachel „Gesamt" — bei allen anderen stand sie. Die Oberfläche zeigte sie nur, wenn ein Startwert hinterlegt oder
// schon etwas ausgezahlt war. Gerechnet hat der Server den Stand trotzdem; er war bloß nirgends zu sehen, und
// „Zeitraum +/-" ist in Tag/Woche/Monat etwas anderes.
//
// Regel: Kachel immer. Mit Startwert heißt sie „Gesamt (inkl. Start)", ohne „Überstunden gesamt" — die Rechnung ist
// dieselbe, nur mit + 0.
//
// Der Aufbau ist vom Wochentag unabhängig: Die Mitarbeiterin fängt heute an und bucht heute 10 Stunden. Heute sind
// Zeitraum und Gesamt gleich (10 minus heutiges Soll, also +2:00 oder am freien Tag +10:00). Am Tag danach ist der
// Zeitraum nur dieser eine Tag, der Stand aber der von heute plus diesen Tag — daran sieht man, dass die Kachel den
// aufgelaufenen Stand zeigt und nicht noch einmal den Zeitraum.
//
//   node tests/statistik-gesamt-kachel-ui.js
const { spawn } = require('child_process');
const http = require('http'); const fs = require('fs'); const path = require('path');
const puppeteer = require('puppeteer');

const PORT = 3418, DB = '/tmp/statistik-gesamt-kachel-ui.db', LOG = '/tmp/statistik-gesamt-kachel-ui.log';
const BASIS = 'http://localhost:' + PORT;
const CHROME = require('./hilfen/chrome');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const fails = [];
const ok = (n, c, e) => c ? (pass++, console.log('  ✓ ' + n)) : (fail++, fails.push(n), console.log('  ✗ ' + n + (e ? '  → ' + e : '')));

function req(m, p, t, b) {
  return new Promise((res, rej) => { const d = b ? JSON.stringify(b) : null;
    const r = http.request({ agent: false, host: 'localhost', port: PORT, path: p, method: m,
      headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: 'Bearer ' + t } : {}), ...(d ? { 'Content-Length': Buffer.byteLength(d) } : {}) } },
      x => { let s = ''; x.on('data', c => s += c); x.on('end', () => { let j = null; try { j = JSON.parse(s); } catch (_) {} res({ status: x.statusCode, body: j }); }); });
    r.setTimeout(15000, () => { r.destroy(); res({ status: 'keine Antwort', body: null }); });
    r.on('error', rej); if (d) r.write(d); r.end(); });
}
const HEUTE = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Berlin' });
// „+2:00" / „-8:00" / „0:00" → Stunden als Zahl
const stunden = (t) => { const m = /^([+-]?)(\d+):(\d\d)$/.exec(t || ''); return m ? (m[1] === '-' ? -1 : 1) * (Number(m[2]) + Number(m[3]) / 60) : NaN; };

(async () => {
  try { fs.unlinkSync(DB); } catch (_) {}
  const lg = fs.openSync(LOG, 'w');
  const srv = spawn('node', ['server.js'], { cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(PORT), DB_PATH: DB, JWT_SECRET: 'test-secret-mindestens-32-zeichen-lang' }, stdio: ['ignore', lg, lg] });
  let browser; const jsFehler = [];
  try {
    for (let i = 0; i < 200; i++) { try { if ((await req('GET', '/health')).status === 200) break; } catch (_) {} await sleep(150); }
    let log = ''; for (let i = 0; i < 100; i++) { log = fs.readFileSync(LOG, 'utf8'); if (/admin\s+->\s+\S+/.test(log)) break; await sleep(150); }
    const admin = (await req('POST', '/api/auth/login', null, { username: 'admin', password: (log.match(/admin\s+->\s+(\S+)/) || [])[1] })).body.token;
    const id = {};
    // Anna fängt bei null an, Moritz bringt 12,5 Überstunden mit. Jeden Werktag 8 Stunden Soll.
    for (const [u, n, r, start] of [['carla', 'Carla Chef', 'chef', 0], ['anna', 'Anna Berger', 'mitarbeiter', 0], ['moritz', 'Moritz Muster', 'mitarbeiter', 12.5]]) {
      id[u] = (await req('POST', '/api/users', admin, { username: u, password: 'Test1234!', name: n, role: r, start_overtime: start,
        hours_mon: 8, hours_tue: 8, hours_wed: 8, hours_thu: 8, hours_fri: 8 })).body.user.id;
    }
    const e = await req('POST', '/api/entries', admin, { date: HEUTE, time_from: '07:00', time_to: '17:00', break_minutes: 0, user_id: id.anna });
    ok('Aufbau: Anna (Start 0) bucht heute 10 Stunden', e.status === 200 || e.status === 201, e.status + ' ' + JSON.stringify(e.body));

    browser = await puppeteer.launch({ executablePath: CHROME, headless: 'shell', args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const kacheln = (p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('.stats-summary .summary-card')]
      .map(k => [k.querySelector('.label').textContent.trim(), k.querySelector('.value').textContent.trim()])));
    const warte = async (p) => { await p.waitForSelector('.stats-summary'); await sleep(700); };
    const seite = async (u) => {
      const ctx = await browser.createBrowserContext();
      const p = await ctx.newPage();
      p.on('pageerror', e => jsFehler.push(e.message));
      await p.setViewport({ width: 1280, height: 900 });
      p.setDefaultTimeout(15000);
      await p.goto(BASIS + '/#/login', { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('#login-user');
      await p.type('#login-user', u); await p.type('#login-pass', 'Test1234!');
      await p.click('#login-form button[type="submit"]');
      await p.waitForFunction(() => document.querySelector('.main')); await sleep(600);
      await p.evaluate(() => { location.hash = '/statistics'; });
      await warte(p);
      return p;
    };
    const zeitraum = async (p, welcher) => { await p.evaluate((w) => document.querySelector(`[data-period="${w}"]`).click(), welcher); await warte(p); };
    const nurDiesen = async (p, uid) => { await p.evaluate((n) => document.querySelector(`.stats-chips .emp-chip[data-uid="${n}"]`).click(), uid); await warte(p); };

    console.log('Mitarbeiterin ohne Startwert');
    const A = await seite('anna');
    const monat = await kacheln(A);
    ok('Monat: Kachel „Überstunden gesamt" steht da', 'Überstunden gesamt' in monat, JSON.stringify(monat));
    ok('… und heißt NICHT „inkl. Start"', !Object.keys(monat).some(k => /inkl\. Start/.test(k)), JSON.stringify(Object.keys(monat)));
    ok('… genau einmal, zwischen „Zeitraum +/-" und „Arbeitstage"',
      Object.keys(monat).join(' | ') === 'Ist-Stunden | Soll-Stunden | Zeitraum +/- | Überstunden gesamt | Arbeitstage', Object.keys(monat).join(' | '));

    await zeitraum(A, 'day');
    const heute = await kacheln(A);
    const zH = stunden(heute['Zeitraum +/-']), gH = stunden(heute['Überstunden gesamt']);
    ok('Tag heute: 10:00 Ist, Stand = Zeitraum (+2:00 am Werktag, +10:00 am freien Tag)',
      heute['Ist-Stunden'] === '10:00' && (gH === 2 || gH === 10) && gH === zH && /^\+/.test(heute['Überstunden gesamt']), JSON.stringify(heute));

    await A.click('#stats-next'); await warte(A);
    const morgen = await kacheln(A);
    const zM = stunden(morgen['Zeitraum +/-']), gM = stunden(morgen['Überstunden gesamt']);
    ok('Tag danach: Stand = Stand von heute + dieser Tag', morgen['Ist-Stunden'] === '0:00' && gM === gH + zM, `heute ${JSON.stringify(heute)} · danach ${JSON.stringify(morgen)}`);
    ok('… also der aufgelaufene Stand, nicht noch einmal der Zeitraum', gM !== zM, `Zeitraum ${morgen['Zeitraum +/-']} · Stand ${morgen['Überstunden gesamt']}`);

    await zeitraum(A, 'total');
    const gesamt = await kacheln(A);
    ok('Gesamt: Kachel bleibt', 'Überstunden gesamt' in gesamt, JSON.stringify(gesamt));

    console.log('Chef');
    const C = await seite('carla');
    await zeitraum(C, 'day');
    await nurDiesen(C, id.anna);
    const cAnna = await kacheln(C);
    ok('nur Anna gewählt: „Überstunden gesamt" mit ihrem Stand',
      !!cAnna['Überstunden gesamt'] && cAnna['Überstunden gesamt'] === heute['Überstunden gesamt'], JSON.stringify(cAnna));
    await nurDiesen(C, id.anna); await nurDiesen(C, id.carla);    // Anna wieder ab-, die Chefin anwählen (zählt bei „alle" mit)
    const gCa = stunden((await kacheln(C))['Überstunden gesamt']);
    await nurDiesen(C, id.carla); await nurDiesen(C, id.moritz);
    const cMoritz = await kacheln(C);
    const gMo = stunden(cMoritz['Gesamt (inkl. Start)']), zMo = stunden(cMoritz['Zeitraum +/-']);
    ok('nur Moritz (Start 12,5): heißt „Gesamt (inkl. Start)" und ist Start + Zeitraum',
      !('Überstunden gesamt' in cMoritz) && gMo === 12.5 + zMo, JSON.stringify(cMoritz));
    await nurDiesen(C, id.moritz);                                  // niemand gewählt = alle
    const cAlle = await kacheln(C);
    ok('alle zusammen: eine Kachel mit der Summe aller drei Stände',
      stunden(cAlle['Gesamt (inkl. Start)']) === gH + gMo + gCa && !('Überstunden gesamt' in cAlle), `${JSON.stringify(cAlle)} · einzeln ${gH} + ${gMo} + ${gCa}`);

    ok('keine Skriptfehler', jsFehler.length === 0, jsFehler.slice(0, 3).join(' | '));
  } catch (e) {
    ok('Ablauf ohne Ausnahme', false, (e && e.stack) + (jsFehler.length ? '\n    Skriptfehler: ' + jsFehler.slice(0, 3).join(' | ') : ''));
  } finally {
    if (browser) await browser.close();
    srv.kill('SIGTERM'); await new Promise(r => { srv.once('exit', r); setTimeout(r, 3000); });
  }
  console.log(`\nStatistik, Kachel Überstundenstand: ${pass} bestanden, ${fail} fehlgeschlagen`);
  if (fail) { console.log('Fehlgeschlagen:\n  - ' + fails.join('\n  - ')); process.exit(1); }
  process.exit(0);
})();
