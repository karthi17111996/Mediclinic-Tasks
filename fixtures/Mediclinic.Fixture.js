const { test: base, expect } = require('@playwright/test');

const { MediclinicLoginPOM } = require('../pages/MediclinicLoginPOM');
const { MediclinicAuditPOM } = require('../pages/MediclinicAuditPOM');
const { MediclinicAuditApprovalOnePOM } = require('../pages/MediclinicAuditApprovalOnePOM');
const { MediclinicAuditorActions } = require('../pages/MediclinicAuditorActions');
const { CAAssign } = require('../pages/CAActionsAssign');
const { CorrectiveAction } = require('../pages/CAActions');
const { CorrectiveActionApprovals } = require('../pages/CAApprovals');

// 🔥 Extend base test
const test = base.extend({

  // 🔹 Login Page
  loginPage: async ({ page }, use) => {
    await use(new MediclinicLoginPOM(page));
  },

  // 🔹 Audit Page
  auditPage: async ({ page }, use) => {
    await use(new MediclinicAuditPOM(page));
  },

  // 🔹 Approval Page
  approvalPage: async ({ page }, use) => {
    await use(new MediclinicAuditApprovalOnePOM(page));
  },

  // 🔹 Auditor Actions
  auditorActions: async ({ page }, use) => {
    await use(new MediclinicAuditorActions(page));
  },

  // 🔹 CA Assign (Checklist handling)
  CAAssign: async ({ page }, use) => {
  await use(new CAAssign(page));
},

  // 🔹 Navigation + Edit (Corrective Action main page)
  CorrectiveAction: async ({ page }, use) => {
    await use(new CorrectiveAction(page));
  },

  // 🔹 CA Approvals
  CorrectiveActionApprovals: async ({ page }, use) => {
    await use(new CorrectiveActionApprovals(page));
  }

});

module.exports = { test, expect };