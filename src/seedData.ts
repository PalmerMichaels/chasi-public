import type { Account, Equipment, Lead, PricingRule, SalesActivity, WorkspaceSummary } from "./types.js";

export const DEMO_GENERATED_AT = "2026-06-09T12:00:00.000Z";
export const CURRENT_YEAR = 2026;

export const workspace: WorkspaceSummary = {
  id: "ws-synthetic-equipment-revenue",
  name: "Synthetic Equipment Revenue Workspace",
  owner: "Clean-room demo operator",
  description: "Local-only workflow for prioritizing equipment leads, drafting recommendations, and previewing mocked CRM, ERP, and email payloads."
};

export const equipmentCatalog: Equipment[] = [
  {
    id: "eq-ex-220",
    name: "HX-220 Electric Excavator",
    category: "excavator",
    useCase: "mid-size site prep and trenching",
    listPrice: 185000,
    inventoryQty: 3,
    leadTimeDays: 14,
    compatibleAttachmentIds: ["att-grade-control", "att-trench-bucket"],
    cleanRoomAssetNote: "Original synthetic product name and attributes for demo use only."
  },
  {
    id: "eq-ld-80",
    name: "RL-80 Compact Loader",
    category: "loader",
    useCase: "urban material handling and compact job sites",
    listPrice: 76000,
    inventoryQty: 5,
    leadTimeDays: 7,
    compatibleAttachmentIds: ["att-snow-blade"],
    cleanRoomAssetNote: "Original synthetic product name and attributes for demo use only."
  },
  {
    id: "eq-th-45",
    name: "RT-45 Rental Telehandler",
    category: "telehandler",
    useCase: "rental yard lift coverage for seasonal demand",
    listPrice: 112000,
    inventoryQty: 1,
    leadTimeDays: 21,
    compatibleAttachmentIds: ["att-fork-positioner"],
    cleanRoomAssetNote: "Original synthetic product name and attributes for demo use only."
  },
  {
    id: "att-grade-control",
    name: "Grade Control Starter Attachment",
    category: "attachment",
    useCase: "synthetic precision grading bundle",
    listPrice: 14000,
    inventoryQty: 4,
    leadTimeDays: 5,
    compatibleAttachmentIds: [],
    cleanRoomAssetNote: "Original synthetic attachment for demo use only."
  },
  {
    id: "att-trench-bucket",
    name: "Trench Bucket Kit",
    category: "attachment",
    useCase: "synthetic trenching bundle",
    listPrice: 9200,
    inventoryQty: 6,
    leadTimeDays: 4,
    compatibleAttachmentIds: [],
    cleanRoomAssetNote: "Original synthetic attachment for demo use only."
  },
  {
    id: "att-snow-blade",
    name: "Snow Blade Package",
    category: "attachment",
    useCase: "synthetic municipal snow response bundle",
    listPrice: 7800,
    inventoryQty: 2,
    leadTimeDays: 8,
    compatibleAttachmentIds: [],
    cleanRoomAssetNote: "Original synthetic attachment for demo use only."
  },
  {
    id: "att-fork-positioner",
    name: "Fork Positioner Upgrade",
    category: "attachment",
    useCase: "synthetic telehandler productivity bundle",
    listPrice: 11600,
    inventoryQty: 1,
    leadTimeDays: 10,
    compatibleAttachmentIds: [],
    cleanRoomAssetNote: "Original synthetic attachment for demo use only."
  }
];

export const accounts: Account[] = [
  {
    id: "acct-100",
    name: "Harbor Ridge Builders Synthetic",
    segment: "construction",
    region: "Northwest demo territory",
    relationshipStage: "expansion",
    lastPurchaseMonthsAgo: 28,
    syntheticContactEmail: "buyer-acct-100@example.test",
    riskFlags: [],
    fleet: [
      {
        equipmentName: "Legacy 210 Excavator",
        category: "excavator",
        modelYear: 2015,
        operatingHours: 7800,
        serviceTickets90d: 5,
        utilizationPercent: 86
      },
      {
        equipmentName: "Compact Loader Alpha",
        category: "loader",
        modelYear: 2020,
        operatingHours: 2100,
        serviceTickets90d: 1,
        utilizationPercent: 63
      }
    ]
  },
  {
    id: "acct-200",
    name: "Prairie Utility Works Synthetic",
    segment: "municipal",
    region: "Central demo territory",
    relationshipStage: "active",
    lastPurchaseMonthsAgo: 16,
    syntheticContactEmail: "buyer-acct-200@example.test",
    riskFlags: ["manager review required for public-sector style account"],
    fleet: [
      {
        equipmentName: "Loader Fleet Beta",
        category: "loader",
        modelYear: 2018,
        operatingHours: 4200,
        serviceTickets90d: 3,
        utilizationPercent: 78
      },
      {
        equipmentName: "Lift Support Gamma",
        category: "telehandler",
        modelYear: 2017,
        operatingHours: 5600,
        serviceTickets90d: 2,
        utilizationPercent: 71
      }
    ]
  },
  {
    id: "acct-300",
    name: "Canyon Rental Yard Synthetic",
    segment: "rental",
    region: "Southwest demo territory",
    relationshipStage: "dormant",
    lastPurchaseMonthsAgo: 41,
    syntheticContactEmail: "buyer-acct-300@example.test",
    riskFlags: [],
    fleet: [
      {
        equipmentName: "Rental Telehandler Delta",
        category: "telehandler",
        modelYear: 2021,
        operatingHours: 3100,
        serviceTickets90d: 1,
        utilizationPercent: 91
      }
    ]
  }
];

export const leads: Lead[] = [
  {
    id: "lead-900",
    accountId: "acct-100",
    source: "mock-crm inbound form",
    requestedCategory: "excavator",
    urgency: "high",
    createdDaysAgo: 3,
    notes: "Synthetic account asked about replacing aging excavation capacity before a demo project starts."
  },
  {
    id: "lead-901",
    accountId: "acct-200",
    source: "mock-email reply",
    requestedCategory: "loader",
    urgency: "medium",
    createdDaysAgo: 12,
    notes: "Synthetic public-sector style buyer requested a loader package and attachment comparison."
  },
  {
    id: "lead-902",
    accountId: "acct-300",
    source: "mock-webinar attendance",
    requestedCategory: "telehandler",
    urgency: "medium",
    createdDaysAgo: 27,
    notes: "Synthetic rental operator is exploring seasonal lift demand without committing to a purchase."
  }
];

export const salesActivities: SalesActivity[] = [
  {
    accountId: "acct-100",
    kind: "mock-discovery-call",
    daysAgo: 5,
    summary: "Synthetic buyer confirmed high utilization and service delays on excavation fleet.",
    sentiment: "positive"
  },
  {
    accountId: "acct-200",
    kind: "mock-demo-meeting",
    daysAgo: 18,
    summary: "Synthetic stakeholder asked for a reviewed quote and implementation checklist.",
    sentiment: "positive"
  },
  {
    accountId: "acct-300",
    kind: "mock-newsletter-click",
    daysAgo: 46,
    summary: "Synthetic contact clicked a seasonal rental capacity article.",
    sentiment: "neutral"
  }
];

export const pricingRules: PricingRule[] = [
  {
    category: "excavator",
    maxDiscountPercent: 0.08,
    taxRate: 0.0725,
    freightFlat: 2200,
    servicePlanRate: 0.04
  },
  {
    category: "loader",
    maxDiscountPercent: 0.075,
    taxRate: 0.068,
    freightFlat: 950,
    servicePlanRate: 0.035
  },
  {
    category: "telehandler",
    maxDiscountPercent: 0.06,
    taxRate: 0.07,
    freightFlat: 1600,
    servicePlanRate: 0.038
  },
  {
    category: "attachment",
    maxDiscountPercent: 0.04,
    taxRate: 0.068,
    freightFlat: 250,
    servicePlanRate: 0
  },
  {
    category: "service",
    maxDiscountPercent: 0,
    taxRate: 0,
    freightFlat: 0,
    servicePlanRate: 0
  }
];
