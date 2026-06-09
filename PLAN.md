# Chasi Public Clean-Room Implementation Plan

## Scope

Build a runnable TypeScript clean-room demo for an AI revenue engine serving the equipment industry. The demo will use only synthetic equipment, account, lead, activity, and sales data.

## Product Workflow

1. Seed synthetic equipment inventory, customer accounts, leads, sales activities, and pricing rules.
2. Score and prioritize leads using transparent heuristic signals such as fleet age, utilization, service urgency, and relationship stage.
3. Generate account recommendations for replacement, rental, attachment, and service opportunities.
4. Build draft quotes with line items, discounts, taxes, confidence notes, and approval state.
5. Simulate human review and audit history for recommendations and quote approvals.
6. Mock CRM, ERP, and email integration payloads without real credentials, network calls, or external mutations.

## Deliverables

1. TypeScript CLI app that runs the revenue engine demo and prints a workflow summary.
2. Reusable domain modules for seed data, scoring, recommendations, quotes, and mocked integrations.
3. Validation tests or script that verifies deterministic scoring, quote totals, review states, mocked integration behavior, and clean-room disclaimers.
4. README with setup, run, validation instructions, and explicit clean-room/non-regulated disclaimers.

## Safety Constraints

1. Use synthetic data only.
2. Do not include real outreach, credentials, private customer data, financing, underwriting, transaction execution, CRM/ERP mutation, copied branding/assets, or unsupported revenue claims.
3. Make all integrations mocked and local-only.
4. Clearly label outputs as demo recommendations requiring human review.

## Verification

Run dependency installation if needed, then execute type checking, tests, and the demo CLI. Finish only after the worktree is clean and local `HEAD` matches `origin/main`.
