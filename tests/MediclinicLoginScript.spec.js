const { test, expect } = require('../fixtures/Mediclinic.fixture');

test.describe('Mediclinic Login Tests', () => {

  test('Positive Login', async ({ loginPage, page }) => {
    await loginPage.login('80101967', 'Med@2026');

    await expect(page).toHaveURL('**/Home/Index');
  });

  test('negative: wrong password', async ({ loginPage }) => {
    await loginPage.login('80101967', 'wrongpass');

    await expect(loginPage.errorMsg).toBeVisible();
  });

  test('negative: wrong username', async ({ loginPage }) => {
    await loginPage.login('wronguser', 'Med@2026');

    await expect(loginPage.errorMsg).toBeVisible();
  });

  test('negative: blank credentials', async ({ loginPage }) => {
    await loginPage.login('', '');

    await expect(loginPage.errorMsg).toBeVisible();
  });

});

