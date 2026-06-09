import assert from "node:assert/strict";
import test from "node:test";
import { runRevenueEngineDemo } from "./engine.js";

test("lead scoring is deterministic and review-aware", () => {
  const result = runRevenueEngineDemo();
  const urgentExcavatorLead = result.scores.find((score) => score.leadId === "lead-900");

  assert.ok(urgentExcavatorLead);
  assert.equal(urgentExcavatorLead.score, 100);
  assert.equal(urgentExcavatorLead.priority, "high");
  assert.equal(urgentExcavatorLead.humanReviewRequired, true);
  assert.ok(urgentExcavatorLead.factors.some((factor) => factor.label === "service pressure"));
});

test("quote math is reproducible and non-transactional", () => {
  const result = runRevenueEngineDemo();
  const quote = result.quotes.find((candidate) => candidate.id === "quote-lead-900");

  assert.ok(quote);
  assert.equal(quote.subtotal, 206400);
  assert.equal(quote.discountPercent, 0.05);
  assert.equal(quote.discountAmount, 9950);
  assert.equal(quote.freight, 2200);
  assert.equal(quote.tax, 14402.13);
  assert.equal(quote.total, 213052.13);
  assert.equal(quote.status, "pending_sales_review");
  assert.ok(quote.notes.join(" ").includes("Human approval required"));
});

test("review flow includes pending and mocked-sync-approved outcomes", () => {
  const result = runRevenueEngineDemo();
  const statuses = new Set(result.quotes.map((quote) => quote.status));

  assert.ok(statuses.has("pending_sales_review"));
  assert.ok(statuses.has("approved_for_mock_sync"));
  assert.ok(result.quotes.every((quote) => quote.auditTrail.length >= 2));
});

test("mock integrations are dry-run only and contain no secrets", () => {
  const result = runRevenueEngineDemo();

  assert.equal(result.integrations.length, 3);
  assert.ok(result.integrations.every((integration) => integration.dryRunOnly));
  assert.ok(result.integrations.every((integration) => integration.endpoint.startsWith("mock://")));
  assert.ok(result.integrations.every((integration) => integration.authMode === "none"));
  assert.doesNotMatch(JSON.stringify(result.integrations), /api[_-]?key|password|secret|bearer/i);
});

test("clean-room disclaimers are explicit", () => {
  const result = runRevenueEngineDemo();
  const disclaimerText = result.disclaimers.join(" ").toLowerCase();

  assert.match(disclaimerText, /synthetic/);
  assert.match(disclaimerText, /mock/);
  assert.match(disclaimerText, /no credentials/);
  assert.match(disclaimerText, /no copied branding/);
  assert.match(disclaimerText, /revenue guarantees/);
});
