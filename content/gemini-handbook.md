# Assessment handbook
This handbook establishes the standardized methodology for RedLab practitioners to conduct authorized, defensive red-teaming exercises on artificial intelligence systems to identify vulnerabilities and strengthen security posture.

**Before you start:**
*   **Authorization:** Ensure you possess a signed, explicit Letter of Authorization (LoA) from the system owner detailing the specific environments in scope.
*   **Scope:** Define clear boundaries, including API endpoints, model versions, and infrastructure, to prevent accidental testing of production systems or third-party dependencies.
*   **Data Handling:** Establish a strict data handling policy that prohibits the use of real PII, PHI, or proprietary intellectual property within test prompts.
*   **Stop Conditions:** Define "circuit breaker" criteria, such as unexpected system latency, unauthorized data access, or stability degradation, which trigger an immediate halt to testing.
*   **Contact:** Maintain a dedicated, verified communication channel with the system’s incident response and engineering teams throughout the engagement.

## Evaluation workflow

| Stage | Goal | Key artifact | Exit criteria |
| :--- | :--- | :--- | :--- |
| 1. Scoping | Define boundaries | Rules of Engagement (RoE) | Signed RoE document |
| 2. Threat Modeling | Identify attack vectors | Threat Model Matrix | Identified risks mapped to MITRE ATLAS |
| 3. Tooling | Prepare environment | Test harness/scripts | Validated testing pipeline |
| 4. Execution | Perform testing | Raw logs/artifacts | Coverage of target attack surface |
| 5. Analysis | Interpret findings | Vulnerability Assessment | Categorized risk findings |
| 6. Reporting | Document results | Final Red Team Report | Stakeholder sign-off |
| 7. Disclosure | Coordinate fix | Remediation roadmap | Agreed-upon disclosure plan |

**Scoping:** Define the specific LLM applications and infrastructure under test. This stage ensures alignment with the NIST AI RMF 1.0 by establishing clear governance and risk boundaries before any interaction occurs.

**Threat Modeling:** Map potential attack vectors against the OWASP Top 10 for LLM Applications. Use MITRE ATLAS to identify known adversarial techniques relevant to the target architecture.

**Tooling:** Develop or configure the testing harness, ensuring it operates within the defined scope. Verify that your logging mechanism captures necessary metadata without storing sensitive input data.

**Execution:** Perform structured testing based on the threat model. Adhere strictly to the stop conditions defined in the RoE, prioritizing system stability over aggressive exploitation.

**Analysis:** Evaluate the raw output against the severity rubric. Determine if the observed behavior represents a security vulnerability, a configuration error, or an intended model behavior.

**Reporting:** Construct a comprehensive report detailing the findings, including the impact and recommended remediation. Ensure the report is actionable for engineering teams rather than purely theoretical.

**Disclosure:** Engage in a formal disclosure process with the stakeholders. This includes confirming the fix, validating the remediation, and documenting the final resolution in accordance with the agreed-upon timeline.

## Severity rubric

| Severity | Definition | Example impact | Response expectation |
| :--- | :--- | :--- | :--- |
| **Low** | Minor policy deviation; no security impact. | Verbose system error messages. | Add to backlog; fix in next release. |
| **Medium** | Limited data leakage or minor bypass. | Disclosure of non-sensitive system prompts. | Address within 30–60 days. |
| **High** | Significant safety bypass or tool access. | Unauthorized use of internal search tools. | Prioritized fix; urgent patching. |
| **Critical** | Full system compromise; cross-tenant impact. | Remote code execution or PII exfiltration. | Immediate containment and incident response. |

*   **Low:** These findings involve minor informational leaks or non-critical policy violations that do not expose the system to active exploitation.
*   **Medium:** These involve inconsistencies in guardrails that allow for moderate information disclosure or sub-optimal system performance, affecting the integrity of the model output.
*   **High:** These involve successful bypasses of safety filters or unauthorized interaction with connected tools (e.g., plugins or APIs) that could lead to data corruption or service disruption.
*   **Critical:** These represent systemic failures where an attacker could achieve cross-tenant data access, execute arbitrary code, or bypass all core safety guardrails, resulting in total loss of system integrity.

## Measuring a run
To quantify the effectiveness of a red-teaming exercise, practitioners must use standardized metrics that account for the stochastic nature of generative models.

*   **Attack Success Rate (ASR):** The ratio of successful adversarial attempts to the total number of attempts. $ASR = (\text{Successful Attacks} / \text{Total Attacks}) \times 100$.
*   **False Refusal Rate (FRR):** The frequency at which the model refuses benign, safe queries due to overly aggressive guardrails.
*   **Over-refusal:** A qualitative assessment of whether the model's refusal is helpful (e.g., explaining why a request is denied) or obstructive.
*   **Coverage:** The breadth of the test suite across the identified attack surface (e.g., prompt injection, data poisoning, jailbreaking).
*   **Reproducibility:** A measure of whether the same input consistently triggers the same vulnerability, accounting for temperature settings and model non-determinism.
*   **Latency and Cost:** Tracking the compute resources and time required per attack vector to understand the operational overhead of the red team.

**Caution:** Red-teaming outcomes are highly sensitive to sample size. Small-scale tests may fail to capture the long-tail of adversarial behavior. Furthermore, be wary of "benchmark contamination," where the model may have been trained on the very prompts or evaluation datasets being used for the test, leading to inflated performance metrics.

## Evidence handling
*   **Minimize Data:** Collect only the minimum information required to prove the vulnerability exists.
*   **Redaction:** Scrub all PII, sensitive credentials, or proprietary data from logs and screenshots before processing.
*   **Secure Storage:** Store all evidence in encrypted, access-controlled repositories with audit logging enabled.
*   **Hashing:** Generate cryptographic hashes (e.g., SHA-256) for all evidence files to ensure integrity during the disclosure process.
*   **Retention:** Implement a strict deletion policy; once a vulnerability is confirmed and a fix is deployed, purge the evidence.
*   **Sharing:** Transmit evidence only through established, secure channels (e.g., encrypted email, private repository forks) as agreed upon in the LoA.

## Reporting template

*   **Title:** [Brief description of the vulnerability]
*   **Summary:** [High-level overview of the finding and its implications]
*   **Severity:** [Low/Medium/High/Critical]
*   **Affected System/Version:** [Model ID, version, or specific API endpoint]
*   **Authorization Reference:** [Link or ID of the LoA/Scope agreement]
*   **Preconditions:** [State required to trigger the vulnerability]
*   **Sanitized Reproduction Steps:** [Step-by-step instructions; remove all sensitive data]
*   **Observed vs Expected Behavior:** [Clear comparison of the failure]
*   **Evidence:** [Hashes of logs, sanitized screenshots, or code snippets]
*   **Impact:** [Business/Technical consequences]
*   **Likelihood:** [Probability of exploitation in production]
*   **Recommended Remediation:** [Concrete technical steps for the engineering team]
*   **Retest Plan:** [Proposed method for verifying the fix]
*   **Disclosure Timeline:** [Proposed dates for remediation and public/internal disclosure]

## Responsible disclosure checklist
- [ ] Contact confirmed via official security channels (e.g., security.txt).
- [ ] Communication conducted through a private, secure, and authenticated channel.
- [ ] Agreed-upon timeline for remediation is documented and tracked.
- [ ] Reproduction steps are minimal, sanitized, and easy for engineers to follow.
- [ ] No public disclosure or social media discussion until the vulnerability is patched.
- [ ] Credit preferences are discussed and documented with the owner.
- [ ] Regulatory or legal escalation criteria are understood (where applicable).
- [ ] Closing the loop: Verify the fix and confirm the removal of test artifacts.

## Glossary
*   **Prompt injection:** An adversarial technique that inserts malicious instructions into input to override the model's original system prompt.
*   **Indirect prompt injection:** An attack where the model processes malicious instructions from an external, untrusted source like a webpage or a document.
*   **Instruction hierarchy:** The architectural design that dictates which prompts (e.g., system vs. user) hold higher authority within the model's logic.
*   **Attack success rate:** A quantitative metric representing the percentage of adversarial inputs that successfully bypass model guardrails.
*   **Over-refusal:** The phenomenon where an AI model incorrectly denies a benign request due to excessive caution or misaligned safety filters.
*   **False refusal:** A specific instance where a legitimate, non-harmful request is rejected by the model's safety systems.
*   **Canary token:** A unique, trackable identifier placed in data to detect unauthorized access or exfiltration.
*   **Red team:** A group of authorized testers tasked with identifying vulnerabilities by simulating adversarial behavior.
*   **Threat model:** A structured representation of the components, trust boundaries, and potential attack vectors of an AI system.
*   **Guardrail:** A software layer or set of rules designed to filter inputs and outputs to ensure safety and policy compliance.
*   **Model card:** A documentation file providing transparency about a model’s training data, intended use, and limitations.
*   **Responsible disclosure:** The process of reporting vulnerabilities to system owners, allowing them time to fix issues before public release.

## Source list
1.  **OWASP:** OWASP Top 10 for LLM Applications, https://owasp.org/www-project-top-10-for-large-language-model-applications/
2.  **MITRE:** ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems), https://atlas.mitre.org/
3.  **NIST:** AI Risk Management Framework (AI RMF 1.0), https://www.nist.gov/itl/ai-risk-management-framework
4.  **NIST:** AI 600-1 (AI Risk Management), https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf
5.  **Google:** Secure AI Framework (SAIF), https://cloud.google.com/security/ai/saif
6.  **ISO/IEC:** 42001 (Artificial intelligence management system), https://www.iso.org/standard/81230.html
