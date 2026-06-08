const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AccountsPage } = require('../pages/AccountsPage');
const testData = require('../test-data/users.json');

test.describe('Login', () => {
  test('Successfully login to Parabank', async ({ page }) => {
    const loginPage    = new LoginPage(page);
    const accountsPage = new AccountsPage(page);
    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await accountsPage.isLoaded();
  });
});
