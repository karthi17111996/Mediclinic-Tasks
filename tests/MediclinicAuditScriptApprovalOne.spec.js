const { test, expect } = require('../fixtures/Mediclinic.fixture');

test('Approve Audit', async ({ loginPage, approvalPage }) => {

  console.log('STEP 1: Login as Approver');
  await loginPage.goto();
  await loginPage.login('80101994', 'Med@2026');

  console.log('STEP 2: Navigate to Audit List');
  await approvalPage.navigate();

  console.log('STEP 3: Click Edit');
  await approvalPage.clickEditAudit();

  console.log('STEP 4: Reject Audit');
  await approvalPage.rejectAudit('Rejected due to wrong information');

  console.log('STEP 5: Audit Rejected');

  console.log('STEP 6: Logout User 2');
  await approvalPage.logout();

  console.log('STEP 7: Login as Creator');
  await loginPage.login('80101967', 'Med@2026');

  console.log('STEP 8: Navigate to Audit List Again');
  await approvalPage.navigate();


  console.log('STEP 9: Click Edit');
  await approvalPage.clickEditAudit();

  console.log('STEP 10: Enter Dates');
  await approvalPage.enterDates('08/04/2026', '09/04/2026');

  console.log('STEP 11: Click Submit');
await approvalPage.clickSubmit();

console.log('STEP 12: Form Submitted Successfully');

console.log('STEP 13: Click OK Popup');

await approvalPage.clickPopupOK();

 console.log('STEP 14: Login as Approver');
  await loginPage.goto();
  await loginPage.login('80101994', 'Med@2026');

  console.log('STEP 15: Navigate to Audit List');
  await approvalPage.navigate();

  console.log('STEP 16: Click Edit');
  await approvalPage.clickEditAudit();

 
  console.log('STEP 17: Approve Audit');
await approvalPage.approveAudit();

console.log('STEP 18: Click OK Popup');
await approvalPage.clickPopupOK();

console.log('STEP 19: Login as HOD/Unit Manager');
  await loginPage.goto();
  await loginPage.login('80101967', 'Med@2026');

  console.log('STEP 20: Navigate to Audit List');
  await approvalPage.navigate();

  console.log('STEP 21: Click Edit');
  await approvalPage.clickEditAudit();

  console.log('STEP 22: Click Acknowledge');
  await approvalPage.clickAcknowledge();

  console.log('STEP 23: HOD/Unit Manager Logout');
  await approvalPage.logout();


});