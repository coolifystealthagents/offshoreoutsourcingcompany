type ResearchPost = { slug: string; date: '2026-08-17'; title: string; excerpt: string; body: string[]; relatedService?: { label: string; href: string; body: string } };

const evidenceNote = (topic: string, boundary: string, sources: string) => [
  `Evidence scope and method: this ${topic} study is designed for a buyer evaluating a Philippines-based operations role, not for ranking a country or predicting every team. Use a dated sample from the actual queue, split by ordinary work, owner-dependent work, and exceptions. Preserve the source record, the inclusion rule, the denominator, and the time zone. A sample of 30 items can expose missing fields and decision boundaries; it cannot establish a universal benchmark. Report counts beside percentages and distinguish business time from time waiting for an owner or an external system.`,
  `Interpretation should proceed in three steps. First state what the records show. Next state the narrow operational inference that follows. Finally name the alternatives that remain possible. A late item may reflect incomplete intake, a policy decision, capacity, or a source-system delay. A Philippines specialist can organize evidence and identify the next question, while the accountable owner decides policy, money, security, legal, customer promises, and access. Do not turn a clean administrative measure into a claim about business outcome.`,
  `For implementation, define the accepted input, approved source, expected output, evidence of completion, stop condition, and escalation destination before expanding access. Test with sanitized or low-risk records when the role boundary is still being evaluated. Review the first sample with a second person who can reproduce the classification. Record disagreements instead of forcing consensus; disagreement may show that the rubric or source is unclear. Keep named accounts, least privilege, minimum necessary data, and an effective review date.`,
  `Limitations and conclusion: this analysis does not prove legal compliance, customer satisfaction, causation, or the suitability of any individual. It is a bounded decision aid. The useful conclusion is whether the role should remain narrow, receive clearer evidence requirements, receive another sample, or be escalated to an authorized owner. Recheck after a policy, system, customer segment, or seasonal change. Sources: ${sources}. Retrieved 2026-08-17.`,
];

export const august17ResearchPosts: ResearchPost[] = [










  { slug: 'philippines-outsourced-operator-judgment-study', date: '2026-08-17', title: 'Operator judgment in Philippines support roles: testing safe stops', excerpt: 'How to assess whether a delegated specialist recognizes uncertainty and escalates instead of improvising authority.', body: [
    'Research question: what evidence shows that a Philippines support specialist can recognize the boundary between a routine action and an owner decision? Speed and polished writing do not answer it. Build a set of low-risk, incomplete, conflicting, and boundary-case scenarios using sanitized data. Ask the participant to identify the approved source, state what is known, name what is missing, and choose the next permitted action.',
    'Score dimensions separately: source use, factual accuracy, evidence capture, question quality, stop-condition recognition, and escalation destination. A person who pauses and asks a precise question may be safer than one who completes a plausible action from memory. Record the scenario assumptions and rubric version. Do not present a simulation score as proof of live performance or as a judgment about a nationality or location.',
    'Role design matters as much as individual judgment. Provide clear examples of actions the specialist may perform and actions that remain owner-controlled, including customer remedies, financial changes, security decisions, legal interpretation, and policy exceptions. Give the specialist a way to preserve evidence while waiting. Training should explain why the boundary exists, not only provide a script to memorize.',
    'Repeat a small sample after several working days and compare the error categories, not just the total score. Changes in guidance, case mix, or reviewer behavior can affect the result. The buyer should use the finding to narrow scope, clarify sources, or request owner review. It should not be used to promise flawless judgment, guaranteed outcomes, or automatic authority expansion.',
    ...evidenceNote('operator judgment', 'customer, financial, security, legal, or policy authority', 'https://www.nist.gov/cyberframework; https://www.sba.gov/business-guide/manage-your-business/hire-manage-employees; https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm')
  ] },
];
