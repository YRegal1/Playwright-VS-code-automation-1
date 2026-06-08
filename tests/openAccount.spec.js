const { test, expect } = require('@playwright/test');
const { LoginPage }       = require('../pages/LoginPage');
const { AccountsPage }    = require('../pages/AccountsPage');
const { OpenAccountPage } = require('../pages/OpenAccountPage');
const testData = require('../test-data/users.json');

test.describe('Open New Account', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage    = new LoginPage(page);
    const accountsPage = new AccountsPage(page);
    await loginPage.goto();
    await loginPage.login(testData.validUser.username, testData.validUser.password);
    await accountsPage.isLoaded();
  });

  test('Successfully open a SAVINGS account', async ({ page }) => {
    const accountsPage    = new AccountsPage(page);
    const openAccountPage = new OpenAccountPage(page);
    await accountsPage.goToOpenNewAccount();
    await openAccountPage.openAccount(testData.savingsAccount.accountType, testData.savingsAccount.fromAccount);
    await openAccountPage.verifySuccess();
  });
});
