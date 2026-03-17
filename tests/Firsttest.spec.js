
const { test, expect } = require('@playwright/test');

test('First Playwright test', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/index.htm');

  const email = page.locator('input[name="username"]');
  const password = page.locator('input[name="password"]');

  await email.fill('tester1');
  await password.fill('medicines11');

  
});
