const{test, expect} = require('../fixtures/Mediclinic.fixture');

test('CA Approval Process', async ({ loginPage, CorrectiveActionApprovals, page }) => {

  console.log('STEP 1: Login as Approver');
  await loginPage.goto();
  await loginPage.login('80108201', 'Med@2026');

console.log('STEP 2: Navigate to CA Approvals');
await CorrectiveActionApprovals.navigate();

console.log('STEP 3: Click Edit on  CA');
await CorrectiveActionApprovals.clickEditCA();

console.log('STEP:4:')




});