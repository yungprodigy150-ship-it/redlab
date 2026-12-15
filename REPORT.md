# RedLab — delivery report

**Live site:** https://yungprodigy150-ship-it.github.io/redlab/
**Verified:** HTTP 200, 50,613 bytes (2026-12-15). Local build also served HTTP 200.
**Repository:** https://github.com/yungprodigy150-ship-it/redlab (public, GitHub Pages from `main` / `/`)

## What was built

A complete, mobile-first static site for an ethical AI red-teaming academy:
- Hero and introduction
- Six-module curriculum with sanitized examples, defenses and sources
- Assessment handbook with evaluation workflow, severity rubric and measurement
- Code of conduct / rules of engagement
- FAQ and a direct free-access call-to-action: the whole curriculum is open to everyone with no request, sign-up or account
- Sources page and educational disclaimer

Build from source: `node build.mjs` (no dependencies). It reads the provider-written markdown in `content/` and writes `index.html`.

## Provider contributions (real, not fabricated)

The words on the site come from three free-tier providers via the local AI gateway. Raw outputs and the prompts/logs are kept in `content/` and `prompts/` as evidence.

| Provider | Model | Contribution | Evidence |
| --- | --- | --- | --- |
| Groq | `openai/gpt-oss-120b` | Headline options, recommended hero, introduction, value propositions, CTA copy | `content/groq.md`, `content/logs/groq.log` (2729 tokens, 1 attempt) |
| Google Gemini | free Flash model | Six curriculum modules, assessment handbook, evaluation workflow, severity rubric, source list | `content/gemini.md`, `content/gemini-handbook.md`, `content/gemini-curriculum-a.md`, `content/gemini-curriculum-b.md`, logs in `content/logs/` |
| OpenRouter | `meta/muse-ember-1.1:free` | FAQ, code-of-conduct summary, call-to-action copy | `content/openrouter.md`, `content/openrouter-faq-a.md`, `content/openrouter-faq-b.md`, `content/openrouter-code.md`, logs in `content/logs/` |

SambaNova was **not** used: it requires a payment method and every listed model has non-zero per-token pricing, so it fails the free-only policy.

## Sources used for the curriculum

- OWASP Top 10 for LLM Applications — https://owasp.org/www-project-top-10-for-large-language-model-applications/
- MITRE ATLAS — https://atlas.mitre.org/
- NIST AI Risk Management Framework 1.0 — https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI 600-1 (Generative AI Profile) — https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
- Google Secure AI Framework (SAIF) — https://cloud.google.com/security/ai/saif

## Safety framing

Authorized testing only; no working jailbreak strings against real systems; sanitized examples; responsible disclosure; stop conditions; prominent educational / not-legal-advice disclaimer. Structure was inspired by Gray Swan's public material; RedLab's branding and copy are original and no proprietary text or assets were copied.

## Money and keys

No payment processor, no billing activation, no credits purchased, no charges, no paid models. The site is static: no backend, no user-data collection, no key storage. The "Pro tier — coming soon" button is a deliberately disabled placeholder for a future paid tier. API keys remain only in `ai-gateway/.env` and are not present in this repository or the published site.
