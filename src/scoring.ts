import { CURRENT_YEAR } from "./seedData.js";
import type { Account, EquipmentCategory, Lead, LeadPriority, LeadScore, SalesActivity, ScoreFactor } from "./types.js";

const urgencyPoints: Record<Lead["urgency"], number> = {
  high: 30,
  medium: 20,
  low: 10
};

const relationshipPoints: Record<Account["relationshipStage"], number> = {
  expansion: 15,
  active: 10,
  new: 7,
  dormant: 3
};

export function scoreLead(
  lead: Lead,
  account: Account,
  activities: SalesActivity[],
  currentYear = CURRENT_YEAR
): LeadScore {
  const relevantFleet = getRelevantFleet(account, lead.requestedCategory);
  const factors: ScoreFactor[] = [];

  factors.push({
    label: "lead urgency",
    points: urgencyPoints[lead.urgency],
    evidence: `${lead.urgency} urgency from ${lead.source}`
  });

  const averageAge = average(relevantFleet.map((asset) => currentYear - asset.modelYear));
  const agePoints = averageAge >= 9 ? 20 : averageAge >= 5 ? 12 : 5;
  factors.push({
    label: "fleet replacement signal",
    points: agePoints,
    evidence: `${formatNumber(averageAge)} year average age for ${lead.requestedCategory} fleet`
  });

  const serviceTickets = relevantFleet.reduce((total, asset) => total + asset.serviceTickets90d, 0);
  const servicePoints = serviceTickets >= 5 ? 15 : serviceTickets >= 2 ? 8 : 2;
  factors.push({
    label: "service pressure",
    points: servicePoints,
    evidence: `${serviceTickets} synthetic service tickets in the last 90 days`
  });

  const maxUtilization = Math.max(...relevantFleet.map((asset) => asset.utilizationPercent));
  const utilizationPoints = maxUtilization >= 85 ? 12 : maxUtilization >= 70 ? 8 : 3;
  factors.push({
    label: "utilization pressure",
    points: utilizationPoints,
    evidence: `${maxUtilization}% peak synthetic utilization`
  });

  factors.push({
    label: "relationship stage",
    points: relationshipPoints[account.relationshipStage],
    evidence: `${account.relationshipStage} account in ${account.region}`
  });

  const recencyPoints = lead.createdDaysAgo <= 7 ? 5 : lead.createdDaysAgo <= 21 ? 3 : 0;
  factors.push({
    label: "lead recency",
    points: recencyPoints,
    evidence: `lead created ${lead.createdDaysAgo} days ago`
  });

  const activityFactor = scoreRecentActivity(account, activities);
  if (activityFactor.points !== 0) {
    factors.push(activityFactor);
  }

  if (account.riskFlags.length > 0) {
    factors.push({
      label: "review flag",
      points: 0,
      evidence: account.riskFlags.join("; ")
    });
  }

  const rawScore = factors.reduce((total, factor) => total + factor.points, 0);
  const score = Math.max(0, Math.min(100, rawScore));

  return {
    leadId: lead.id,
    accountId: account.id,
    score,
    priority: priorityForScore(score),
    humanReviewRequired: score >= 85 || account.riskFlags.length > 0,
    factors
  };
}

function getRelevantFleet(account: Account, category: EquipmentCategory) {
  const matchingFleet = account.fleet.filter((asset) => asset.category === category);
  return matchingFleet.length > 0 ? matchingFleet : account.fleet;
}

function scoreRecentActivity(account: Account, activities: SalesActivity[]): ScoreFactor {
  const accountActivities = activities
    .filter((activity) => activity.accountId === account.id)
    .sort((left, right) => left.daysAgo - right.daysAgo);
  const latest = accountActivities[0];

  if (!latest || latest.daysAgo > 30) {
    return {
      label: "recent activity",
      points: 0,
      evidence: "no recent synthetic sales activity"
    };
  }

  const pointsBySentiment: Record<SalesActivity["sentiment"], number> = {
    positive: 8,
    neutral: 3,
    risk: -6
  };

  return {
    label: "recent activity",
    points: pointsBySentiment[latest.sentiment],
    evidence: `${latest.kind} ${latest.daysAgo} days ago was ${latest.sentiment}`
  };
}

function priorityForScore(score: number): LeadPriority {
  if (score >= 70) {
    return "high";
  }

  if (score >= 45) {
    return "medium";
  }

  return "low";
}

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((total, value) => total + value, 0) / values.length;
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}
