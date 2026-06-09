import type { Account, Equipment, IntegrationPreview, Quote, Recommendation } from "./types.js";

export function buildIntegrationPreviews(
  recommendations: Recommendation[],
  quotes: Quote[],
  accounts: Account[],
  catalog: Equipment[]
): IntegrationPreview[] {
  return [
    buildCrmPreview(recommendations, quotes, accounts),
    buildErpPreview(quotes, catalog),
    buildEmailPreview(recommendations, quotes, accounts)
  ];
}

function buildCrmPreview(recommendations: Recommendation[], quotes: Quote[], accounts: Account[]): IntegrationPreview {
  return {
    system: "mock-crm",
    action: "preview-opportunity-upsert",
    endpoint: "mock://crm/opportunities",
    dryRunOnly: true,
    authMode: "none",
    payloadSummary: `${recommendations.length} synthetic opportunity records prepared for local preview`,
    payload: recommendations.map((recommendation) => {
      const quote = requireQuote(quotes, recommendation.leadId);
      const account = requireAccount(accounts, recommendation.accountId);

      return {
        accountName: account.name,
        leadId: recommendation.leadId,
        opportunityType: recommendation.opportunityType,
        recommendationTitle: recommendation.title,
        quoteTotal: quote.total,
        reviewStatus: quote.status,
        dryRunOnly: true
      };
    })
  };
}

function buildErpPreview(quotes: Quote[], catalog: Equipment[]): IntegrationPreview {
  return {
    system: "mock-erp",
    action: "preview-availability-check",
    endpoint: "mock://erp/availability",
    dryRunOnly: true,
    authMode: "none",
    payloadSummary: `${quotes.length} quote availability checks prepared for local preview`,
    payload: quotes.map((quote) => ({
      quoteId: quote.id,
      status: quote.status,
      requestedItems: quote.lineItems
        .filter((item) => item.category !== "service")
        .map((item) => {
          const catalogItem = catalog.find((equipment) => equipment.name === item.description);
          return {
            description: item.description,
            requestedQuantity: item.quantity,
            syntheticInventoryQty: catalogItem?.inventoryQty ?? 0,
            leadTimeDays: catalogItem?.leadTimeDays ?? 0
          };
        }),
      dryRunOnly: true
    }))
  };
}

function buildEmailPreview(recommendations: Recommendation[], quotes: Quote[], accounts: Account[]): IntegrationPreview {
  return {
    system: "mock-email",
    action: "preview-draft-email",
    endpoint: "mock://email/drafts",
    dryRunOnly: true,
    authMode: "none",
    payloadSummary: `${quotes.length} unsent synthetic email drafts prepared for local preview`,
    payload: quotes.map((quote) => {
      const recommendation = requireRecommendation(recommendations, quote.recommendationId);
      const account = requireAccount(accounts, quote.accountId);

      return {
        to: account.syntheticContactEmail,
        subject: `Synthetic quote review for ${account.name}`,
        bodyPreview: [
          `This is a local clean-room demo draft for ${recommendation.title}.`,
          `Quote ${quote.id} totals ${formatCurrency(quote.total)} and is currently ${quote.status}.`,
          "No email is sent; human approval is required before real outreach."
        ].join(" "),
        sent: false,
        dryRunOnly: true
      };
    })
  };
}

function requireQuote(quotes: Quote[], leadId: string): Quote {
  const quote = quotes.find((candidate) => candidate.leadId === leadId);
  if (!quote) {
    throw new Error(`Missing quote for lead ${leadId}`);
  }

  return quote;
}

function requireAccount(accounts: Account[], accountId: string): Account {
  const account = accounts.find((candidate) => candidate.id === accountId);
  if (!account) {
    throw new Error(`Missing account ${accountId}`);
  }

  return account;
}

function requireRecommendation(recommendations: Recommendation[], recommendationId: string): Recommendation {
  const recommendation = recommendations.find((candidate) => candidate.id === recommendationId);
  if (!recommendation) {
    throw new Error(`Missing recommendation ${recommendationId}`);
  }

  return recommendation;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(value);
}
