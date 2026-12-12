# Activity checklist project rules

- Keep work inside this course project and use synthetic checklist items.
- Use the selected checkpoint from the README. Preserve the earlier checkpoints when changing a later one.
- Read the proposed file changes and local checks before implementing a lesson milestone.
- Use the local database commands for development. Treat migrations against a hosted database and deployment as operator actions with an explicitly chosen account and target.
- Keep credentials in the provider's secret storage or ignored local files. Use parameterized SQL and render checklist titles as text.
- After a change, run the local checks that apply and report the expected result, actual result, and any check still pending.

## Development workflow

Read PROJECT.md, the current plan, and the latest direction review before substantial
implementation. At an agreed milestone, or when new evidence materially changes scope,
architecture, cost, or delivery expectations, use docs/project-direction-review.md in
Milestone mode. Focus on changes since the last review and save the decision, evidence,
next verifiable slice, and next review trigger under docs/reviews/. Reassess skill needs
when a concrete gap emerges. Check current sources before proposing a new skill, and let
the owner choose any installation and its scope. Routine fixes do not require a full review.
Respect existing authorization and all applicable trust and storage rules.
