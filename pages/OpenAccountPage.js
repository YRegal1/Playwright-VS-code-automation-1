const { expect } = require('@playwright/test');
class OpenAccountPage {
  constructor(page) {
    this.page = page;
    this.accountTypeDropdown = page.locator('#type');
    this.fromAccountDropdown = page.locator('#fromAccountId');
    this.openAccountButton   = page.getByRole('button', { name: 'Open New Account' });
    this.successHeading      = page.getByRole('heading', { name: 'Account Opened!' });
    this.successMessage      = page.getByText('Congratulations, your account is now open.');
  }
  async openAccount(accountType, fromAccountLabel) {
    await this.accountTypeDropdown.selectOption({ label: accountType });
    await this.fromAccountDropdown.selectOption({ label: fromAccountLabel });
    await this.openAccountButton.click();
  }
  async verifySuccess() {
    await expect(this.successHeading).toBeVisible();
    await expect(this.successMessage).toBeVisible();
  }
}
module.exports = { OpenAccountPage };
