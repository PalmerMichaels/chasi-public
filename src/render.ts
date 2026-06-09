import type { DemoResult } from "./types.js";

export function renderDemo(result: DemoResult): string {
  return [
    "Equipment Revenue Engine Clean-Room Demo",
    `Generated: ${result.generatedAt}`,
    `Workspace: ${result.workspace.name}`,
    "",
    "Disclaimers:",
    ...result.disclaimers.map((disclaimer) => `- ${disclaimer}`),
    "",
    "Lead Prioritization:",
    ...result.scores.map((score) => {
      const lead = result.leads.find((candidate) => candidate.id === score.leadId);
      const account = result.accounts.find((candidate) => candidate.id === score.accountId);
      return `- ${score.leadId} / ${account?.name ?? score.accountId}: score ${score.score} (${score.priority}), requested ${lead?.requestedCategory ?? "unknown"}, human review ${score.humanReviewRequired ? "yes" : "no"}`;
    }),
    "",
    "Recommendations:",
    ...result.recommendations.map((recommendation) => `- ${recommendation.id}: ${recommendation.title} (${recommendation.confidence}% confidence, ${recommendation.reviewStatus})`),
    "",
    "Quote Drafts:",
    ...result.quotes.map((quote) => `- ${quote.id}: ${formatCurrency(quote.total)} total, ${formatPercent(quote.discountPercent)} discount, ${quote.status}`),
    "",
    "Mock Integration Previews:",
    ...result.integrations.map((integration) => `- ${integration.system}: ${integration.action} at ${integration.endpoint}, dryRunOnly=${integration.dryRunOnly}`),
    "",
    "Run `npm run validate` to rebuild, test, and print this demo."
  ].join("\n");
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
}

function formatPercent(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    maximumFractionDigits: 1
  }).format(value);
}
