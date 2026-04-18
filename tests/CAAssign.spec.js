const { test, expect } = require('../fixtures/Mediclinic.fixture');

test('CA Actions and Approvals', async ({ loginPage, CAAssign, page }) => {
    const checklistEditIndexes = [2];

    console.log('TEST: Opening login page');
    await loginPage.goto();

    console.log('TEST: Logging in as HOD/CA user');
    await loginPage.login('80108201', 'Med@2026');

    console.log('TEST: Waiting for post-login menu');
    await page.getByText('🔷 Audit & Inspection').waitFor({ state: 'visible' });

    console.log('TEST: Navigating to Corrective Action');
    await CAAssign.navigate();

    for (const editIndex of checklistEditIndexes) {
        console.log(`TEST: Opening Corrective Action edit index ${editIndex}`);
        await CAAssign.clickEditCorrectiveAction(editIndex);
        console.log(`TEST: Assigning department and employee to all rows for edit index ${editIndex}`);
        const totalRows = await CAAssign.assignDepartmentAndEmployeeToAllRows(
            'Administration',
            '(80105077)/Abdalrahman Alhallaq'
        );

        console.log(`TEST: Finished processing ${totalRows} rows for edit index ${editIndex}`);

        console.log(`TEST: Clicking Assign for edit index ${editIndex}`);
        await CAAssign.clickAssign();

        if (editIndex !== checklistEditIndexes.at(-1)) {
            console.log('TEST: Returning to Corrective Action list for next checklist');
            await CAAssign.returnToChecklistList();
        }
    }

    console.log('TEST: Logging out');
    await CAAssign.logout();

    
});
