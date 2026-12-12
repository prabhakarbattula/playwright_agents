import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

// spec: specs/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('1. Sign in', () => {
  test('Reject invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Start from a fresh browser context and open https://www.saucedemo.com.
    await loginPage.open();
    await expect(loginPage.form).toBeVisible();

    // 2. Enter an unrecognized username and an incorrect password, then select Login.
    await loginPage.loginAs('not_a_user', 'wrong_password');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorMessage).toContainText('Username and password do not match any user in this service');
    await expect(inventoryPage.title).toHaveCount(0);
  });
});