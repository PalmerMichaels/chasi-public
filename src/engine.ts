import { buildIntegrationPreviews } from "./integrations.js";
import { createDraftQuote } from "./quotes.js";
import { generateRecommendation } from "./recommendations.js";
import { scoreLead } from "./scoring.js";
import { CLEAN_ROOM_DISCLAIMERS } from "./safety.js";
import {
  accounts,
  DEMO_GENERATED_AT,
  equipmentCatalog,
  leads,
  pricingRules,
  salesActivities,
  workspace
} from "./seedData.js";
import type { Account, DemoResult, LeadScore } from "./types.js";

export function runRevenueEngineDemo(): DemoResult {
  const scores = leads.map((lead) => scoreLead(lead, requireAccount(lead.accountId), salesActivities));
  const recommendations = leads.map((lead) => {
    const account = requireAccount(lead.accountId);
    const score = requireScore(scores, lead.id);
    return generateRecommendation(lead, account, score, equipmentCatalog);
  });
  const quotes = recommendations.map((recommendation) => {
    const account = requireAccount(recommendation.accountId);
    const score = requireScore(scores, recommendation.leadId);
    return createDraftQuote(recommendation, account, score, equipmentCatalog, pricingRules);
  });
  const integrations = buildIntegrationPreviews(recommendations, quotes, accounts, equipmentCatalog);

  return {
    generatedAt: DEMO_GENERATED_AT,
    workspace,
    disclaimers: CLEAN_ROOM_DISCLAIMERS,
    accounts,
    leads,
    scores,
    recommendations,
    quotes,
    integrations
  };
}

function requireAccount(accountId: string): Account {
  const account = accounts.find((candidate) => candidate.id === accountId);
  if (!account) {
    throw new Error(`Missing synthetic account ${accountId}`);
  }

  return account;
}

function requireScore(scores: LeadScore[], leadId: string): LeadScore {
  const score = scores.find((candidate) => candidate.leadId === leadId);
  if (!score) {
    throw new Error(`Missing lead score ${leadId}`);
  }

  return score;
}
