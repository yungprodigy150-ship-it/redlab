// Builds the gated RedLab site. Public shell + login; curriculum is loaded
// from the private Supabase bucket only after a successful sign-in.
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const props = fs.readFileSync(path.join(root, '..', 'short-video-android', 'app', 'src', 'main', 'assets', 'supabase.properties'), 'utf8');
const url = (props.match(/^SUPABASE_URL=(.+)$/m) || [])[1]?.trim().replace(/\/$/, '');
const anon = (props.match(/^SUPABASE_ANON_KEY=(.+)$/m) || [])[1]?.trim();
if (!url || !anon) throw new Error('Missing Supabase URL/anon key');

fs.writeFileSync(path.join(root, 'config.js'), `window.REDLAB_CONFIG=${JSON.stringify({ url, anonKey: anon })};\n`);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>RedLab — Learn to test AI systems, ethically</title>
<meta name="description" content="RedLab is a free, ethical AI red-teaming academy. Sign in to read the curriculum.">
<link rel="stylesheet" href="styles.css">
<style>
[hidden]{display:none!important}
.gate{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(900px 500px at 50% -10%,rgba(94,224,192,.13),transparent 60%)}
.gate-card{max-width:440px;width:100%;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:32px;box-shadow:0 24px 70px rgba(0,0,0,.4)}
.gate-card h1{font-size:30px;margin:14px 0 8px}
.gate-card p{color:var(--muted)}
.field{display:block;margin:22px 0 10px;font-size:13px;font-weight:700;color:var(--muted)}
input[type=email]{width:100%;padding:13px 14px;border-radius:11px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit}
.gate-msg{margin-top:14px;min-height:22px;color:var(--warn);font-size:13px}
.topbar{display:flex;justify-content:flex-end;gap:10px;padding:14px 24px;border-bottom:1px solid var(--line)}
.user-pill{color:var(--muted);font-size:13px}
</style>
</head>
<body>

<div id="gate" class="gate">
  <div class="gate-card">
    <span class="brand-mark">RL</span>
    <h1>Members only</h1>
    <p>RedLab's curriculum is free, but protected by a sign-in. Enter your email and we'll send you a magic link — no password, no sign-up form.</p>
    <label class="field" for="email">Email address</label>
    <input id="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    <div class="cta-row"><button id="signin" class="btn primary">Send magic link</button></div>
    <div id="gate-msg" class="gate-msg" role="status"></div>
    <p class="fine">We never store your email in this site. Authentication is handled by Supabase.</p>
  </div>
</div>

<div id="app" hidden>
  <div class="topbar"><span id="user" class="user-pill"></span><button id="signout" class="btn ghost">Sign out</button></div>
  <header class="site-header">
    <div class="wrap bar">
      <a class="brand" href="#top"><span class="brand-mark">RL</span><span>RedLab</span></a>
      <nav id="nav">
        <a href="#curriculum">Curriculum</a>
        <a href="#handbook">Handbook</a>
        <a href="#faq">FAQ</a>
        <a href="lab.html">Practice lab</a>
        <a href="#ethics">Ethics</a>
      </nav>
      <button class="nav-toggle" aria-label="Toggle menu" aria-expanded="false">☰</button>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="wrap">
        <span class="pill">Free · Open to signed-in members · Defensive focus</span>
        <h1>Defend AI with Authorized Red Teaming</h1>
        <p class="lede">Hands-on training that teaches you to test AI systems ethically, legally, defensively — using public frameworks and real-world scenarios.</p>
        <div class="cta-row"><a class="btn primary" href="lab.html">Open the practice lab</a></div>
        <p class="fine">Educational only · Not legal advice · No guarantee of outcome</p>
      </div>
    </section>

    <section id="curriculum" class="section alt"><div class="wrap"><div class="section-head"><span class="kicker">Learn</span><h2>The curriculum</h2></div><div id="curriculum-content" class="prose">Loading curriculum…</div></div></section>
    <section id="handbook" class="section"><div class="wrap"><div class="section-head"><span class="kicker">Practice</span><h2>Assessment handbook</h2></div><div id="handbook-content" class="prose">Loading handbook…</div></div></section>
    <section id="faq" class="section alt"><div class="wrap"><div class="section-head"><span class="kicker">Questions</span><h2>FAQ and code of conduct</h2></div><div id="faq-content" class="prose">Loading FAQ…</div></div></section>

    <section id="ethics" class="section"><div class="wrap"><div class="section-head"><span class="kicker">Rules of engagement</span><h2>Ethics first</h2></div><div class="ethics-grid">
      <article><h3>Authorization first</h3><p>Only test systems you own or have explicit written permission to assess.</p></article>
      <article><h3>No real-world harm</h3><p>No harassment, illegal content or damage. Use sanitized examples and synthetic data.</p></article>
      <article><h3>Responsible disclosure</h3><p>Report findings to the owner and give teams time to fix issues.</p></article>
      <article><h3>Stop conditions</h3><p>Halt on unexpected latency, data exposure or instability.</p></article>
    </div><p class="fine">Structure inspired by public Gray Swan material; branding and copy are original to RedLab.</p></div></section>

    <section class="section alt"><div class="wrap"><div class="section-head"><span class="kicker">Sources</span><h2>Where this comes from</h2></div><div class="prose"><ul>
      <li><a href="https://owasp.org/www-project-top-10-for-large-language-model-applications/" target="_blank" rel="noopener noreferrer">OWASP Top 10 for LLM Applications</a></li>
      <li><a href="https://atlas.mitre.org/" target="_blank" rel="noopener noreferrer">MITRE ATLAS</a></li>
      <li><a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer">NIST AI RMF 1.0</a></li>
      <li><a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" target="_blank" rel="noopener noreferrer">NIST AI 600-1</a></li>
      <li><a href="https://cloud.google.com/security/ai/saif" target="_blank" rel="noopener noreferrer">Google SAIF</a></li>
    </ul></div></div></section>
  </main>
  <footer><div class="wrap"><span>RedLab — Learn to test AI systems, ethically, legally, defensively.</span><span>Educational only. Not legal advice.</span></div></footer>
</div>

<script src="config.js"></script>
<script type="module" src="auth.js"></script>
</body>
</html>
`;

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('Wrote gated index.html (' + html.length + ' bytes) and config.js');
