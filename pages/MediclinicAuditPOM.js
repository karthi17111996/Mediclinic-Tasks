class MediclinicAuditPOM {
  constructor(page) {
    this.page = page;

    // Navigation
    this.auditMenu = page.getByText('🔷 Audit & Inspection');
    this.facility = page.getByText('️⃣ Facility');
    this.auditPlan = page.getByRole('link', { name: '▪️ Audit & Inspection Plan' });

    this.addButton = page.getByRole('button', { name: 'Add' });

    // Fields
    this.selectType = page.getByLabel('Select Type*');
    this.auditType = page.locator('#auditInspTypeDD');
    this.createBtn = page.locator('#createAuditBtn');
    this.auditeeTeam = page.locator('#auditeeTeam');

    this.fromDate = page.getByRole('textbox', { name: 'From Date*' });
    this.toDate = page.getByRole('textbox', { name: 'To Date*' });

    this.addRowBtn = page.getByRole('button', { name: '+ Add Row' });

    this.objectivesCheckbox = page.locator('#selectAll_checklist_1');
    this.scopeCheckbox = page.locator('#checklist_6_item_0');

    this.preventiveCheckbox = page.locator('#checklist_5_others');
    this.preventiveTextbox = page.getByRole('textbox', { name: 'Please specify...' });
    this.logoutBtn = page.getByText('Logout');
  }

  
  // 🔥 ONE COMMON STABLE WAIT (FINAL)
  async waitForUIStable() {
    await this.page.waitForLoadState('domcontentloaded');

    await this.page.locator('.select2-container--open')
      .waitFor({ state: 'hidden', timeout: 3000 })
      .catch(() => {});
  }

  async navigate() {
    await this.auditMenu.click();
    await this.facility.click();
    await this.auditPlan.click();
    await this.waitForUIStable();
  }

  async clickAdd() {
    await this.addButton.click();
    await this.waitForUIStable();
  }

  async selectTypeValue(value) {
    await this.selectType.selectOption({ label: value });
    await this.waitForUIStable();
  }

  // 🔥 FIXED (NO selectOption issue)
 async selectAuditTypeValue(value) {

  await this.auditType.waitFor({ state: 'visible' });

  await this.auditType.selectOption({ label: value });

  // 🔥 stabilize after selection
  await this.waitForUIStable();
}

  async clickCreate() {
    await this.createBtn.click();
    await this.waitForUIStable();
  }

  async enterAuditee(text) {
    await this.auditeeTeam.fill(text);
  }

  async enterDates(from, to) {
    await this.fromDate.fill(from);
    await this.toDate.fill(to);
  }

  // 🔥 FINAL DROPDOWN HANDLER (USED EVERYWHERE)
  async selectFromDropdown(placeholder, value) {

    const dropdown = this.page.getByText(placeholder).first();

    await dropdown.waitFor({ state: 'visible' });
    await dropdown.click();

    const option = this.page.locator('.select2-results__option:visible')
      .filter({ hasText: value })
      .first();

    await option.waitFor({ state: 'visible' });
    await option.click();

    await this.waitForUIStable();
  }

  // 🔹 Main dropdowns
  async selectDepartment(value) {
    await this.selectFromDropdown('-- Select Department --', value);
  }

  async selectAuditor(value) {
    await this.selectFromDropdown('-- Select Auditor --', value);
  }

  async selectHOD(value) {
    await this.selectFromDropdown('-- Select HOD/Unit Manager --', value);
  }

  // 🔥 FIXED ADD ROW (FINAL)
  async clickAddRow() {
    await this.waitForUIStable();

    await this.addRowBtn.waitFor({ state: 'visible' });
    await this.addRowBtn.click();

    // wait for new row UI
    await this.page.locator('.select2-selection').last().waitFor();
  }

  // 🔹 Row dropdowns
  async selectDepartmentInRow(value) {

  const dropdown = this.page.locator('.select2-selection')
    .filter({ hasText: 'Select Department' })
    .last();

  await dropdown.click();

  // 🔥 TYPE in search field
  const input = this.page.locator('.select2-search__field');
  await input.fill(value);

  // wait for result to appear
  const option = this.page.locator('.select2-results__option')
    .filter({ hasText: value })
    .first();

  await option.waitFor();
  await option.click();

  await this.waitForUIStable();
}

  async selectAuditorInRow(value) {

  const dropdown = this.page.locator('.select2-selection')
    .filter({ hasText: 'Select Auditor' })
    .last();

  await dropdown.click();

  // 🔥 TARGET ONLY VISIBLE INPUT (IMPORTANT FIX)
  const input = this.page.locator('.select2-search__field:visible');

  await input.waitFor({ state: 'visible' });
  await input.fill(value);

  const option = this.page.locator('.select2-results__option:visible')
    .filter({ hasText: value })
    .first();

  await option.waitFor();
  await option.click();

  await this.waitForUIStable();
}
  async selectHODInRow(value) {

  const dropdown = this.page.locator('.select2-selection')
    .filter({ hasText: 'Select HOD/Unit Manager' })
    .last();

  await dropdown.click();

  const input = this.page.locator('.select2-search__field');
  await input.fill(value);

  const option = this.page.locator('.select2-results__option')
    .filter({ hasText: value })
    .first();

  await option.waitFor();
  await option.click();

  await this.waitForUIStable();
}

  async selectObjectives() {
    await this.objectivesCheckbox.check();
  }

  async selectScope() {
    await this.scopeCheckbox.check();
  }

  async selectPreventiveAction(text) {
    await this.preventiveCheckbox.check();
    await this.preventiveTextbox.waitFor({ state: 'visible' });
    await this.preventiveTextbox.fill(text);
  }

  async selectAuditDepartment(value) {

  await this.page.locator('#auditDepartment').waitFor({ state: 'visible' });

  await this.page.locator('#auditDepartment')
    .selectOption({ label: value });

  await this.waitForUIStable();
}

async selectAuditDate(date) {

  const dateField = this.page.getByRole('textbox', { name: 'Date*', exact: true });

  await dateField.waitFor({ state: 'visible' });

  // clear + fill
  await dateField.fill('');
  await dateField.fill(date);

  await this.waitForUIStable();
}

async clickInnerAdd() {

  const addBtn = this.page.getByRole('button', { name: '+ Add', exact: true });

  await addBtn.waitFor({ state: 'visible' });

  await addBtn.click();

  await this.waitForUIStable();
}

async selectFromTime(time) {

  const fromTime = this.page.locator('input[type="time"]').first();

  await fromTime.waitFor({ state: 'visible' });

  await fromTime.fill(''); // clear
  await fromTime.fill(time); // example: "18:00"

  await this.waitForUIStable();
}

async selectToTime(time) {

  const toTime = this.page.locator('input[type="time"]').nth(1);

  await toTime.waitFor({ state: 'visible' });

  await toTime.fill('');
  await toTime.fill(time); // example: "19:00"

  await this.waitForUIStable();
}

async enterAuditAgenda(text) {

  // 🔥 find ALL textboxes and pick correct one
  const inputs = this.page.locator('textarea, input[type="text"]');

  const count = await inputs.count();

  for (let i = 0; i < count; i++) {
    const field = inputs.nth(i);

    const placeholder = await field.getAttribute('placeholder');
    const name = await field.getAttribute('name');

    // 🔥 identify Audit Agenda field
    if (
      (placeholder && placeholder.toLowerCase().includes('agenda')) ||
      (name && name.toLowerCase().includes('agenda'))
    ) {
      await field.scrollIntoViewIfNeeded();
      await field.click();
      await field.fill(text);
      return;
    }
  }

  throw new Error('Audit Agenda field not found');
}

async enterAuditees(text) {

  const auditees = this.page.getByRole('textbox', { name: 'Auditee(s)' });

  await auditees.waitFor({ state: 'visible' });

  await auditees.fill(text);
}

async clickSubmit() {

  const submitBtn = this.page.getByRole('button', { name: 'Submit' });

  await submitBtn.waitFor({ state: 'visible' });

  await submitBtn.click();

  await this.waitForUIStable();
}

async clickPopupOK() {

  const okBtn = this.page.getByRole('button', { name: 'OK' });

  await okBtn.waitFor({ state: 'visible' });

  await okBtn.click();

  await this.waitForUIStable();
}

async logout() {

  // 🔹 Step 1: Click profile name
  const profile = this.page.getByRole('link', {
    name: 'Chris Wood Ali Raza Laghari'
  });

  await profile.waitFor({ state: 'visible' });
  await profile.click();

  // 🔹 Step 2: Click Sign out
  const signOut = this.page.getByRole('link', {
    name: 'Sign out'
  });

  await signOut.waitFor({ state: 'visible' });
  await signOut.click();

  // 🔹 Step 3: Wait for login page
  await this.page.locator('#username');
}

async clickEditAudit() {

  const editBtn = this.page.getByRole('link', { name: '✏️' }).first();

  await editBtn.waitFor({ state: 'visible' });

  await editBtn.click();

  // optional: wait for edit page/form to load
  await this.page.waitForLoadState('domcontentloaded');
}

async rejectAudit(reason) {

  console.log('Click Reject');

  const rejectBtn = this.page.getByRole('button', { name: 'Reject' });
  await rejectBtn.waitFor({ state: 'visible' });
  await rejectBtn.click();


  console.log('Enter Rejection Reason');

  const reasonBox = this.page.getByRole('textbox', { name: 'Enter reason...' });
  await reasonBox.waitFor({ state: 'visible' });
  await reasonBox.fill(reason);


  console.log('Click Okay');

  const okBtn = this.page.getByRole('button', { name: 'Okay' });
  await okBtn.waitFor({ state: 'visible' });
  await okBtn.click();


  await this.waitForUIStable();

  console.log('Audit Rejected Successfully');
}

async openRejectedNotification() {

  const notification = this.page.getByRole('link')
    .filter({ hasText: 'Rejected' })
    .first();

  await notification.waitFor({ state: 'visible' });
  await notification.click();

}

async openRejectedNotification() {

  console.log('Opening Rejected Notification');

  const notification = this.page.getByRole('link')
    .filter({ hasText: 'Rejected' })
    .first();

  await notification.waitFor({ state: 'visible' });
  await notification.click();

  await this.waitForUIStable();
}

async clickEditAudit() {

  const editBtn = this.page.getByRole('link', { name: '✏️' }).first();

  await editBtn.waitFor({ state: 'visible' });
  await editBtn.click();

  await this.waitForUIStable();
}

async clickSubmit() {

  const submitBtn = this.page.getByRole('button', { name: 'Submit' });

  await submitBtn.waitFor({ state: 'visible' });
  await submitBtn.click();

  await this.waitForUIStable();
}

}

module.exports = { MediclinicAuditPOM };