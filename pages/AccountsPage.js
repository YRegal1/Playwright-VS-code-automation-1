class AccountsPage {
  constructor(page) {
    this.page = page;
    this.accountsHeading    = page.locator('h1.title', { hasText: 'Accounts Overview' });
    this.openNewAccountLink = page.getByRole('link', { name: 'Open New Account' });
  }
  async isLoaded() {
    await this.accountsHeading.waitFor({ state: 'visible' });
  }
  async goToOpenNewAccount() {
    await this.openNewAccountLink.click();
  }
}
module.exports = { AccountsPage };
