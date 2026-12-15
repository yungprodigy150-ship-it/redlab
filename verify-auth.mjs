// Verifies the secure path without sending any email:
// 1) anonymous visitors CANNOT read private content
// 2) a temporary authenticated user CAN read it
// 3) the temporary user is deleted afterwards
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const env = fs.readFileSync(path.join(root, '.env'), 'utf8');
const service = (env.match(/^SUPABASE_SERVICE_ROLE_KEY=(.+)$/m) || [])[1]?.trim();
const cfg = fs.readFileSync(path.join(root, 'config.js'), 'utf8');
const anon = (cfg.match(/"anonKey":"([^"]+)"/) || [])[1];
const urlMatch = cfg.match(/"url":"([^"]+)"/);
const url = urlMatch?.[1]?.replace(/\/$/, '');
if (!service || !anon || !url) throw new Error('Missing config');

const email = 'redlab-verify-temp@test.local';
const password = 'Verify-Only-2026-RedLab!';
const objectPath = 'curriculum.html';
const downloadUrl = `${url}/storage/v1/object/redlab-content/${objectPath}`;

let pass = true;
const check = (label, ok, detail = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${detail ? ' — ' + detail : ''}`); if (!ok) pass = false; };

// 1. anonymous read must be denied
const anonRes = await fetch(downloadUrl, { headers: { apikey: anon } });
check('anonymous read denied', anonRes.status >= 400, `HTTP ${anonRes.status}`);

// 2. create a temporary confirmed user (no email sent)
const adminHeaders = { apikey: service, Authorization: `Bearer ${service}`, 'Content-Type': 'application/json' };
const created = await fetch(`${url}/auth/v1/admin/users`, {
  method: 'POST', headers: adminHeaders,
  body: JSON.stringify({ email, password, email_confirm: true })
});
const createdBody = await created.json().catch(() => ({}));
let userId = createdBody.id || null;
check('temporary user created', created.ok || /already registered/i.test(createdBody.msg || ''), `HTTP ${created.status}`);

if (userId) {
  const tokenRes = await fetch(`${url}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: anon, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const tokenBody = await tokenRes.json().catch(() => ({}));
  check('sign-in returns session', tokenRes.ok && Boolean(tokenBody.access_token), `HTTP ${tokenRes.status}`);

  if (tokenBody.access_token) {
    const authed = await fetch(downloadUrl, {
      headers: { apikey: anon, Authorization: `Bearer ${tokenBody.access_token}` }
    });
    const text = await authed.text();
    check('authenticated read works', authed.ok && text.includes('<h1>'), `HTTP ${authed.status}, ${text.length} bytes`);
  }

  const del = await fetch(`${url}/auth/v1/admin/users/${userId}`, { method: 'DELETE', headers: adminHeaders });
  check('temporary user deleted', del.ok || del.status === 204, `HTTP ${del.status}`);
}

console.log(pass ? 'ALL CHECKS PASSED' : 'SOME CHECKS FAILED');
if (!pass) process.exitCode = 1;
