class MediclinicLoginPOM {
  constructor(page) {
    this.page = page;
    this.userInput = page.getByRole('textbox', { name: 'Employee ID or Email' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitBtn = page.getByRole('button', { name: 'LOGIN' });
    this.errorMsg = page.locator('.error-message');
  }

  async goto() {
    await this.page.goto('https://staging1.ardhas.com:9010/Account/Login');
  }

  async login(userId, password) {
    await this.userInput.fill(userId);
    await this.passwordInput.fill(password);
    await this.submitBtn.click();
  }

  async getErrorMessage() {
    return await this.errorMsg.textContent();
  }
}

module.exports = { MediclinicLoginPOM };