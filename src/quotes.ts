import type { Account, Equipment, LeadScore, PricingRule, Quote, QuoteLineItem, Recommendation, ReviewStatus } from "./types.js";

const REVIEW_TIMESTAMP = "2026-06-09T12:05:00.000Z";
const DRAFT_TIMESTAMP = "2026-06-09T12:00:00.000Z";

export function createDraftQuote(
  recommendation: Recommendation,
  account: Account,
  score: LeadScore,
  catalog: Equipment[],
  pricingRules: PricingRule[]
): Quote {
  const primaryEquipment = requireCatalogItem(catalog, recommendation.equipmentId);
  const rule = requirePricingRule(pricingRules, primaryEquipment.category);
  const attachments = recommendation.attachmentIds.map((id) => requireCatalogItem(catalog, id));
  const lineItems: QuoteLineItem[] = [
    {
      description: primaryEquipment.name,
      quantity: 1,
      unitPrice: primaryEquipment.listPrice,
      category: primaryEquipment.category,
      discountEligible: true
    },
    ...attachments.map((attachment) => ({
      description: attachment.name,
      quantity: 1,
      unitPrice: attachment.listPrice,
      category: attachment.category,
      discountEligible: true
    })),
    {
      description: "Synthetic 12-month service review plan",
      quantity: 1,
      unitPrice: roundCurrency(primaryEquipment.listPrice * rule.servicePlanRate),
      category: "service",
      discountEligible: false
    }
  ];

  const subtotal = roundCurrency(sumLineItems(lineItems));
  const eligibleSubtotal = roundCurrency(sumLineItems(lineItems.filter((item) => item.discountEligible)));
  const discountPercent = Math.min(discountForPriority(score.priority), rule.maxDiscountPercent);
  const discountAmount = roundCurrency(eligibleSubtotal * discountPercent);
  const freight = rule.freightFlat;
  const tax = roundCurrency((subtotal - discountAmount + freight) * rule.taxRate);
  const total = roundCurrency(subtotal - discountAmount + freight + tax);
  const status: ReviewStatus = score.humanReviewRequired ? "pending_sales_review" : "approved_for_mock_sync";

  return {
    id: `quote-${recommendation.leadId}`,
    recommendationId: recommendation.id,
    accountId: account.id,
    leadId: recommendation.leadId,
    status,
    lineItems,
    subtotal,
    discountPercent,
    discountAmount,
    freight,
    tax,
    total,
    notes: [
      "Synthetic quote for workflow demonstration only.",
      "Human approval required before any real customer communication or system update.",
      account.riskFlags.length > 0 ? `Review flags: ${account.riskFlags.join("; ")}` : "No account review flags in synthetic data."
    ],
    auditTrail: [
      {
        at: DRAFT_TIMESTAMP,
        actor: "demo-revenue-agent",
        action: "draft_quote_created",
        notes: `Drafted from ${recommendation.id} with ${score.priority} lead priority.`
      },
      {
        at: REVIEW_TIMESTAMP,
        actor: status === "pending_sales_review" ? "synthetic-sales-review-queue" : "synthetic-sales-manager",
        action: status,
        notes: status === "pending_sales_review"
          ? "Queued because the score or account flags require human review."
          : "Approved for mocked sync only; no external systems are changed."
      }
    ]
  };
}

export function roundCurrency(value: number): number {
  return Math.round((value + 1e-9) * 100) / 100;
}

function requireCatalogItem(catalog: Equipment[], id: string): Equipment {
  const item = catalog.find((catalogItem) => catalogItem.id === id);
  if (!item) {
    throw new Error(`Missing synthetic catalog item ${id}`);
  }

  return item;
}

function requirePricingRule(pricingRules: PricingRule[], category: Equipment["category"]): PricingRule {
  const rule = pricingRules.find((pricingRule) => pricingRule.category === category);
  if (!rule) {
    throw new Error(`Missing pricing rule for ${category}`);
  }

  return rule;
}

function discountForPriority(priority: LeadScore["priority"]): number {
  if (priority === "high") {
    return 0.05;
  }

  if (priority === "medium") {
    return 0.025;
  }

  return 0.01;
}

function sumLineItems(lineItems: QuoteLineItem[]): number {
  return lineItems.reduce((total, item) => total + item.quantity * item.unitPrice, 0);
}
