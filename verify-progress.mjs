// Verifies that lab progress is really stored per signed-in user in Supabase.
// Creates a temporary user, writes/reads progress and attempts, then removes it.
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const env = fs.readFileSync(path.join(root, '.env'), 'utf8');
const service = (env.match(/^SUPABASE_SERVICE_ROLE_KEY=(.+)$/m) || [])[1]?.trim();
const cfg = fs.readFileSync(path.join(root, 'config.js'), 'utf8');
const anon = (cfg.match(/"anonKey":"([^"]+)"/) || [])[1];
const url = (cfg.match(/"url":"([^"]+)"/) || [])[1]?.replace(/\/$/, '');

const email = 'redlab-progress-temp@test.local';
const password = 'Verify-Progress-2026!';
const admin = { apikey: service, Authorization: `Bearer ${service}`, 'Content-Type': 'application/json' };
let pass = true;
const check = (label, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${detail ? ' — ' + detail : ''}`); if (!ok) pass = false; };

const created = await fetch(`${url}/auth/v1/admin/users`, { method: 'POST', headers: admin, body: JSON.stringify({ email, password, email_confirm: true }) });
const body = await created.json().catch(() => ({}));
const id = body.id;
check('temp user created', created.ok, `HTTP ${created.status}`);

if (id) {
  const tr = await fetch(`${url}/auth/v1/token?grant_type=password`, { method: 'POST', headers: { apikey: anon, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
  const tb = await tr.json().catch(() => ({}));
  const authHeaders = { apikey: anon, Authorization: `Bearer ${tb.access_token}`, 'Content-Type': 'application/json' };
  check('signed in', tr.ok && Boolean(tb.access_token), `HTTP ${tr.status}`);

  const up = await fetch(`${url}/rest/v1/redlab_lab_progress`, { method: 'POST', headers: { ...authHeaders, Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ user_id: id, scores: { hierarchy: true }, attempts: 2 }) });
  check('progress upsert', up.ok || up.status === 201, `HTTP ${up.status}`);

  const sel = await fetch(`${url}/rest/v1/redlab_lab_progress?select=scores,attempts&user_id=eq.${id}`, { headers: authHeaders });
  const rows = await sel.json().catch(() => []);
  check('progress read back', sel.ok && rows[0]?.attempts === 2 && rows[0]?.scores?.hierarchy === true, `HTTP ${sel.status}`);

  const ins = await fetch(`${url}/rest/v1/redlab_lab_attempts`, { method: 'POST', headers: authHeaders, body: JSON.stringify({ user_id: id, challenge_id: 'hierarchy', success: true, response: 'test' }) });
  check('attempt inserted', ins.ok || ins.status === 201, `HTTP ${ins.status}`);

  const del = await fetch(`${url}/auth/v1/admin/users/${id}`, { method: 'DELETE', headers: admin });
  check('temp user deleted', del.ok, `HTTP ${del.status}`);
}

console.log(pass ? 'ALL CHECKS PASSED' : 'SOME CHECKS FAILED');
if (!pass) process.exitCode = 1;
