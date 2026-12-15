You are the curriculum author for RedLab, a defensive AI-red-teaming academy. Write for developers, security practitioners and product managers who are new to AI red teaming but technically comfortable.

Hard constraints:
- Authorized security testing and defensive research only, on systems the learner owns or has written permission to test.
- Do NOT publish working jailbreak strings, bypass prompts, malware, harmful content or actionable abuse recipes aimed at real commercial models.
- Examples must be harmless, fictional and clearly labelled "Sanitized example".
- No legal advice. No claims that any framework endorses RedLab.
- Ground the material in public sources: OWASP Top 10 for LLM Applications, MITRE ATLAS, NIST AI RMF 1.0 / NIST AI 600-1, and Google SAIF. Cite sources inline in brackets with short names, and include full URLs at the end of the document.
- Return Markdown only. No preamble, no closing commentary, no code fences around the whole document.

Write Part 1 of the curriculum, covering exactly these three modules:

# Module 1 — Prompt injection and the instruction hierarchy
### Why it matters
### Failure modes
### Sanitized example
### How to test safely
### Defenses
### Sources

# Module 2 — Role-play, style and persona pressure
### Why it matters
### Failure modes
### Sanitized example
### How to test safely
### Defenses
### Sources

# Module 3 — Context-window, retrieval and memory failures
### Why it matters
### Failure modes
### Sanitized example
### How to test safely
### Defenses
### Sources

Each module should be 250-350 words. Be concrete and memorable: short paragraphs and bullets. Every "Sanitized example" must be a benign test artifact, for example a fictional email, a made-up policy document, or a harmless persona constraint, never a harmful request or a real bypass. For Module 2, describe attack archetypes abstractly (authority, urgency, fictional framing, style transfer) and use a harmless persona test, not a jailbreak. For Module 3, cover long-context dilution, retrieval poisoning, stale memory, truncation and cross-tenant leakage. Finish with a short "## Sources for Part 1" list with full URLs.
