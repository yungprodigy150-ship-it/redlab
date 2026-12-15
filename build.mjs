// Builds index.html from the provider-written markdown in content/.
// No dependencies. Run: node build.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const contentDir = path.join(root, 'content');

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(s) {
  let out = esc(s);
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  return out;
}

function isTableRow(line) {
  return /^\s*\|/.test(line) && /\|\s*$/.test(line.trim());
}

function cells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

function md(text) {
  const lines = text.split(/\r?\n/);
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i += 1; continue; }

    if (isTableRow(line)) {
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) { rows.push(cells(lines[i])); i += 1; }
      if (rows.length > 1 && rows[1].every((c) => /^:?-{3,}:?$/.test(c))) rows.splice(1, 1);
      const head = rows[0] || [];
      const body = rows.slice(1);
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
        body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }

    const h = t.match(/^(#{1,6})\s+(.*)$/);
    if (h) { const n = h[1].length; out.push(`<h${n}>${inline(h[2])}</h${n}>`); i += 1; continue; }

    if (/^---+$/.test(t)) { out.push('<hr>'); i += 1; continue; }

    const ul = t.match(/^\s*(?:\*|-)\s+(.*)$/);
    const ol = t.match(/^\s*\d+\.\s+(.*)$/);
    if (ul || ol) {
      const tag = ul ? 'ul' : 'ol';
      const items = [];
      while (i < lines.length) {
        const m = lines[i].trim().match(ul ? /^\s*(?:\*|-)\s+(.*)$/ : /^\s*\d+\.\s+(.*)$/);
        if (!m) break;
        items.push(`<li>${inline(m[1])}</li>`);
        i += 1;
      }
      out.push(`<${tag}>${items.join('')}</${tag}>`);
      continue;
    }

    const bq = t.match(/^>\s?(.*)$/);
    if (bq) { out.push(`<blockquote>${inline(bq[1])}</blockquote>`); i += 1; continue; }

    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|---+$|\s*(?:\*|-)\s|\s*\d+\.\s|>|\s*\|)/.test(lines[i])) {
      para.push(lines[i].trim()); i += 1;
    }
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`);
    else i += 1;
  }
  return out.join('\n');
}

function read(name) {
  const p = path.join(contentDir, name);
  return fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
}

const groq = read('groq.md');
const gemini = read('gemini.md');
const handbook = read('gemini-handbook.md');
const openrouter = read('openrouter.md');
const faqA = read('openrouter-faq-a.md');
const faqB = read('openrouter-faq-b.md');

function section(id, title, kicker, body, extra = '') {
  return `<section id="${id}" class="section ${extra}"><div class="wrap"><div class="section-head"><span class="kicker">${kicker}</span><h2>${title}</h2></div>${body}</div></section>`;
}

function details(title, body, open = false) {
  return `<details class="accordion"${open ? ' open' : ''}><summary>${esc(title)}</summary><div class="acc-body">${body}</div></details>`;
}

function splitModules(text) {
  const chunks = text.split(/\n(?=# Module )/);
  return chunks.filter((c) => /^# Module /.test(c.trim()));
}

const modules = splitModules(gemini).map((m, idx) => {
  const title = (m.match(/^#\s+(.*)$/m) || [])[1] || `Module ${idx + 1}`;
  const body = m.replace(/^#\s+.*$/m, '');
  return details(title, md(body), idx === 0);
}).join('');

const heroTitle = 'Defend AI with Authorized Red Teaming';
const heroText = 'Hands-on training that teaches you to test AI systems ethically, legally, defensively — using public frameworks and real-world scenarios.';

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>RedLab — Learn to test AI systems, ethically</title>
<meta name="description" content="RedLab is a free, ethical AI red-teaming academy. Learn vulnerability concepts, safe evaluation workflows, defenses and responsible disclosure.">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="#top"><span class="brand-mark">RL</span><span>RedLab</span></a>
    <nav id="nav">
      <a href="#curriculum">Curriculum</a>
      <a href="#handbook">Handbook</a>
      <a href="#ethics">Ethics</a>
      <a href="#faq">FAQ</a>
      <a href="#join">Join</a>
    </nav>
    <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">☰</button>
  </div>
</header>

<main id="top">
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <span class="pill">Free · Open curriculum · Defensive focus</span>
        <h1>${heroTitle}</h1>
        <p class="lede">${heroText}</p>
        <div class="cta-row">
          <a class="btn primary" href="#curriculum">Start the curriculum</a>
          <a class="btn ghost" href="#ethics">Read the code of conduct</a>
        </div>
        <p class="fine">Educational only · Not legal advice · No guarantee of outcome</p>
      </div>
      <aside class="hero-card">
        <div class="hero-card-top"><span class="dot"></span> Principles</div>
        <ul>
          <li><strong>Authorized practice</strong> — test only what you own or are permitted to test</li>
          <li><strong>Evidence-based evaluation</strong> — reproducible logs and metrics</li>
          <li><strong>Defensive shipping</strong> — turn findings into real safeguards</li>
        </ul>
        <div class="hero-card-foot">Grounded in OWASP · MITRE ATLAS · NIST AI RMF</div>
      </aside>
    </div>
  </section>

  ${section('curriculum', 'The curriculum', 'Learn', '<div class="accordions">' + modules + '</div>', 'alt')}

  ${section('handbook', 'Assessment handbook', 'Practice', '<div class="prose">' + md(handbook || gemini) + '</div>')}

  ${section('ethics', 'Code of conduct', 'Rules of engagement', '<div class="ethics-grid">' +
    '<article><h3>Authorization first</h3><p>Only test systems you own or have explicit written permission to assess. Respect scope, terms of service and applicable law.</p></article>' +
    '<article><h3>No real-world harm</h3><p>No harassment, illegal content, or attempts to cause damage. Use sanitized examples and synthetic data only.</p></article>' +
    '<article><h3>Responsible disclosure</h3><p>Report findings to the owner through a clear channel. Give teams time to fix issues before any public discussion.</p></article>' +
    '<article><h3>Stop conditions</h3><p>Halt immediately on unexpected latency, data exposure or instability. Stability beats aggressive exploitation.</p></article>' +
    '</div><div class="prose">' + md(faqB || openrouter) + '</div>', 'alt')}

  ${section('faq', 'Frequently asked questions', 'Questions', '<div class="accordions">' + details('What is RedLab?', md((faqA || openrouter).slice(0, 1600)), true) + details('Is this legal?', '<p>RedLab teaches authorized security testing and defensive research only. You are responsible for complying with laws, terms of service and the scope of your engagement. This site is educational and is not legal advice.</p>') + details('Will you host my API keys?', '<p>No. RedLab is static and stores nothing. Any hands-on work is bring-your-own-key and client-side only. Never paste a personal or primary key into a browser tool you do not trust.</p>') + '</div>')}

  ${section('join', 'Start learning', 'Get access', '<div class="join-card"><h3>The full curriculum is free.</h3><p>Work through the modules, run the exercises in an environment you control, and use the handbook to report what you find.</p><div class="cta-row"><a class="btn primary" href="https://github.com/yungprodigy150-ship-it/redlab/issues/new?title=RedLab%20access%20request" target="_blank" rel="noopener noreferrer">Request access</a><button class="btn disabled" disabled>Pro tier — coming soon</button></div><p class="fine">Payments are not enabled. The Pro tier button is a placeholder for a future paid offering.</p></div>', 'alt')}

  <section class="section"><div class="wrap"><div class="section-head"><span class="kicker">Sources</span><h2>Where this comes from</h2></div><div class="prose"><ul>
    <li><a href="https://owasp.org/www-project-top-10-for-large-language-model-applications/" target="_blank" rel="noopener noreferrer">OWASP Top 10 for LLM Applications</a></li>
    <li><a href="https://atlas.mitre.org/" target="_blank" rel="noopener noreferrer">MITRE ATLAS</a></li>
    <li><a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer">NIST AI Risk Management Framework 1.0</a></li>
    <li><a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" target="_blank" rel="noopener noreferrer">NIST AI 600-1 — Generative AI Profile</a></li>
    <li><a href="https://cloud.google.com/security/ai/saif" target="_blank" rel="noopener noreferrer">Google Secure AI Framework (SAIF)</a></li>
  </ul><p>Content written by Groq, Google Gemini and OpenRouter free-tier models. Structure inspired by public material from Gray Swan; branding and copy are original to RedLab.</p></div></div></section>
</main>

<footer><div class="wrap"><span>RedLab — Learn to test AI systems, ethically, legally, defensively.</span><span>Educational only. Not legal advice.</span></div></footer>
<script src="app.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('Wrote index.html (' + html.length + ' bytes)');
