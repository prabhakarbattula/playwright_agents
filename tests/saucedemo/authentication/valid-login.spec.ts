import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

// spec: specs/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('1. Sign in', () => {
  test('Sign in with a valid demo account', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Start from a fresh browser context and open https://www.saucedemo.com.
    await loginPage.open();
    await expect(loginPage.form).toBeVisible();
    await expect(loginPage.username).toBeVisible();
    await expect(loginPage.password).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();

    // 2. Enter standard_user as the username and secret_sauce as the password, then select Login.
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toBeVisible();
    await expect(inventoryPage.productNames).toHaveCount(6);
  });
});