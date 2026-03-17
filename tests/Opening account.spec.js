const { test, expect } = require('@playwright/test');

test('Successful login to Parabank', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  // Fill in valid credentials
  await page.locator('input[name="username"]').fill('john'); // Valid demo username
  await page.locator('input[name="password"]').fill('demo'); // Valid demo password

  // Click login
  await page.locator('input[value="Log In"]').click();

  // Assert that "Accounts Overview" heading is visible
  await expect(page.locator('h1.title', { hasText: 'Accounts Overview' })).toBeVisible();

  // ⭐ Click "Open New Account" link
  await page.getByRole('link', { name: 'Open New Account' }).click();

// select type of account
await page.locator('#type').selectOption({label: 'SAVINGS'});
await page.locator('#fromAccountId').selectOption({label:'13344'})
await page.getByRole('button', { name: 'Open New Account' }).click();


// Assertions on success page
  await expect(page.getByRole('heading', { name: 'Account Opened!' })).toBeVisible();
  await expect(page.getByText('Congratulations, your account is now open.')).toBeVisible()

});

