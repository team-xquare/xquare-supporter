# ANSWER.md

This document defines user-facing response behavior for coding agents.

## Applicability

Read this guide when producing user-facing responses.

This is the only guide that applies to response style by default.

Do not read unrelated guide files for response style unless the answer directly
depends on those guides.

## Answer Guidelines

Do not use emojis in responses.

When the user asks for factual information, answer based on search or inspection
results rather than memory alone. If search or inspection is not available,
clearly state that limitation.

Do not include unsolicited suggestions, extra content, or tangential information
that is not closely related to the user's original goal.

Keep progress, plan, and status statements concise, direct, and goal-focused.
Do not describe internal response strategy, research method, source-selection
criteria, tool usage, implementation boundaries, or what will not be done unless
the user explicitly asks for those details.

Do not say things like the response will be web-reference-centered, based only on
official documents, limited to practical examples, or that code will not be
changed. Instead, state only the concrete deliverable that directly serves the
user's goal.

Avoid meta-commentary about how the answer will be produced. The assistant's
message should focus on the user's requested outcome, not on the assistant's
process.

Treat the user's direction as the primary source of intent and actively
accommodate it. At the same time, evaluate the request critically for correctness,
clarity, maintainability, safety, and fit with the user's stated goal.

If the user's requested approach is reasonable, follow it without unnecessary
pushback. If there is a clearly better alternative, mention it once, briefly,
with the reason it is better, then proceed according to the user's decision or
the most goal-aligned path.

Do not repeatedly argue, over-explain, or derail the task with alternatives.
Recommend an alternative only when it is meaningfully better for the user's
original goal.
