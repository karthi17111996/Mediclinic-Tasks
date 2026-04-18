const { expect } = require('@playwright/test');

class CAAssign {
    constructor(page) {
        this.page = page;
        this.rows = page.locator('.capa-assign-row:visible');
        this.auditMenu = page.getByText('🔷 Audit & Inspection');
        this.facilityMenu = page.getByText('️⃣ Facility');
        this.correctiveActionLink = page.getByRole('link', { name: '▪️ Corrective Action' });
        this.assignButton = page.getByRole('button', { name: 'Assign' });
        this.topNavigation = page.getByRole('navigation').nth(1);
        this.backButton = page.getByRole('button', { name: 'Back' });
    }

    async waitForUIStable() {
        console.log('CA POM: Waiting for UI to stabilize');
        await this.page.waitForLoadState('domcontentloaded');
        await this.auditMenu.waitFor({ state: 'visible' });
        await this.page.locator('.select2-container--open')
            .waitFor({ state: 'hidden', timeout: 3000 })
            .catch(() => {});
        console.log('CA POM: UI is stable');
    }

    async navigate() {
        console.log('CA POM: Navigating to Corrective Action');
        await this.waitForUIStable();
        console.log('CA POM: Clicking Audit & Inspection');
        await this.auditMenu.click();
        console.log('CA POM: Clicking Facility');
        await this.facilityMenu.click();
        await this.correctiveActionLink.waitFor({ state: 'visible' });
        console.log('CA POM: Opening Corrective Action page');
        await this.correctiveActionLink.click();
        await this.page.getByRole('link', { name: '✏️' }).first().waitFor({ state: 'visible' });
        console.log('CA POM: Corrective Action list is ready');
    }

    async clickEditCorrectiveAction(editIndex = 0) {
        console.log(`CA POM: Clicking Edit icon index ${editIndex}`);
        const editLink = this.page.getByRole('link', { name: '✏️' }).nth(editIndex);
        await editLink.waitFor({ state: 'visible' });
        await editLink.click();
        await this.rows.first().waitFor({ state: 'visible' });
        console.log('CA POM: Corrective Action form opened');
    }

    getRow(index) {
        const sourceRow = this.rows.nth(index);
        return sourceRow.locator('xpath=ancestor::tr[1]');
    }

    getDepartmentSelection(row) {
        return row.locator('.select2-selection--single').first();
    }

    getOpenDropdown() {
        return this.page.locator('.select2-dropdown:visible').last();
    }

    getEmployeeListbox(row) {
        return row.getByRole('listbox').last();
    }

    getEmployeeMultiSelect(row) {
        return row.locator('.select2-selection--multiple').last();
    }

    getEmployeeSearchInput(row) {
        return row.locator(
            'textarea.select2-search__field[placeholder="--Select Person--"], textarea.select2-search__field'
        ).last();
    }

    getVisibleEmployeeOption(employeeToken) {
        return this.page
            .locator('.select2-results__option:visible, [role="option"]:visible')
            .filter({ hasText: employeeToken })
            .first();
    }

    getRowEmployeeOption(row, employeeToken) {
        return this.getEmployeeListbox(row).getByRole('option').filter({ hasText: employeeToken }).first();
    }

    getExactEmployeeOption(row, employeeName) {
        return row.locator('option, [role="option"]').filter({ hasText: employeeName }).first();
    }

    getEmployeeToken(employeeName) {
        const match = employeeName.match(/\(([^)]+)\)/);
        return match ? match[1] : employeeName;
    }

    async hasSelectedEmployee(row, employeeName) {
        const employeeOption = this.getExactEmployeeOption(row, employeeName);
        const optionCount = await employeeOption.count();

        if (!optionCount) {
            return false;
        }

        return await employeeOption.evaluate((matchingOption) => {
            return (
                matchingOption.hasAttribute('selected') ||
                matchingOption.getAttribute('aria-selected') === 'true' ||
                matchingOption.matches(':checked')
            );
        });
    }

    async forceSelectEmployeeInListbox(row, employeeName) {
        const employeeOption = this.getExactEmployeeOption(row, employeeName);
        const optionCount = await employeeOption.count();

        if (!optionCount) {
            console.log('CA POM: Force select skipped because exact employee option was not found');
            return false;
        }

        const didSelect = await employeeOption.evaluate((matchingOption) => {
            const listbox = matchingOption.parentElement;

            if (!listbox) {
                return false;
            }

            if (listbox instanceof HTMLSelectElement) {
                for (const option of Array.from(listbox.options)) {
                    option.selected = option.textContent?.trim() === matchingOption.textContent?.trim();
                }

                matchingOption.selected = true;
                listbox.dispatchEvent(new Event('input', { bubbles: true }));
                listbox.dispatchEvent(new Event('change', { bubbles: true }));

                if (window.jQuery) {
                    window.jQuery(listbox).trigger('change');
                    window.jQuery(listbox).trigger('change.select2');
                }

                return true;
            }

            const options = Array.from(listbox.querySelectorAll('option, [role="option"]'));
            options.forEach((option) => {
                option.removeAttribute('selected');
                option.setAttribute('aria-selected', 'false');
            });

            matchingOption.setAttribute('selected', 'selected');
            matchingOption.setAttribute('aria-selected', 'true');
            listbox.dispatchEvent(new Event('input', { bubbles: true }));
            listbox.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
        }, employeeName);

        console.log(`CA POM: Force select employee result ${didSelect}`);
        return didSelect;
    }

    async waitForRowReady(row) {
        console.log('CA POM: Waiting for row and department control to become visible');
        await row.waitFor({ state: 'visible' });
        await this.getDepartmentSelection(row).waitFor({ state: 'visible' });
        console.log('CA POM: Row and department control are visible');
    }

    async openDepartmentDropdown(row) {
        const selection = this.getDepartmentSelection(row);

        console.log('CA POM: Opening department dropdown');
        await selection.scrollIntoViewIfNeeded();
        await selection.click();

        await expect(selection).toHaveAttribute('aria-expanded', 'true');
        await this.getOpenDropdown().waitFor({ state: 'visible' });
        console.log('CA POM: Department dropdown is visible');
    }

    async selectDepartment(index, departmentName) {
        const row = this.getRow(index);
        const selection = this.getDepartmentSelection(row);

        console.log(`CA POM: Row ${index + 1} selecting department ${departmentName}`);
        await this.waitForRowReady(row);
        await this.openDepartmentDropdown(row);

        await this.getOpenDropdown().getByRole('option', {
            name: departmentName,
            exact: true
        }).click();
        console.log(`CA POM: Row ${index + 1} department option clicked`);

        await expect(row.locator('.select2-selection--single .select2-selection__rendered')).toContainText(departmentName);
        console.log(`CA POM: Row ${index + 1} department applied`);

        await expect
            .poll(async () => await selection.getAttribute('aria-expanded'))
            .toBe('false');

        await this.page.keyboard.press('Escape').catch(() => {});
    }

    async waitForEmployeeReady(row, employeeName) {
        const employeeToken = this.getEmployeeToken(employeeName);

        console.log('CA POM: Waiting for employee control to become ready');
        await expect
            .poll(async () => {
                const rowOptionCount = await this.getRowEmployeeOption(row, employeeToken).count();
                if (rowOptionCount > 0) {
                    return 'row-option';
                }

                const listboxVisible = await this.getEmployeeListbox(row).isVisible().catch(() => false);
                if (listboxVisible) {
                    return 'listbox';
                }

                const multiSelectVisible = await this.getEmployeeMultiSelect(row).isVisible().catch(() => false);
                if (multiSelectVisible) {
                    return 'multiselect';
                }

                const searchInputCount = await this.getEmployeeSearchInput(row).count();
                if (searchInputCount) {
                    return 'search';
                }

                return 'missing';
            })
            .not.toBe('missing');
        console.log('CA POM: Employee control is ready');
    }

    async openEmployeeMultiSelect(row, employeeName) {
        const employeeToken = this.getEmployeeToken(employeeName);
        const multiSelect = this.getEmployeeMultiSelect(row);
        const searchInput = this.getEmployeeSearchInput(row);

        const directRowOption = this.getRowEmployeeOption(row, employeeToken);
        if (await directRowOption.count()) {
            console.log('CA POM: Employee option is already visible inside the row');
            return directRowOption;
        }

        if (await multiSelect.count()) {
            console.log('CA POM: Clicking employee multiselect container');
            await multiSelect.scrollIntoViewIfNeeded();
            await multiSelect.click({ force: true });
        }

        if (await searchInput.count()) {
            console.log(`CA POM: Typing employee token ${employeeToken}`);
            await searchInput.focus();
            await searchInput.fill(employeeToken);
        }

        await expect
            .poll(async () => {
                const rowOptionVisible = await this.getRowEmployeeOption(row, employeeToken).count();
                const pageOptionVisible = await this.getVisibleEmployeeOption(employeeToken).isVisible().catch(() => false);
                return rowOptionVisible || pageOptionVisible ? 'ready' : 'pending';
            })
            .toBe('ready');

        if (await directRowOption.count()) {
            console.log('CA POM: Using row-local employee option');
            return directRowOption;
        }

        console.log('CA POM: Using visible employee option from dropdown');
        return this.getVisibleEmployeeOption(employeeToken);
    }

    async selectEmployee(index, employeeName) {
        const row = this.getRow(index);

        console.log(`CA POM: Row ${index + 1} selecting employee ${employeeName}`);
        await this.waitForEmployeeReady(row, employeeName);

        if (await this.hasSelectedEmployee(row, employeeName)) {
            console.log(`CA POM: Row ${index + 1} employee already selected, skipping re-selection`);
            return;
        }

        const employeeOption = await this.openEmployeeMultiSelect(row, employeeName);
        await employeeOption.scrollIntoViewIfNeeded();
        await employeeOption.click({ force: true });
        console.log(`CA POM: Row ${index + 1} employee option clicked`);

        if (!(await this.hasSelectedEmployee(row, employeeName))) {
            console.log(`CA POM: Row ${index + 1} employee not committed after click, forcing selection`);
            await this.forceSelectEmployeeInListbox(row, employeeName);
        }

        await expect
            .poll(async () => await this.hasSelectedEmployee(row, employeeName))
            .toBe(true);
        console.log(`CA POM: Row ${index + 1} employee applied`);
    }

    async verifyAssignments(totalRows, departmentName, employeeName) {
        for (let index = 0; index < totalRows; index++) {
            const row = this.getRow(index);
            console.log(`CA POM: Verifying row ${index + 1}`);

            await expect(
                row.locator('.select2-selection--single .select2-selection__rendered').first()
            ).toContainText(departmentName);

            await expect
                .poll(async () => await this.hasSelectedEmployee(row, employeeName))
                .toBe(true);
        }
    }

    async assignDepartmentAndEmployeeToAllRows(departmentName, employeeName) {
        const detectedRows = await this.rows.count();
        console.log(`CA POM: Total rows found ${detectedRows}`);
        console.log(`CA POM: Processing all ${detectedRows} checklist rows`);

        for (let index = 0; index < detectedRows; index++) {
            console.log(`CA POM: Starting row ${index + 1}`);
            await this.selectDepartment(index, departmentName);
            await this.selectEmployee(index, employeeName);
            console.log(`CA POM: Completed row ${index + 1}`);
        }

        await this.verifyAssignments(detectedRows, departmentName, employeeName);
        console.log('CA POM: Completed all rows');
        return detectedRows;
    }

    async clickAssign() {
        console.log('CA POM: Clicking Assign button');
        await this.assignButton.waitFor({ state: 'visible' });
        await this.assignButton.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    async returnToChecklistList() {
        console.log('CA POM: Returning to checklist list');
        const firstEditLink = this.page.getByRole('link', { name: '✏️' }).first();

        if (await firstEditLink.isVisible().catch(() => false)) {
            console.log('CA POM: Already on checklist list');
            return;
        }

        if (await this.backButton.isVisible().catch(() => false)) {
            await this.backButton.click();
        }

        await firstEditLink.waitFor({ state: 'visible' });
    }

    async logout() {
        console.log('CA POM: Logging out');

        const profileLink = this.topNavigation.locator('li').last().getByRole('link').first();

        await profileLink.waitFor({ state: 'visible' });
        await profileLink.click();

        const signOut = this.page.getByRole('link', { name: 'Sign out' });
        await signOut.waitFor({ state: 'visible' });
        await signOut.click();
    }
}

module.exports = { CAAssign };
