// Headless-Browser-Test (Puppeteer) für die Abwesenheits-Logik — echte UI-Klicks.
//
// Voraussetzung: laufender Server gegen eine DB mit Passwort 'test' für 'admin' (z. B. via
// `npm run clone-db` oder anonymisierter Seed). Der Test legt sich seinen eigenen Mitarbeiter an
// (8h Mo-Fr) und nutzt eine datum-relative Zukunfts-Woche → unabhängig von Seed-/Prod-Daten und Datum.
// BASE per ENV setzbar (Default http://localhost:3000).
//
// Szenario (vom Nutzer vorgegeben + erweitert):
//   FZA an einem Tag (Soll bleibt 8) -> Urlaub am selben Tag = Fehlermeldung (Doppelbuchung)
//   FZA löschen, Urlaub buchen -> 1 Urlaubstag, Soll 0
//   Krank am selben Tag -> Soll 0, 0 Urlaub (verdrängt); Krank+Krank = Fehler;
//   Berufsschule+Innung am selben Tag = Fehler.
const puppeteer = require('puppeteer');

const BASE = process.env.BASE || 'http://localhost:3000';
const CHROME = require('./hilfen/chrome');

// Datum-relativ + robust: Der Test legt sich seinen eigenen Nutzer an (Anstellung ab HEUTE), darum
// muss die Test-Woche in der ZUKUNFT liegen (sonst Soll=0 vor Anstellungsbeginn). Wir nehmen den Montag
// einer Woche ~2 Wochen voraus → alle Tage > heute, voll innerhalb Anstellung + Soll-Gültigkeit.
function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
const _base = new Date(); _base.setDate(_base.getDate() + 14);
_base.setDate(_base.getDate() - ((_base.getDay() + 6) % 7)); // auf Montag dieser Woche zurück
const _dayAt = (off) => { const d = new Date(_base); d.setDate(d.getDate() + off); return ymd(d); };
let MON, TUE, FRI, WEEK_FROM, WEEK_TO, YEAR;
const _woche = () => { MON = _dayAt(0); TUE = _dayAt(1); FRI = _dayAt(4); WEEK_FROM = MON; WEEK_TO = FRI; YEAR = MON.slice(0, 4); };
_woche();
// Zeitfalle (14.12.2026): „zwei Wochen voraus" war die Woche mit Neujahr — Soll 32 statt 40, fünf Prüfungen rot,
// ohne Fehler in der App. Darum eine Woche OHNE Feiertag suchen, die auch nicht über den Jahreswechsel reicht
// (die Urlaubstage werden je Kalenderjahr gezählt). Die Feiertage kommen aus der Datenbank, gegen die der Test läuft.
async function wocheOhneFeiertag(page) {
  for (let i = 0; i < 8; i++) {
    const d = await apiGet(page, `/api/absences?type=feiertag&from=${MON}&to=${FRI}`);
    const frei = (d.absences || []).filter(a => a.status === 'active');
    if (frei.length === 0 && FRI.slice(0, 4) === YEAR) return true;
    _base.setDate(_base.getDate() + 7); _woche();
  }
  return false;
}

let pass = 0, fail = 0; const fails = [];
function check(name, cond, detail) {
  if (cond) { pass++; console.log('  ✅ ' + name); }
  else { fail++; fails.push(name); console.log('  ❌ ' + name + (detail ? '  → ' + detail : '')); }
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function apiGet(page, p) {
  return page.evaluate(async (pp) => {
    const tok = localStorage.getItem('token');
    const r = await fetch(pp, { headers: { Authorization: 'Bearer ' + tok } });
    return r.json();
  }, p);
}
async function weekSoll(page, uid) {
  const d = await apiGet(page, `/api/statistics?period=week&date=${MON}&user_ids=${uid}`);
  const u = d.users ? d.users[0] : (d.userStats ? d.userStats[0] : d);
  return u ? u.soll : null;
}
async function urlaubJahr(page) {
  const d = await apiGet(page, `/api/absences/summary?from=${YEAR}-01-01&to=${YEAR}-12-31`);
  return d.urlaubTageJahr || 0;
}
async function weekUrlaub(page) {
  const d = await apiGet(page, `/api/absences/summary?from=${WEEK_FROM}&to=${WEEK_TO}`);
  return (d.summary && d.summary.urlaub) || 0;
}
async function readToast(page) {
  return page.evaluate(() => { const t = document.querySelector('.toast'); return t ? t.textContent : ''; });
}
// Login per API (im Browser-Kontext) -> Token (z.B. für Admin-Genehmigung)
async function apiLogin(page, user, pw) {
  return page.evaluate(async (u, p) => {
    const r = await fetch('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: u, password: p }) });
    return (await r.json()).token;
  }, user, pw);
}
async function approveAbsence(page, id, token) {
  return page.evaluate(async (i, t) => {
    const r = await fetch('/api/absences/' + i + '/approve', {
      method: 'POST', headers: { Authorization: 'Bearer ' + t } });
    return r.status;
  }, id, token);
}
// ID der ersten eigenen Abwesenheit eines Typs (optional Status) finden
async function findAbsenceId(page, type, status) {
  const d = await apiGet(page, '/api/absences');
  const a = (d.absences || []).find(x => x.type === type && (!status || x.status === status));
  return a ? a.id : null;
}
// Legt eine Abwesenheit über das Formular an; gibt den Toast-Text zurück.
async function createAbsence(page, type, from, to) {
  await page.evaluate(() => {
    document.querySelectorAll('.dialog-modal').forEach(e => e.remove());
    document.getElementById('absence-form-overlay')?.remove();
    const t = document.querySelector('.toast'); if (t) t.remove();
  });
  await page.click('#absence-new-btn');
  await page.waitForSelector('#abs-type', { timeout: 6000 });
  await page.evaluate((t, f, tt) => {
    const sel = document.getElementById('abs-type');
    sel.value = t; sel.dispatchEvent(new Event('change'));
    document.getElementById('abs-from').value = f;
    document.getElementById('abs-to').value = tt;
  }, type, from, to);
  await page.click('#abs-save');
  // Das Cross-Tier-Modal erscheint erst nach dem Overlap-Netzwerk-Check → bis zu ~3s warten,
  // entweder bis das Modal da ist, das Formular zu ist (Erfolg) oder ein Toast erschien.
  for (let i = 0; i < 20; i++) {
    if (await hasModal(page)) { await page.click('.dialog-modal [data-act="ok"]'); await sleep(600); break; }
    if (!(await page.$('#absence-form-overlay'))) break; // Erfolg ohne Modal → Formular geschlossen
    if (await readToast(page)) break;                    // Toast (z. B. Same-Tier-Block) erschienen
    await sleep(150);
  }
  await sleep(300);
  const msg = await readToast(page);
  if (await page.$('#absence-form-overlay')) {
    await page.evaluate(() => document.getElementById('absence-form-overlay')?.remove());
  }
  await sleep(250);
  return msg;
}
async function deleteAbsenceByLabel(page, label) {
  await page.evaluate((lbl) => {
    const card = [...document.querySelectorAll('.absence-card')].find(c => c.innerText.includes(lbl));
    if (card) card.querySelector('.absence-delete')?.click();
  }, label);
  await modalAccept(page);       // 1) Bestätigung "Abwesenheit löschen?"
  await modalAccept(page, '');   // 2) Begründungs-Modal (eigene Abwesenheit -> leer ok)
  await sleep(900);              // DELETE + rerender
}
async function cardCount(page, label) {
  return page.evaluate((lbl) =>
    [...document.querySelectorAll('.absence-card')].filter(c => c.innerText.includes(lbl)).length, label);
}
// Gestyltes Dialog-Modal bestätigen (statt nativem confirm/prompt). text = Eingabe für promptModal.
async function modalAccept(page, text) {
  await page.waitForSelector('.dialog-modal [data-act="ok"]', { timeout: 4000 });
  if (text !== undefined) {
    await page.evaluate((t) => { const i = document.querySelector('.dialog-modal #pm-input'); if (i) i.value = t; }, text);
  }
  await page.click('.dialog-modal [data-act="ok"]');
  await sleep(350);
}
const hasModal = (page) => page.$('.dialog-modal').then(el => !!el);
async function modalCancel(page) {
  await page.waitForSelector('.dialog-modal [data-act="cancel"]', { timeout: 4000 });
  await page.click('.dialog-modal [data-act="cancel"]');
  await sleep(350);
}
// Löschen-Button einer Karte klicken + Bestätigungs-Modal akzeptieren (Begründungs-Modal bleibt offen)
async function startAbsenceDelete(page, label) {
  await page.evaluate((lbl) => {
    const card = [...document.querySelectorAll('.absence-card')].find(c => c.innerText.includes(lbl));
    if (card) card.querySelector('.absence-delete')?.click();
  }, label);
  await modalAccept(page); // "Abwesenheit wirklich löschen?" → OK
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 950 });
  const promptQueue = [];
  page.on('dialog', async (d) => {
    if (d.type() === 'prompt') await d.accept(promptQueue.shift() ?? '');
    else await d.accept(); // confirm "Trotzdem speichern?" -> ja (Backend entscheidet dann hart)
  });

  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await page.waitForSelector('#login-user', { timeout: 8000 });

  // Eigenen, isolierten Testnutzer als Admin anlegen (8h Mo-Fr = 40/Woche). So ist der Test unabhängig
  // von Seed-/Prod-Daten (kein fester 'max' nötig) und läuft gegen jeden Klon (admin-Passwort 'test').
  const TESTUSER = '_abstest_' + Date.now();
  const setup = await page.evaluate(async (u) => {
    const lr = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: 'admin', password: 'test' }) });
    const lj = await lr.json();
    if (!lj.token) return { err: 'Admin-Login fehlgeschlagen (Passwort "test"? DB anonymisiert?)', body: lj };
    const cr = await fetch('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + lj.token },
      body: JSON.stringify({ username: u, password: 'Test1234!', name: 'Abwesenheits-Test', role: 'mitarbeiter', hours_mon: 8, hours_tue: 8, hours_wed: 8, hours_thu: 8, hours_fri: 8, target_hours_per_week: 40 }) });
    return { status: cr.status, body: await cr.json() };
  }, TESTUSER);
  check('Testnutzer angelegt (Admin)', setup.status === 201, JSON.stringify(setup));
  if (setup.status !== 201) { console.log('\nAbbruch: Setup fehlgeschlagen.'); await browser.close(); process.exit(1); }

  await page.type('#login-user', TESTUSER);
  await page.type('#login-pass', 'Test1234!');   // Passwortregel: min. 8 Zeichen (admin im Klon bleibt 'test')
  await page.click('#login-form button[type="submit"]');
  await page.waitForSelector('a[href="#/absences"]', { timeout: 8000 });
  await page.evaluate(() => { window.location.hash = '#/absences'; });
  await page.waitForSelector('#absence-new-btn', { timeout: 8000 });
  const uid = await page.evaluate(() => S.user.id);

  check('Testwoche ohne Feiertag gefunden', await wocheOhneFeiertag(page), 'ab ' + MON);
  console.log('  Testwoche: ' + MON + ' bis ' + FRI);

  console.log('\n--- Ausgangslage ---');
  check('Soll Woche = 40h (5×8)', (await weekSoll(page, uid)) === 40, 'ist ' + await weekSoll(page, uid));
  check('Urlaubstage/Jahr = 0', (await urlaubJahr(page)) === 0);

  console.log('\n--- FZA am Montag ---');
  let m = await createAbsence(page, 'freizeitausgleich', MON, MON);
  check('FZA eingetragen (Toast)', /eingetragen/i.test(m), m);
  check('Soll Woche bleibt 40h (FZA setzt Soll NICHT auf 0)', (await weekSoll(page, uid)) === 40, 'ist ' + await weekSoll(page, uid));

  console.log('\n--- Urlaub am selben Montag → Doppelbuchung ---');
  m = await createAbsence(page, 'urlaub', MON, MON);
  check('Fehlermeldung „Überschneidung" erscheint', /Überschneidung|nur eine Abwesenheit/i.test(m), m);
  check('kein Urlaub gebucht (Urlaubstage/Jahr = 0)', (await urlaubJahr(page)) === 0);

  console.log('\n--- FZA löschen, dann Urlaub buchen + genehmigen ---');
  await deleteAbsenceByLabel(page, 'Freizeitausgleich');
  check('keine FZA-Karte mehr', (await cardCount(page, 'Freizeitausgleich')) === 0);
  m = await createAbsence(page, 'urlaub', MON, MON);
  check('Urlaub eingetragen (Toast)', /eingetragen/i.test(m), m);
  // Selbst gebuchter Urlaub ist pending -> zählt erst nach Genehmigung
  check('pending-Urlaub zählt noch nicht (Soll 40)', (await weekSoll(page, uid)) === 40, 'ist ' + await weekSoll(page, uid));
  const adminToken = await apiLogin(page, 'admin', 'test');
  const urlaubId = await findAbsenceId(page, 'urlaub', 'pending');
  check('Admin genehmigt Urlaub (HTTP 200)', (await approveAbsence(page, urlaubId, adminToken)) === 200);
  check('1 Urlaubstag/Jahr (nach Genehmigung)', (await urlaubJahr(page)) === 1, 'ist ' + await urlaubJahr(page));
  check('Soll Woche = 32h (Montag durch Urlaub auf 0)', (await weekSoll(page, uid)) === 32, 'ist ' + await weekSoll(page, uid));

  console.log('\n--- Krank am selben Montag (stufenübergreifend erlaubt, verdrängt Urlaub) ---');
  m = await createAbsence(page, 'krank', MON, MON);
  check('Krank eingetragen (Toast)', /eingetragen/i.test(m), m);
  check('Soll Woche bleibt 32h (Montag weiter 0)', (await weekSoll(page, uid)) === 32, 'ist ' + await weekSoll(page, uid));
  check('0 Urlaub in der Woche (Krank verdrängt)', (await weekUrlaub(page)) === 0, 'ist ' + await weekUrlaub(page));
  check('0 Urlaubstage/Jahr (Krank verdrängt)', (await urlaubJahr(page)) === 0, 'ist ' + await urlaubJahr(page));

  console.log('\n--- Krank + Krank am selben Tag → Fehler ---');
  m = await createAbsence(page, 'krank', MON, MON);
  check('Krank gegen Krank blockiert', /Überschneidung|nur eine Abwesenheit/i.test(m), m);

  console.log('\n--- Berufsschule + Innung am selben Tag (Di) → Fehler ---');
  m = await createAbsence(page, 'berufsschule', TUE, TUE);
  check('Berufsschule eingetragen', /eingetragen/i.test(m), m);
  m = await createAbsence(page, 'innung', TUE, TUE);
  check('Innung gegen Berufsschule blockiert', /Überschneidung|nur eine Abwesenheit/i.test(m), m);

  // --- Löschen: Abbrechen im Begründungs-Modal lässt die Abwesenheit stehen, OK löscht ---
  console.log('\n--- Löschen-Flow: Abbrechen lässt stehen, OK löscht (eigene, optionaler Grund) ---');
  m = await createAbsence(page, 'sonderurlaub', FRI, FRI); // freier Tag, eindeutiger Typ
  check('Sonderurlaub für Lösch-Test angelegt', /eingetragen/i.test(m), m);
  check('Sonderurlaub-Karte vorhanden', (await cardCount(page, 'Sonderurlaub')) === 1);
  // 1) Löschen → Bestätigung OK → Begründungs-Modal → ABBRECHEN → bleibt erhalten
  await startAbsenceDelete(page, 'Sonderurlaub');
  await modalCancel(page);
  await sleep(700);
  check('Abbrechen im Grund-Modal → Abwesenheit bleibt', (await cardCount(page, 'Sonderurlaub')) === 1, 'Karten: ' + await cardCount(page, 'Sonderurlaub'));
  // 2) Löschen → Bestätigung OK → Begründungs-Modal → OK mit LEEREM Text → gelöscht (Grund optional)
  await startAbsenceDelete(page, 'Sonderurlaub');
  await modalAccept(page, '');
  await sleep(900);
  check('OK (leerer Grund) → eigene Abwesenheit gelöscht', (await cardCount(page, 'Sonderurlaub')) === 0, 'Karten: ' + await cardCount(page, 'Sonderurlaub'));

  console.log(`\nErgebnis: ${pass} ok, ${fail} fehlgeschlagen`);
  if (fail > 0) console.log('Fehlgeschlagen: ' + fails.join(', '));
  await browser.close();
  process.exit(fail > 0 ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
