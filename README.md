# Equipment Revenue Engine Clean-Room Demo

This repository contains a runnable TypeScript CLI that demonstrates an AI-assisted revenue workflow for synthetic equipment sales data. It prioritizes leads, drafts account recommendations, builds reviewed quote previews, and generates mocked CRM, ERP, and email payloads.

## What It Demonstrates

1. Synthetic workspace, equipment catalog, accounts, leads, fleet details, activities, and pricing rules.
2. Deterministic lead scoring based on urgency, fleet age, service pressure, utilization, relationship stage, recency, and recent activity.
3. Recommendation generation for replacement, rental, attachment, and service-style opportunities.
4. Draft quote creation with line items, discount caps, freight, taxes, review status, and audit trail.
5. Mock CRM, ERP, and email integration previews using `mock://` endpoints only.
6. Validation tests for scoring, quote math, review workflows, mocked integrations, and clean-room disclaimers.

## Clean-Room And Safety Disclaimers

1. All data is synthetic and local to this repository.
2. The app does not use real customer data, private CRM data, private ERP data, copied branding, logos, real equipment vendor assets, or proprietary datasets.
3. Mock integrations are dry-run payload previews only. They do not use credentials, make network calls, send email, mutate CRM or ERP records, or execute transactions.
4. Quote drafts and recommendations are non-binding workflow examples requiring human review. They are not financing, underwriting, transaction execution, legal advice, or revenue guarantees.
5. This demo should not be connected to production systems without a separate security, privacy, compliance, and human-review implementation.

## Setup

```bash
npm install
```

## Run The Demo

```bash
npm run build
npm run demo
```

For structured output:

```bash
npm run demo:json
```

## Validate

```bash
npm run validate
```

`npm run validate` builds the TypeScript app, runs the Node test suite, and prints the CLI demo.

## Project Structure

```text
src/index.ts            CLI entry point
src/engine.ts           End-to-end workflow orchestration
src/seedData.ts         Synthetic accounts, leads, equipment, activities, and pricing rules
src/scoring.ts          Lead scoring heuristics
src/recommendations.ts  Recommendation generation and review status
src/quotes.ts           Quote math, audit trail, and review state
src/integrations.ts     Mock CRM, ERP, and email payload previews
src/validation.test.ts  Validation tests
```

## Example Output

```text
Equipment Revenue Engine Clean-Room Demo
Lead Prioritization:
- lead-900 / Harbor Ridge Builders Synthetic: score 100 (high), requested excavator, human review yes
Quote Drafts:
- quote-lead-900: $213,052.13 total, 5% discount, pending_sales_review
Mock Integration Previews:
- mock-crm: preview-opportunity-upsert at mock://crm/opportunities, dryRunOnly=true
```
