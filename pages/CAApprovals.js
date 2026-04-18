class CorrectiveActionApprovals{
    constructor(page) {
        this.page = page;
        this.auditMenu = page.getByText('🔷 Audit & Inspection');
        this.correctiveActionLink = page.locator('//*[@id="menu_0_1"]/li[5]/a'); 
        this.facility = page.getByText('️⃣ Facility');
    
    }

    async navigate() {

    console.log('STEP: Open Audit Menu');
    await this.auditMenu.click();
    await this.facility.click();
    await this.correctiveActionLink.click();
    console.log('✅ Navigated to Corrective Actions');
    }

    

    async clickEditCA() {
        console.log('STEP: Click Edit on CA');
        const editBtn = this.page.getByRole('link', { name: '✏️' }).nth(3);
        await editBtn.waitFor({ state: 'visible' });
        await editBtn.click();
    }

    async allapproval(){
        console.log('STEP: Click Approve for all CA');
        await this.page.
    }
}

module.exports = { CorrectiveActionApprovals };