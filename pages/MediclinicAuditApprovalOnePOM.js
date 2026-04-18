class MediclinicAuditApprovalOnePOM {
  constructor(page) {
    this.page = page;

    // Navigation
    this.auditMenu = page.getByText('🔷 Audit & Inspection');
    this.facility = page.getByText('️⃣ Facility');
    this.auditPlan = page.getByRole('link', { name: '▪️ Audit & Inspection Plan' });

    // Actions
    this.editBtn = page.getByRole('link', { name: '✏️' }).first();
    this.approveBtn = page.getByRole('button', { name: 'Approve' });
    this.rejectBtn = page.getByRole('button', { name: 'Reject' });

    this.rejectTextbox = page.getByRole('textbox', { name: 'Enter reason...' });
    this.okBtn = page.getByRole('button', { name: 'Okay' });
     this.fromDate = page.getByRole('textbox', { name: 'From Date*' });
    this.toDate = page.getByRole('textbox', { name: 'To Date*' });
  }

  async navigate() {
    await this.auditMenu.click();
    await this.facility.click();
    await this.auditPlan.click();
  }

  async clickEditAudit() {
    await this.editBtn.waitFor();
    await this.editBtn.click();
  }

  async approveAudit() {
    await this.approveBtn.click();
    await this.okBtn.click();
  }

  async rejectAudit(reason) {
    await this.rejectBtn.click();
    await this.rejectTextbox.fill(reason);
    await this.okBtn.click();
  }

  async logout() {

  console.log('Logging out...');

  // Click profile name (as per your locator)
  await this.page.getByRole('link', { name: 'Chris Wood Philip Timothy' }).click();
  

  // Click Sign out
  await this.page.getByRole('link', { name: 'Sign out' }).click();

}
 async clickEditAudit() {

  const editBtn = this.page.getByRole('link', { name: '✏️' }).first();

  await editBtn.waitFor({ state: 'visible' });
  await editBtn.click();

  
}

async enterDates(from, to) {
    await this.fromDate.fill(from);
    await this.toDate.fill(to);
  }

async clickSubmit() {

  const submitBtn = this.page.getByRole('button', { name: 'Submit' });

  await submitBtn.waitFor({ state: 'visible' });
  await submitBtn.click();
   
}

async clickPopupOK() {
    console.log('Clicking OK Popup');

    await this.page.getByRole('button', { name: 'OK' }).click();
  }

  async approveAudit() {

  console.log('Clicking Approve');

  // Click Approve button
  await this.page.getByRole('button', { name: 'Approve' }).click();

}

async clickPopupOK() {
    console.log('Clicking OK Popup');

    await this.page.getByRole('button', { name: 'OK' }).click();
  }

  async clickAcknowledge() {

  console.log('Clicking Acknowledge');

  await this.page.getByRole('button', { name: 'Acknowledge' }).click();

}



}

module.exports = { MediclinicAuditApprovalOnePOM };