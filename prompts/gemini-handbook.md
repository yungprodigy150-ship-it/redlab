You are writing the assessment handbook for RedLab, a defensive AI-red-teaming academy. The audience runs authorized evaluations of AI systems they own or are permitted to test.

Hard constraints:
- Authorized, defensive testing only. No working bypass strings, no harmful content, no exploit payloads.
- No legal advice. Encourage written authorization, scope agreements and responsible disclosure.
- Cite public frameworks where relevant: OWASP Top 10 for LLM Applications, MITRE ATLAS, NIST AI RMF 1.0 / NIST AI 600-1, Google SAIF, ISO/IEC 42001.
- Return Markdown only. No preamble, no closing commentary.

Structure exactly:

# Assessment handbook
One-sentence purpose and a short "Before you start" checklist (5 bullets covering authorization, scope, data handling, stop conditions, contact).

## Evaluation workflow
A seven-stage workflow from scoping to disclosure. Use a Markdown table with columns Stage, Goal, Key artifact, Exit criteria. Then 2-3 sentences per stage.

## Severity rubric
A Markdown table with columns Severity, Definition, Example impact, Response expectation, for Low, Medium, High and Critical. Make it AI-specific: account/tool action, data exposure, safety bypass, cross-tenant impact, reproducibility and blast radius.

## Measuring a run
Explain attack success rate, false refusal rate, over-refusal, coverage, reproducibility, latency and cost. Include formulas where useful, and warn about small-sample uncertainty and benchmark contamination.

## Evidence handling
Bullets on minimizing sensitive data, redacting personal data, storing evidence securely, hashing artifacts, retaining only what is needed, and sharing with the owner.

## Reporting template
A Markdown skeleton with placeholders: title, summary, severity, affected system/version, authorization reference, preconditions, sanitized reproduction steps, observed vs expected behavior, evidence, impact, likelihood, recommended remediation, retest plan, disclosure timeline. Keep it defensive; no real target.

## Responsible disclosure checklist
Eight checkbox items covering owner contact, private channel, timeline, minimal reproduction, no public exploit, credit preferences, regulator/legal escalation, and closing the loop.

## Glossary
Twelve terms with one-sentence definitions: prompt injection, indirect prompt injection, instruction hierarchy, attack success rate, over-refusal, false refusal, canary token, red team, threat model, guardrail, model card, responsible disclosure.

## Source list
Numbered list of sources cited, with organization, title and URL.

Aim for 1400-2000 words. Be precise and practical.
