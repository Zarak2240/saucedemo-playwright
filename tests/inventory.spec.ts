import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Product sorting', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user');
  });

  test('TC-05 price low to high sorts correctly', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    const texts = await page.locator('[data-test="inventory-item-price"]').allTextContents();
    const prices = texts.map((t) => Number(t.replace('$', '')));
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('TC-06 name Z to A sorts correctly', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    const names = await page.locator('[data-test="inventory-item-name"]').allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });
});
