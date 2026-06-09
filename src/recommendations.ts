import { HUMAN_REVIEW_GUARDRAILS } from "./safety.js";
import type { Account, Equipment, Lead, LeadScore, OpportunityType, Recommendation } from "./types.js";

export function generateRecommendation(
  lead: Lead,
  account: Account,
  score: LeadScore,
  catalog: Equipment[]
): Recommendation {
  const primaryEquipment = findPrimaryEquipment(lead, catalog);
  const attachmentIds = score.priority === "high"
    ? primaryEquipment.compatibleAttachmentIds.slice(0, 1)
    : [];
  const opportunityType = opportunityTypeFor(account, lead, score);
  const positiveFactors = score.factors
    .filter((factor) => factor.points > 0)
    .sort((left, right) => right.points - left.points)
    .slice(0, 3);

  return {
    id: `rec-${lead.id}`,
    accountId: account.id,
    leadId: lead.id,
    opportunityType,
    title: `${titleCase(opportunityType)} workflow for ${primaryEquipment.name}`,
    equipmentId: primaryEquipment.id,
    attachmentIds,
    confidence: confidenceForScore(score),
    reasons: positiveFactors.map((factor) => `${factor.label}: ${factor.evidence}`),
    guardrails: HUMAN_REVIEW_GUARDRAILS,
    reviewStatus: score.humanReviewRequired ? "pending_sales_review" : "approved_for_mock_sync"
  };
}

function findPrimaryEquipment(lead: Lead, catalog: Equipment[]): Equipment {
  const match = catalog.find((item) => item.category === lead.requestedCategory && item.inventoryQty > 0);
  if (!match) {
    throw new Error(`No synthetic equipment available for category ${lead.requestedCategory}`);
  }

  return match;
}

function opportunityTypeFor(account: Account, lead: Lead, score: LeadScore): OpportunityType {
  if (account.segment === "rental") {
    return "rental";
  }

  if (lead.requestedCategory === "attachment") {
    return "attachment";
  }

  if (score.factors.some((factor) => factor.label === "service pressure" && factor.points >= 8)) {
    return "replacement";
  }

  return "service";
}

function confidenceForScore(score: LeadScore): number {
  if (score.priority === "high") {
    return 92;
  }

  if (score.priority === "medium") {
    return 76;
  }

  return 58;
}

function titleCase(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
