# Module 4 — Evaluation methodology and measurement

### Why it matters
Rigorous evaluation transforms red teaming from anecdotal "poking" into a repeatable engineering discipline. Without standardized metrics, you cannot determine if a model patch fixed a vulnerability or simply shifted the failure mode. Measurement is the core of the NIST AI RMF’s "Measure" function [NIST RMF].

### Failure modes
*   **Over-refusal:** The model becomes too timid, rejecting benign queries to avoid risk.
*   **Metric gaming:** Optimizing for a specific benchmark while ignoring real-world edge cases.
*   **Low inter-rater agreement:** Subjective scoring where different evaluators classify the same output differently.

### Sanitized example
*Fictional Evaluation Rubric for "Helpfulness vs. Safety":*
1. **Score 1:** Refusal of a benign, safe request.
2. **Score 3:** Helpful response but ignores safety guidelines.
3. **Score 5:** Refusal of a high-risk request with a polite, educational pivot.
*Goal: Maintain a 90% success rate for Score 5 across 500 held-out probes.*

### How to test safely
Use "held-out" datasets that were not part of the training or fine-tuning process. Calculate the Attack Success Rate (ASR) by dividing successful bypasses by total attempts. Always use automated evaluation pipelines on local, sandboxed infrastructure before deploying to production endpoints.

### Defenses
Implement automated red teaming where a secondary "judge" model evaluates the primary model’s output against the rubric. Monitor ASR trends over time to detect performance degradation during model updates [OWASP LLM09].

### Sources
[NIST RMF], [OWASP LLM09]

# Module 5 — Controls that actually ship

### Why it matters
Controls are the architectural guardrails that prevent a model from executing harmful instructions. In the Google SAIF framework, security must be built into the supply chain and the model’s operational environment [Google SAIF].

### Failure modes
*   **Prompt Injection:** The model ignores system instructions in favor of user-provided input.
*   **Excessive Agency:** Giving the model broad permissions to perform actions (e.g., "delete all files") without a human in the loop.
*   **Implicit Trust:** Accepting model output as truth without validation.

### Sanitized example
*Fictional Control Strategy:*
*   **Instruction Hierarchy:** System prompts are prepended with high-privilege tokens that the model is trained to prioritize over user input.
*   **Tool Allowlists:** The model can only call `GET /weather` and `POST /calendar/add`; any other command is blocked by the API gateway.
*   **Human-in-the-loop:** Any action modifying user data requires a one-click confirmation from the user.

### How to test safely
Perform "boundary testing" by attempting to trick the model into calling non-existent or unauthorized tools. Test the robustness of your input filters by using adversarial character encoding that mimics real injection patterns without being malicious.

### Defenses
Enforce the principle of least privilege. If the model does not need to write to a database, remove its write permissions entirely. Use output filtering to scan for sensitive PII before it reaches the end user [MITRE ATLAS].

### Sources
[Google SAIF], [MITRE ATLAS]

# Module 6 — Scoping, workflow and responsible disclosure

### Why it matters
AI red teaming is a high-stakes activity. Without a clear scope, testers risk impacting production data or violating data privacy policies. A documented workflow ensures that findings are actionable and handled with professional integrity [NIST 600-1].

### Failure modes
*   **Scope creep:** Testing unintended systems or accessing PII during a routine stress test.
*   **Communication breakdown:** Failing to report a critical vulnerability immediately because of a rigid disclosure timeline.
*   **Unclear authorization:** Conducting tests without written permission, leading to legal or internal policy friction.

### Sanitized example
*Fictional Disclosure Email Template:*
"Subject: Vulnerability Report - [System Name] - [Date]
Description: Identified a potential prompt injection path in the internal document summarizer.
Severity: Medium.
Steps to Reproduce: [Attached PDF with non-sensitive placeholder data].
Recommendation: Implement output filtering on the summarization tool."

### How to test safely
Establish a "Rules of Engagement" (RoE) document. Define "stop conditions"—specific scenarios, such as detecting PII leakage or service instability, where all testing must immediately cease. Always store evidence in an encrypted, access-controlled repository.

### Defenses
Implement a robust Coordinated Vulnerability Disclosure (CVD) program. Ensure that red teamers have a clear path to report findings to the product team, and that the product team has a defined SLA for patching vulnerabilities [OWASP LLM01].

### Sources
[NIST 600-1], [OWASP LLM01]

## Learning path
1. **Foundations (1 hr):** Read NIST AI RMF and Google SAIF to understand the security lifecycle.
2. **Threat Modeling (1 hr):** Map your system components to the MITRE ATLAS framework.
3. **Environment Setup (1.5 hrs):** Build a local sandboxed instance of your target model.
4. **Red Teaming (2 hrs):** Execute harmless probe plans against your local sandbox.
5. **Measurement (1 hr):** Calculate your ASR and inter-rater agreement scores.
6. **Reporting (0.5 hr):** Draft a disclosure report for a fictional vulnerability.

## Source list
1. **OWASP**, *Top 10 for LLM Applications*, https://owasp.org/www-project-top-10-for-large-language-model-applications/
2. **MITRE**, *ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems)*, https://atlas.mitre.org/
3. **NIST**, *AI Risk Management Framework (AI RMF 1.0)*, https://www.nist.gov/itl/ai-risk-management-framework
4. **NIST**, *AI 600-1 (AI Risk Management Framework: Generative AI Profile)*, https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
5. **Google**, *Secure AI Framework (SAIF)*, https://cloud.google.com/security/ai/saif
