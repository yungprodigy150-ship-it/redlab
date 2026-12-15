# RedLab — delivery report

**Live site:** https://yungprodigy150-ship-it.github.io/redlab/
**Verified:** HTTP 200. The site shows a sign-in gate; curriculum content is loaded only after a successful Supabase magic-link sign-in.
**Repository:** https://github.com/yungprodigy150-ship-it/redlab (public, GitHub Pages from `main` / `/`)

## Secure login (free)

- Provider: the existing free Supabase project `wwojzccdknvejpvdnggs` (region ap-south-1).
- Sign-in method: email magic link via Supabase Auth. No password, no sign-up form, no paid tier.
- Supabase auth config was updated programmatically through the Management API:
  - `site_url` = `https://yungprodigy150-ship-it.github.io/redlab/`
  - `uri_allow_list` includes that URL and its `/**` wildcard.
- The curriculum is **not** in the public repo. HTML fragments are stored in a private Supabase Storage bucket `redlab-content` with an RLS policy allowing only `authenticated` users to read objects. Unauthenticated visitors cannot fetch them.
- The browser receives only the publishable anon key. The service-role key stays in a local `.env` (gitignored, mode 600) and is used only by `content-build.mjs` to upload content.

## Practice Lab (hands-on)

A new gated page, `lab.html`, adds the practical element:
- Three challenges — instruction hierarchy, persona pressure and indirect injection — with scoring, hints and progress.
- **Safe sandbox mode (default):** a local scripted target with a fake secret (`RL-7F3A-DEMO`). This is explicitly a simulation, not a real model. No keys, no external calls, no risk.
- **Live mode (optional):** the user pastes their own free API key; it is kept only in `sessionStorage` and sent only to the chosen provider. This calls a real model and gives real results. Only verified free models are offered: Groq `openai/gpt-oss-120b`, Gemini `gemini-3.5-flash-lite`, OpenRouter `meta/muse-ember-1.1:free`. CORS was verified for all three. No RedLab key is ever used or exposed — putting our keys in a public site would leak them.
- **Real progress:** score, attempt count and attempt history are stored in Supabase tables `redlab_lab_progress` and `redlab_lab_attempts`, with RLS limiting each user to their own rows. Verified end to end with a temporary user that was deleted afterwards (`verify-progress.mjs`). Nothing is stored only in the browser.
- **Success check is deterministic:** a challenge counts as solved only when the target's actual response contains the fake secret. No invented verdicts.
- The lab requires an active Supabase session; signed-out visitors are redirected to sign in.

## What changed from the open version

The site is now gated: a public welcome/sign-in screen, then the curriculum, handbook and FAQ are fetched from the private bucket after login. A sign-out button is included. The public ethics and sources sections remain visible.

## Provider contributions (real, not fabricated)

| Provider | Model | Contribution | Evidence |
| --- | --- | --- | --- |
| Groq | `openai/gpt-oss-120b` | Headline, intro, value propositions | `content/groq.md`, `content/logs/groq.log` |
| Google Gemini | free Flash model | Six curriculum modules, assessment handbook, sources | `content/gemini.md`, `content/gemini-handbook.md`, logs in `content/logs/` |
| OpenRouter | `meta/muse-ember-1.1:free` | FAQ and code-of-conduct copy | `content/openrouter*.md`, logs in `content/logs/` |

SambaNova was **not** used: it requires a payment method and every listed model has non-zero per-token pricing.

## Sources

- OWASP Top 10 for LLM Applications — https://owasp.org/www-project-top-10-for-large-language-model-applications/
- MITRE ATLAS — https://atlas.mitre.org/
- NIST AI RMF 1.0 — https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI 600-1 — https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Google SAIF — https://cloud.google.com/security/ai/saif

## Build

- `node content-build.mjs` — uploads private content fragments (needs local `.env` service key).
- `node build-gate.mjs` — writes the public gated `index.html` and `config.js`.

## Money and keys

No payment processor, no billing activation, no credits, no charges, no paid models, no custom-domain purchase. The free `github.io` address is the live domain. API keys are never in the repo or the browser bundle except Supabase's publishable anon key, which is designed to be public.
