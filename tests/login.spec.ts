import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.goto();
  });

  test('TC-01 valid user reaches the products page', async ({ page }) => {
    await login.login('standard_user');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('TC-02 locked out user sees an error', async ({ page }) => {
    await login.login('locked_out_user');
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });

  test('TC-03 wrong password is rejected', async ({ page }) => {
    await login.login('standard_user', 'wrong_password');
    await expect(page.locator('[data-test="error"]')).toContainText('do not match');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('TC-04 empty username shows a required message', async ({ page }) => {
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });
});
