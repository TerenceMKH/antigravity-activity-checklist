# Project direction review template

Use this template before a substantial project or feature, at an agreed milestone, or when
new evidence changes scope, architecture, cost, or delivery expectations. The purpose is to
decide what to do next, supported by evidence and a small, verifiable delivery plan.

## How to use

1. Read the applicable workspace, bucket, and repository instructions. Establish the trust
   zone and use the project's existing requirements, decisions, and plans as the baseline.
2. Choose **Start** for a new project or substantial feature, or **Milestone** for ongoing
   work. At a milestone, inspect what changed and revisit earlier decisions only when new
   evidence affects them. Routine fixes do not require this review.
3. Inspect relevant source, requirements, user feedback, tests, and operational evidence.
   Distinguish observed facts, inferences, and unknowns. Record the revision, date, or scope
   of evidence where freshness matters. Missing evidence is an investigation task, not a pass.
4. Work within an agreed time or usage budget. Without one, make one focused pass through
   the existing project evidence; identify targeted follow-up instead of expanding research
   indefinitely. Ask only questions whose answers would materially change the decision.
5. Complete the record below, keeping it to roughly one or two pages and at most three
   priority findings. Use `Not applicable: <reason>` where appropriate. State actual limits
   on verification; never imply that tests ran or user demand was validated without evidence.
6. Save the completed record as durable project knowledge under the target repository's
   existing review convention, or `docs/reviews/YYYY-MM-DD-<scope>.md` if none exists. Link
   relevant ADRs or plans instead of copying them. Exported reports, screenshots, logs, and
   other generated evidence follow the project's declared document or data hub paths.

This file is reusable workflow source in `workspace-config`, not an installed skill or a
scheduled job. A review recommends direction; it does not authorize implementation,
deployment, external messages, new service access, or changes to permissions. Honor existing
authorization without adding another approval step for already-authorized work.

## Reusable request

Use this request in the target project's session, with this template available:

```text
Review this project's direction using the project-direction-review template.
Mode: <Start or Milestone>
Scope or milestone: <the decision we need to make>
Constraints: <deadline, operating cost, compatibility, or other fixed limits>
Review budget: <optional time or usage limit>

Read the applicable instruction chain and existing project records first. Inspect relevant
evidence and save a concise review record in the repository. For Milestone mode, concentrate
on changes since the previous review. Identify the three most consequential findings,
recommend a direction, and propose the next verifiable slice of work. Continue independent
analysis while asking only material questions. Keep this task to review and documentation;
follow existing authorization if the session already includes implementation.
```

## Review record

Copy from this heading into the target project's review file and replace the placeholders.

### Context and recommendation

- **Project / workstream:** <name and scope>
- **Date / reviewer / decision owner:** <date, reviewer, accountable owner>
- **Mode / trigger:** <Start or Milestone; why now>
- **Baseline:** <requirements or plan; branch and commit; relevant uncommitted changes>
- **Previous review:** <link and date, or first review>
- **Decision required:** <one concrete question>
- **Recommendation:** <Continue / Adjust / Investigate / Pause this scope>
- **Reason:** <one or two sentences tied to the strongest evidence>
- **Decision status:** <proposed, or confirmed by whom and when>

Choose **Continue** when the current direction remains supported; **Adjust** when a bounded
change addresses the findings; **Investigate** when a decision-critical unknown needs a
specific experiment; **Pause this scope** when its expected value or feasibility is no
longer supported. Name the affected scope and any independent work that can continue.

### Evidence and changes

| Evidence | Source and revision or date | What it establishes | Limits or uncertainty |
| --- | --- | --- | --- |
| <observed fact, inference, or unknown> | <file, test result, feedback, metric, or primary source> | <specific claim> | <what remains unproven> |

For **Start**, state the user, problem, current workaround, smallest useful outcome, and
explicit exclusions. For **Milestone**, state what was delivered, what was actually verified,
new feedback or constraints, and which earlier assumptions changed. Avoid repeating the
project's history.

### Direction checks

Use **Supported / Concern / Unknown / Not applicable** for each assessment. Every Concern
or Unknown should identify its consequence and a proportionate next step.

| Area | Questions to resolve | Assessment and evidence |
| --- | --- | --- |
| Product value | Who needs the outcome? What evidence supports the problem and priority? What observable result defines success? | <assessment, evidence, implication> |
| Scope and sequence | What is essential for the next outcome? What can be deferred? Are dependencies and acceptance criteria explicit? | <assessment, evidence, implication> |
| Technical approach | Can existing components meet the need? Are data boundaries, failure modes, security, compatibility, and costly-to-reverse choices understood? | <assessment, evidence, implication> |
| Delivery feasibility | Is there a small end-to-end slice? Do available time, skills, dependencies, and operating costs support the plan? Label estimates and assumptions. | <assessment, evidence, implication> |
| Verification and operation | How will the real user flow and relevant failures be tested? Are release, rollback, recovery, monitoring, and ongoing ownership adequate for this stage? | <assessment, evidence, implication> |
| Skill or workflow fit | What specific gap could a skill address? Can an existing tool or skill cover it? Is any additional workflow proportionate? | <assessment, or no additional skill needed> |

### Priority findings and alternatives

Keep at most three findings, ordered by impact on the decision. For each, record:

- **Finding and consequence:** <what could change the outcome or next plan>
- **Evidence and confidence:** <source; observed fact or inference; remaining uncertainty>
- **Options:** <current approach and the smallest credible alternative; include deferral
  when useful, and compare effort, operating cost, reversibility, and risk>
- **Proposed response:** <specific action and why it is proportionate>
- **Owner and revisit trigger:** <accountable person; date, result, threshold, or dependency>

### Next delivery slice

- **Outcome:** <one user-visible or operational result>
- **Acceptance criteria:** <observable behavior and relevant failure cases>
- **Included / deferred:** <explicit scope boundary>
- **Dependencies and sequencing:** <what must happen first; what can proceed independently>
- **Effort or cost estimate:** <estimate, assumptions, and uncertainty; omit unsupported numbers>

| Action | Owner | Verification or decision evidence | Completion or revisit condition |
| --- | --- | --- | --- |
| <small, concrete step> | <owner> | <test, experiment, user feedback, or operational measurement> | <observable result or date> |

If the recommendation is **Investigate**, make the next slice a bounded experiment: state
the hypothesis, evidence to collect, budget or stop condition, and how each result changes
the decision. For **Pause this scope**, state what would justify resuming it.

### Skill assessment when relevant

Complete this section only when a concrete gap warrants evaluating a skill. A project
review does not require a fresh scan of the skill ecosystem.

- **Gap and candidate:** <specific need; skill name; publisher; canonical source link>
- **Version reviewed:** <release or commit and review date>
- **Existing coverage:** <available skills, repository practices, or simpler tools>
- **Expected benefit and cost:** <what should improve; setup, context, runtime, and upkeep>
- **Compatibility:** <agent and stack; helper scripts and dependencies; approval steps;
  delegation behavior; network access and data handling; output paths>
- **Assessment:** <use existing coverage / evaluate later / propose a limited trial / reject>
- **Trial and rollback:** <one representative task; observable quality, rework, interruptions,
  elapsed time, and measured usage when available; removal or disable path>

Inspect candidate instructions and referenced scripts before proposing a trial. Verify
time-sensitive technical claims against current primary documentation. Popularity helps
discovery but does not establish quality. Discovering a skill does not authorize installing
it, executing its helpers, changing global guidance, or sending project data to a service.

### Decision and next review

- **Decision:** <direction, scope, decision owner, and date; mark pending if unresolved>
- **Rationale and tradeoffs accepted:** <why; remaining risk and mitigation>
- **Material questions:** <only unresolved questions that could change the decision, with
  owner and a resolution condition; otherwise none>
- **Records to reconcile:** <specific plan, ADR, backlog, or PROJECT.md change, or none>
- **Next review trigger:** <milestone, meaningful evidence change, risk threshold, or date>
- **Resume point:** <first concrete next action and links needed to continue>

Update existing authoritative records when that is within the task's scope; otherwise
identify the exact follow-up. Record review recommendations separately from confirmed
decisions. A completed review does not require a new chat or another approval for work
already authorized.
