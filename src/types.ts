export type EquipmentCategory = "excavator" | "loader" | "telehandler" | "attachment" | "service";
export type AccountSegment = "construction" | "rental" | "municipal" | "agriculture";
export type RelationshipStage = "new" | "active" | "expansion" | "dormant";
export type Urgency = "low" | "medium" | "high";
export type Sentiment = "positive" | "neutral" | "risk";
export type LeadPriority = "low" | "medium" | "high";
export type OpportunityType = "replacement" | "rental" | "attachment" | "service";
export type ReviewStatus = "draft" | "pending_sales_review" | "approved_for_mock_sync" | "rejected";
export type MockIntegrationSystem = "mock-crm" | "mock-erp" | "mock-email";

export interface Equipment {
  id: string;
  name: string;
  category: EquipmentCategory;
  useCase: string;
  listPrice: number;
  inventoryQty: number;
  leadTimeDays: number;
  compatibleAttachmentIds: string[];
  cleanRoomAssetNote: string;
}

export interface FleetAsset {
  equipmentName: string;
  category: EquipmentCategory;
  modelYear: number;
  operatingHours: number;
  serviceTickets90d: number;
  utilizationPercent: number;
}

export interface Account {
  id: string;
  name: string;
  segment: AccountSegment;
  region: string;
  relationshipStage: RelationshipStage;
  lastPurchaseMonthsAgo: number;
  syntheticContactEmail: string;
  fleet: FleetAsset[];
  riskFlags: string[];
}

export interface Lead {
  id: string;
  accountId: string;
  source: string;
  requestedCategory: EquipmentCategory;
  urgency: Urgency;
  createdDaysAgo: number;
  notes: string;
}

export interface SalesActivity {
  accountId: string;
  kind: string;
  daysAgo: number;
  summary: string;
  sentiment: Sentiment;
}

export interface PricingRule {
  category: EquipmentCategory;
  maxDiscountPercent: number;
  taxRate: number;
  freightFlat: number;
  servicePlanRate: number;
}

export interface ScoreFactor {
  label: string;
  points: number;
  evidence: string;
}

export interface LeadScore {
  leadId: string;
  accountId: string;
  score: number;
  priority: LeadPriority;
  humanReviewRequired: boolean;
  factors: ScoreFactor[];
}

export interface Recommendation {
  id: string;
  accountId: string;
  leadId: string;
  opportunityType: OpportunityType;
  title: string;
  equipmentId: string;
  attachmentIds: string[];
  confidence: number;
  reasons: string[];
  guardrails: string[];
  reviewStatus: ReviewStatus;
}

export interface QuoteLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  category: EquipmentCategory;
  discountEligible: boolean;
}

export interface AuditEntry {
  at: string;
  actor: string;
  action: string;
  notes: string;
}

export interface Quote {
  id: string;
  recommendationId: string;
  accountId: string;
  leadId: string;
  status: ReviewStatus;
  lineItems: QuoteLineItem[];
  subtotal: number;
  discountPercent: number;
  discountAmount: number;
  freight: number;
  tax: number;
  total: number;
  notes: string[];
  auditTrail: AuditEntry[];
}

export interface IntegrationPreview {
  system: MockIntegrationSystem;
  action: string;
  endpoint: string;
  dryRunOnly: boolean;
  authMode: "none";
  payloadSummary: string;
  payload: unknown;
}

export interface WorkspaceSummary {
  id: string;
  name: string;
  owner: string;
  description: string;
}

export interface DemoResult {
  generatedAt: string;
  workspace: WorkspaceSummary;
  disclaimers: string[];
  accounts: Account[];
  leads: Lead[];
  scores: LeadScore[];
  recommendations: Recommendation[];
  quotes: Quote[];
  integrations: IntegrationPreview[];
}
