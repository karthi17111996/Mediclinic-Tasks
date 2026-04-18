const { test, expect } = require('../fixtures/Mediclinic.fixture');



test('Create Audit - Fill Form Only', async ({ auditPage, loginPage, page }) => {

  console.log('STEP 0: Login as User 1');
  await loginPage.goto();
  await loginPage.login('80101967', 'Med@2026'); 
  
  console.log('STEP 1: Navigate');
  await auditPage.navigate();

  console.log('STEP 2: Click Add');
  await auditPage.clickAdd();

  console.log('STEP 3: Select Type');
  await auditPage.selectTypeValue('Audit');

  console.log('STEP 4: Select Audit Type');
  await auditPage.selectAuditTypeValue('OSHMS');

  // ✅ Open form
  console.log('STEP 5: Click Create (Open Form)');
  await auditPage.clickCreate();

  // 🔥 Wait for form
  await page.locator('#auditeeTeam').waitFor();

  console.log('STEP 6: Enter Auditee');
  await auditPage.enterAuditee('Automation Test Audit');

  console.log('STEP 7: Enter Dates');
  await auditPage.enterDates('08/04/2026', '09/04/2026');

  console.log('STEP 8: Select Department');
  await auditPage.selectDepartment('Administration');

  console.log('STEP 9: Select Auditor');
  await auditPage.selectAuditor('(80102276)/Abhinav Raveendran');

  console.log('STEP 10: Select HOD');
  await auditPage.selectHOD('Abey Mathew');

  console.log('STEP 11: Add Row');
await auditPage.clickAddRow();

console.log('STEP 12: Fill Row - Department');
await auditPage.selectDepartmentInRow('Anaesthesiology');

console.log('STEP 13: Fill Row - Auditor');
await auditPage.selectAuditorInRow('(80102276)/Abhinav Raveendran Bindu');

console.log('STEP 14: Fill Row - HOD');
await auditPage.selectHODInRow('Abey Mathew');

console.log('STEP 15: Add Second Row');
await auditPage.clickAddRow();

console.log('STEP 16: Fill Row2 - Department');
await auditPage.selectDepartmentInRow('Accident & Emergency');

console.log('STEP 17: Fill Row2 - Auditor');
await auditPage.selectAuditorInRow('(80102276)/Abhinav Raveendran Bindu');

console.log('STEP 18: Fill Row2 - HOD');
await auditPage.selectHODInRow('Abey Mathew');

console.log('STEP 19: Select Objectives');
await auditPage.selectObjectives();

console.log('STEP 20: Select Scope');
await auditPage.selectScope();

console.log('STEP 21: Select Preventive Action + Enter Text');
await auditPage.selectPreventiveAction('A hospital audit provides a comprehensive assessment of healthcare delivery, operational workflows, and regulatory adherence — transforming data into actionable insights that drive better patient outcomes and institutional excellence.');

console.log('STEP 22: Select Audit Department');
await auditPage.selectAuditDepartment('Administration');

console.log('STEP 23: Select Date');
await auditPage.selectAuditDate('09/04/2026');

console.log('STEP 24: Click Add');
await auditPage.clickInnerAdd();

console.log('STEP 25: Select From Time');
await auditPage.selectFromTime('18:00');

console.log('STEP 26: Select To Time');
await auditPage.selectToTime('19:00');

console.log('STEP 27: Enter Audit Agenda');

await auditPage.enterAuditAgenda(
  "A hospital audit is a structured evaluation of clinical and non-clinical operations, designed to identify gaps in patient care, regulatory compliance, and resource utilization — enabling continuous improvement across all departments."
);

console.log('STEP 28: Audit Agenda Entered');

console.log('STEP 29: Enter Auditees');
await auditPage.enterAuditees(
  'A hospital audit is a structured evaluation of clinical and non-clinical operations, designed to identify gaps in patient care, regulatory compliance, and resource utilization — enabling continuous improvement across all departments.'
);

console.log('STEP 30: Click Submit');
await auditPage.clickSubmit();

console.log('STEP 31: Form Submitted Successfully');

console.log('STEP 32: Click OK Popup');

await auditPage.clickPopupOK();

console.log('STEP 33: Popup Closed Successfully');

console.log('STEP 34: Logout User 1');
await auditPage.logout();




});