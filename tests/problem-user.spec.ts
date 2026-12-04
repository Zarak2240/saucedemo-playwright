import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

// Exploratory area: problem_user is built to behave badly.
// 1. Explore manually and write up what you find in BUGS.md.
// 2. Turn each confirmed bug into a test below.
// 3. Change test.fixme to test.fail so the suite documents known defects (add the bug ID in the title).

test.describe('problem_user exploratory checks', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('problem_user');
  });

  test.fixme('every product shows its own image', async ({ page }) => {
    const sources = await page.locator('.inventory_item_img img').evaluateAll(
      (imgs) => imgs.map((img) => (img as HTMLImageElement).src)
    );
    expect(new Set(sources).size).toBe(sources.length);
  });
});
