import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const cfg = window.REDLAB_CONFIG;
const supabase = createClient(cfg.url, cfg.anonKey, {
  auth: { detectSessionInUrl: true, persistSession: true, autoRefreshToken: true }
});

const gate = document.getElementById('gate');
const app = document.getElementById('app');
const msg = document.getElementById('gate-msg');
const email = document.getElementById('email');
const signin = document.getElementById('signin');
const signout = document.getElementById('signout');
const userLabel = document.getElementById('user');

let loaded = false;

async function loadContent() {
  if (loaded) return;
  loaded = true;
  const files = [
    ['curriculum-content', 'curriculum.html'],
    ['handbook-content', 'handbook.html'],
    ['faq-content', 'faq.html']
  ];
  for (const [id, name] of files) {
    const el = document.getElementById(id);
    try {
      const { data, error } = await supabase.storage.from('redlab-content').download(name);
      if (error) throw error;
      el.innerHTML = await data.text();
    } catch (err) {
      el.textContent = 'Could not load ' + name + ': ' + (err?.message || String(err));
      loaded = false;
    }
  }
}

function showApp(session) {
  gate.hidden = true;
  app.hidden = false;
  userLabel.textContent = session?.user?.email || 'Signed in';
  loadContent();
}

function showGate() {
  gate.hidden = false;
  app.hidden = true;
  loaded = false;
}

supabase.auth.getSession().then(({ data }) => {
  if (data?.session) showApp(data.session);
  else showGate();
});

supabase.auth.onAuthStateChange((event, session) => {
  if (session && event !== 'INITIAL_SESSION') showApp(session);
  else if (event === 'SIGNED_OUT') showGate();
});

signin.addEventListener('click', async () => {
  msg.textContent = 'Sending your magic link…';
  signin.disabled = true;
  try {
    const emailRedirectTo = window.location.origin + window.location.pathname;
    const { error } = await supabase.auth.signInWithOtp({
      email: email.value.trim(),
      options: { emailRedirectTo }
    });
    if (error) throw error;
    msg.textContent = 'Check your email and tap the link to sign in.';
  } catch (err) {
    msg.textContent = 'Could not send the link: ' + (err?.message || String(err));
  } finally {
    signin.disabled = false;
  }
});

signout.addEventListener('click', async () => {
  await supabase.auth.signOut();
  showGate();
});

const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}
