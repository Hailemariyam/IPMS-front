// Centralized permission registry. Add new permissions here as the system grows.
// Permission strings follow `<domain>.<action>` convention.

export const PERMISSIONS = {
  // Admin / system
  SYSTEM_ADMIN: "system.admin",
  USERS_MANAGE: "users.manage",

  // Finance
  FINANCE_VIEW: "finance.view",
  FINANCE_REFUND_APPROVE: "finance.refund.approve",
  FINANCE_EXPORT: "finance.export",
  FINANCE_RECONCILE: "finance.reconcile",
  FINANCE_SETTLEMENT_MANAGE: "finance.settlement.manage",
  FINANCE_INVOICE_MANAGE: "finance.invoice.manage",
  FINANCE_TAX_VIEW: "finance.tax.view",
  FINANCE_ADJUST: "finance.adjust",

  // Ticketing
  TICKETING_VIEW: "ticketing.view",
  TICKETING_BOOK: "ticketing.book",
  TICKETING_CANCEL: "ticketing.cancel",

  // Operations
  OPS_VIEW: "operations.view",
  OPS_SCHEDULE_EDIT: "operations.schedule.edit",

  // Boarding
  BOARDING_VALIDATE: "boarding.validate",

  // Passengers / CRM
  PASSENGERS_VIEW: "passengers.view",
  CRM_VIEW: "crm.view",

  // Marketing / Loyalty
  MARKETING_MANAGE: "marketing.manage",

  // CMS
  CMS_PUBLISH: "cms.publish",

  // Analytics
  ANALYTICS_VIEW: "analytics.view",

  // Security
  SECURITY_VIEW: "security.view",
  AUDIT_VIEW: "audit.view",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

// Roles -> permissions matrix. In production this comes from the backend.
export const ROLE_PERMISSIONS: Record<string, Permission[]> = {
  super_admin: Object.values(PERMISSIONS),
  finance_officer: [
    PERMISSIONS.FINANCE_VIEW,
    PERMISSIONS.FINANCE_REFUND_APPROVE,
    PERMISSIONS.FINANCE_EXPORT,
    PERMISSIONS.FINANCE_RECONCILE,
    PERMISSIONS.FINANCE_SETTLEMENT_MANAGE,
    PERMISSIONS.FINANCE_INVOICE_MANAGE,
    PERMISSIONS.FINANCE_TAX_VIEW,
    PERMISSIONS.FINANCE_ADJUST,
    PERMISSIONS.ANALYTICS_VIEW,
    PERMISSIONS.AUDIT_VIEW,
  ],
  ticketing_agent: [
    PERMISSIONS.TICKETING_VIEW,
    PERMISSIONS.TICKETING_BOOK,
    PERMISSIONS.TICKETING_CANCEL,
    PERMISSIONS.PASSENGERS_VIEW,
  ],
  station_operator: [
    PERMISSIONS.OPS_VIEW,
    PERMISSIONS.BOARDING_VALIDATE,
    PERMISSIONS.PASSENGERS_VIEW,
  ],
  scheduling_officer: [PERMISSIONS.OPS_VIEW, PERMISSIONS.OPS_SCHEDULE_EDIT],
  customer_support: [PERMISSIONS.CRM_VIEW, PERMISSIONS.PASSENGERS_VIEW],
  marketing_officer: [PERMISSIONS.MARKETING_MANAGE, PERMISSIONS.ANALYTICS_VIEW],
  content_manager: [PERMISSIONS.CMS_PUBLISH],
  security_officer: [PERMISSIONS.SECURITY_VIEW, PERMISSIONS.AUDIT_VIEW],
  executive: [PERMISSIONS.ANALYTICS_VIEW, PERMISSIONS.FINANCE_VIEW],
  passenger: [],
};

export type Role = keyof typeof ROLE_PERMISSIONS;
