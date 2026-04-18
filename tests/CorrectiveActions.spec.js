const {test, expect} = require('../fixtures/Mediclinic.fixture');

test('Corrective Action Assignment', async ({ loginPage, CAAssign, CorrectiveAction, page }) => {

    console.log('TEST: Opening login page');
    await loginPage.goto();

    console.log('TEST: Logging in as CA user');
    await loginPage.login('80105077', 'Med@2026');

    console.log('STEP 2: Navigate to Audit List');
    await CorrectiveAction.navigate();

    console.log('TEST: Clicking Edit on first CA');
    await CorrectiveAction.clickEditCA();

    console.log('TEST: Filling all checklists');
    
    // ✅ PASS THE ARGUMENTS HERE:
    // (Root Cause, Corrective Action, Date)
    console.log('TEST: Filling all checklists with root cause, corrective action, and date');
    await CorrectiveAction.fillCAChecklist3(
        'Root Cause',            
        'Corrective Action',    
        '2023-11-01' 

    );

    console.log('TEST: Clicking Submit');
    await CorrectiveAction.clicksubmit3();

    console.log('OK Popup Close');
    await CorrectiveAction.okPopup();



});

    