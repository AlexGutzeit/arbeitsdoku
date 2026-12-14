// Audit-Test: Jede Rollenänderung steht im Audit-Log — als „Rolle: alt → neu", mit dem, der sie vorgenommen hat.
//
// Die Rolle ist die folgenreichste Angabe am Konto. Wer wem wann welche Rolle gegeben hat, muss sich nachlesen
// lassen. Protokolliert wird über die Feldliste USER_AUDIT_FIELDS in routes/users.js; fiele die Rolle dort bei
// einem Umbau heraus, bliebe ohne diesen Test alles grün.
//
// Geprüft wird auch die Gegenrichtung: Ändert sich die Rolle nicht oder wird der Versuch abgelehnt, darf keine
// Rollen-Zeile entstehen — sonst stünde im Log eine Änderung, die es nie gab.
//
//   node tests/rollen-audit.js
const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3419;
const DB = '/tmp/rollen-audit.db', LOG = '/tmp/rollen-audit.log';

function req(method, p, token, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const r = http.request({ agent: false, host: 'localhost', port: PORT, path: p, method, headers: {
      'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
    } }, (res) => { let s = ''; res.on('data', d => s += d); res.on('end', () => { let j = null; try { j = JSON.parse(s); } catch (_) {} resolve({ status: res.statusCode, body: j, text: s }); }); });
    r.on('error', reject); if (data) r.write(data); r.end();
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const fails = [];
const ok = (n, c, e) => c ? (pass++, console.log('  ✓ ' + n)) : (fail++, fails.push(n), console.log('  ✗ ' + n + (e ? '  → ' + e : '')));

(async () => {
  try { fs.unlinkSync(DB); } catch (_) {}
  const lg = fs.openSync(LOG, 'w');
  const srv = spawn('node', ['server.js'], { cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(PORT), DB_PATH: DB, JWT_SECRET: 'test-secret-mindestens-32-zeichen-lang' }, stdio: ['ignore', lg, lg] });
  try {
    for (let i = 0; i < 200; i++) { try { if ((await req('GET', '/health')).status === 200) break; } catch (_) {} await sleep(150); }
    let log = ''; for (let i = 0; i < 100; i++) { log = fs.readFileSync(LOG, 'utf8'); if (/admin\s+->\s+\S+/.test(log)) break; await sleep(150); }
    const admin = (await req('POST', '/api/auth/login', null, { username: 'admin', password: (log.match(/admin\s+->\s+(\S+)/) || [])[1] })).body.token;

    const anlegen = async (u, n, r) => (await req('POST', '/api/users', admin, { username: u, password: 'Test1234!', name: n, role: r,
      hours_mon: 8, hours_tue: 8, hours_wed: 8, hours_thu: 8, hours_fri: 8 })).body.user;
    const anna = await anlegen('anna', 'Anna Berger', 'mitarbeiter');
    const carla = await anlegen('carla', 'Carla Chef', 'chef');
    const chef = (await req('POST', '/api/auth/login', null, { username: 'carla', password: 'Test1234!' })).body.token;
    const adminId = ((await req('GET', '/api/users', admin)).body.users || []).find(u => u.username === 'admin')?.id;
    ok('Aufbau: Anna (Mitarbeiterin), Carla (Chefin), beide angemeldet', !!(anna && carla && chef && adminId));

    const spur = async (action = 'user_update') => (await req('GET', '/api/audit?limit=500&action=' + action, admin)).body.logs || [];
    const letzter = async () => (await spur())[0] || {};
    const rolle = async () => ((await req('GET', '/api/users', admin)).body.users || []).find(u => u.id === anna.id)?.role;
    // Speichert Annas Konto so, wie es die Benutzerverwaltung tut: Benutzername, Name und Rolle gehen immer mit.
    const speichern = (wer, r, name = 'Anna Berger') => req('PUT', '/api/users/' + anna.id, wer, { username: 'anna', name, role: r });

    console.log('Anlegen');
    const neu = (await spur('user_create')).find(e => (e.details || '').startsWith(`id=${anna.id} `)) || {};
    ok('Anlege-Eintrag nennt die Rolle', /(^|, )Rolle: mitarbeiter(,|$)/.test(neu.details || '') && neu.username === 'admin', JSON.stringify(neu));

    console.log('Rolle ändern');
    let r = await speichern(admin, 'chef'), e = await letzter();
    ok('Admin: Mitarbeiterin → Chefin steht als „Rolle: mitarbeiter → chef" im Log',
      r.status === 200 && (e.details || '').includes('Rolle: mitarbeiter → chef'), r.status + ' ' + JSON.stringify(e));
    ok('… am richtigen Konto, vom Admin, mit Zeitpunkt',
      (e.details || '').startsWith(`anna (id=${anna.id}): `) && e.username === 'admin' && e.user_id === adminId && /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(e.ts || ''), JSON.stringify(e));

    r = await speichern(chef, 'buchhalter'); e = await letzter();
    ok('Chefin: Chefin → Buchhalterin, im Log steht die Chefin als Urheberin',
      r.status === 200 && (e.details || '').includes('Rolle: chef → buchhalter') && e.username === 'carla' && e.user_id === carla.id, r.status + ' ' + JSON.stringify(e));

    r = await speichern(chef, 'mitarbeiter'); e = await letzter();
    ok('Chefin: Buchhalterin → Mitarbeiterin', r.status === 200 && (e.details || '').includes('Rolle: buchhalter → mitarbeiter'), r.status + ' ' + JSON.stringify(e));

    r = await speichern(admin, 'admin'); e = await letzter();
    ok('Admin: Mitarbeiterin → Admin', r.status === 200 && (e.details || '').includes('Rolle: mitarbeiter → admin') && e.username === 'admin', r.status + ' ' + JSON.stringify(e));

    r = await speichern(admin, 'mitarbeiter'); e = await letzter();
    ok('Admin: Admin → Mitarbeiterin (Herabstufen)', r.status === 200 && (e.details || '').includes('Rolle: admin → mitarbeiter'), r.status + ' ' + JSON.stringify(e));

    console.log('Keine Rollen-Zeile ohne Rollenwechsel');
    r = await speichern(admin, 'mitarbeiter', 'Anna Berger-Lang'); e = await letzter();
    ok('nur der Name geändert: Namens-Zeile ja, Rollen-Zeile nein',
      r.status === 200 && (e.details || '').includes('Name: Anna Berger → Anna Berger-Lang') && !/Rolle/.test(e.details || ''), r.status + ' ' + JSON.stringify(e));
    r = await speichern(admin, 'mitarbeiter', 'Anna Berger-Lang'); e = await letzter();
    ok('unverändert gespeichert: „keine Änderung"', r.status === 200 && /: keine Änderung$/.test(e.details || ''), r.status + ' ' + JSON.stringify(e));

    console.log('Abgelehnte Versuche');
    const vorher = (await spur()).length;
    r = await speichern(chef, 'admin');
    ok('Chefin will die Admin-Rolle vergeben: 403, Rolle bleibt, kein Eintrag',
      r.status === 403 && (await rolle()) === 'mitarbeiter' && (await spur()).length === vorher, `${r.status} · Rolle ${await rolle()} · Einträge ${vorher} → ${(await spur()).length}`);
    r = await speichern(admin, 'superuser');
    ok('unbekannte Rolle: 400, Rolle bleibt, kein Eintrag',
      r.status === 400 && (await rolle()) === 'mitarbeiter' && (await spur()).length === vorher, `${r.status} · Rolle ${await rolle()} · Einträge ${vorher} → ${(await spur()).length}`);
    r = await req('PUT', '/api/users/' + adminId, admin, { username: 'admin', name: 'Admin', role: 'chef' });
    ok('letzter Admin stuft sich herab: 400, kein Eintrag', r.status === 400 && (await spur()).length === vorher, `${r.status} · Einträge ${vorher} → ${(await spur()).length}`);

    console.log('Gesamtbild');
    const zeilen = (await spur()).map(x => (x.details || '').match(/Rolle: \S+ → [^;]+/)).filter(Boolean).map(m => m[0]).reverse();
    ok('fünf Wechsel, fünf Rollen-Zeilen, in der richtigen Reihenfolge',
      zeilen.join(' | ') === 'Rolle: mitarbeiter → chef | Rolle: chef → buchhalter | Rolle: buchhalter → mitarbeiter | Rolle: mitarbeiter → admin | Rolle: admin → mitarbeiter', zeilen.join(' | '));
    const csv = await req('GET', '/api/audit/export?action=user_update', admin);
    ok('der CSV-Export fürs Archiv enthält sie', csv.status === 200 && csv.text.includes('Rolle: mitarbeiter → chef') && csv.text.includes('Rolle: admin → mitarbeiter'), csv.status + ' ' + csv.text.slice(0, 200));
    r = await req('GET', '/api/audit?action=user_update', chef);
    ok('lesen darf das Log nur der Admin (Chefin: 403)', r.status === 403, 'status=' + r.status);
  } catch (e) {
    ok('Ablauf ohne Ausnahme', false, e && e.stack);
  } finally {
    srv.kill('SIGTERM'); await new Promise(r => { srv.once('exit', r); setTimeout(r, 3000); });
  }
  console.log(`\nRollen-Audit: ${pass} bestanden, ${fail} fehlgeschlagen`);
  if (fail) { console.log('Fehlgeschlagen:\n  - ' + fails.join('\n  - ')); process.exit(1); }
  process.exit(0);
})();
