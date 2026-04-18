class MediclinicAuditorActions {
constructor(page) {
    this.page = page;

    this.auditMenu = page.getByText('🔷 Audit & Inspection');
    this.facility = page.getByText('️⃣ Facility');
    this.auditchecklist = page.getByRole('link', { name: '▪️ Audit & Inspection Checklist' });
    this.editBtn = page.getByRole('link', { name: '✏️' }).first()
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
    
    }

    async navigate() {
        await this.auditMenu.click();
        await this.facility.click();
        await this.auditchecklist.click();
    }

    async clickEditAudit() {
    await this.editBtn.waitFor();
    await this.editBtn.click();
  }
  
   async selectCompliance(index, value) {

  console.log(`Dropdown ${index + 1}`);

  const dropdown = this.page.getByRole('combobox').nth(index);

  await dropdown.scrollIntoViewIfNeeded();

  await dropdown.waitFor({ state: 'visible' });

  // 🔥 wait for DOM + loader
  await this.page.waitForLoadState('domcontentloaded');

  await this.page.waitForTimeout(300);

  await dropdown.selectOption({ label: value });

}



async uploadFile(index, filePath) {

  console.log(`File Upload ${index + 1}`);

  if (this.page.isClosed()) {
    throw new Error('Page closed during upload');
  }

  const fileInput = this.page.locator('input[type="file"]').nth(index);

  await fileInput.scrollIntoViewIfNeeded();  // ✅ scroll
  await fileInput.setInputFiles(filePath);

  await this.page.waitForTimeout(300); // ✅ stabilize

}

async enterText(index, text) {

  console.log(`Textbox ${index + 1}`);

  const textbox = this.page.getByRole('textbox').nth(index);

  await textbox.scrollIntoViewIfNeeded();  // ✅ scroll
  await textbox.fill(text);

}

async saveAsDraft() {

  console.log('Saving as Draft');

  await this.page.getByRole('button', { name: 'Save As Draft' }).click();

  // wait for navigation
  await this.page.waitForLoadState('networkidle');

}

async openEditFromList() {

  console.log('Opening Draft from List');

  await this.page.getByRole('link', { name: '✏️' }).first().click();

  await this.page.waitForLoadState('networkidle');

}

async addObservationRow() {

  console.log('Click Add Row');

  await this.page.getByRole('button', { name: 'Add' }).first().click();

  await this.page.waitForTimeout(500);

}

async fillObservation(index, text, remarks) {

  console.log(`Filling Row ${index + 1}`);

  const textBox = this.page.locator('textarea[name*="ObsItem"]').nth(index);
  const remarksBox = this.page.locator('textarea[name*="ObsRemarks"]').nth(index);

  await textBox.scrollIntoViewIfNeeded();
  await textBox.fill(text);

  await remarksBox.fill(remarks);

}

async deleteObservationRow(index) {

  console.log(`Deleting Row ${index + 1}`);

  const deleteBtn = this.page.getByRole('button', { name: 'Delete' }).nth(index);

  
  await deleteBtn.click();

  await this.page.waitForTimeout(500);

}

async clickSubmit() {

  console.log('Clicking Submit');
  
  await this.submitBtn.click();


}

  async logout() {

  console.log('Logging out...');

  // Click profile name (as per your locator)
  await this.page.getByRole('link', { name: 'Chris Wood Abhinav Raveendran' }).click();
  

  // Click Sign out
  await this.page.getByRole('link', { name: 'Sign out' }).click();


}

  async approveChecklist() {
    await this.page.getByRole('button', { name: 'Approve' }).click();
  }

}


module.exports = { MediclinicAuditorActions };