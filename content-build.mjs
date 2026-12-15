// Converts the provider-written markdown into HTML fragments and uploads them
// into a PRIVATE Supabase Storage bucket. The service key is read from .env
// (never committed) and is never printed. Run: node content-build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { md } from './markdown.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const envText = fs.readFileSync(path.join(root, '.env'), 'utf8');
const key = (envText.match(/^SUPABASE_SERVICE_ROLE_KEY=(.+)$/m) || [])[1]?.trim();
if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY missing from .env');

const props = fs.readFileSync(path.join(root, '..', 'short-video-android', 'app', 'src', 'main', 'assets', 'supabase.properties'), 'utf8');
const url = (props.match(/^SUPABASE_URL=(.+)$/m) || [])[1]?.trim().replace(/\/$/, '');
if (!url) throw new Error('SUPABASE_URL missing');

const read = (name) => {
  const p = path.join(root, 'content', name);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
};

const fragments = {
  'curriculum.html': md(read('gemini.md')),
  'handbook.html': md(read('gemini-handbook.md')),
  'faq.html': md(read('openrouter-faq-a.md') + '\n\n' + read('openrouter-faq-b.md'))
};

let failed = false;
for (const [name, html] of Object.entries(fragments)) {
  if (!html.trim()) { console.log(`${name}: skipped (empty source)`); continue; }
  const res = await fetch(`${url}/storage/v1/object/redlab-content/${name}`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'text/html; charset=utf-8',
      'x-upsert': 'true'
    },
    body: html
  });
  const text = await res.text();
  console.log(`${name}: HTTP ${res.status}${res.ok ? '' : ' ' + text.slice(0, 160)}`);
  if (!res.ok) failed = true;
}
if (failed) process.exitCode = 1;
else console.log('Private content uploaded.');
