import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

// spec: specs/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('5. Sign out', () => {
  test('Sign out and verify protected catalog access', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Start fresh, sign in with standard_user / secret_sauce, and open the product catalog.
    await loginPage.open();
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await expect(inventoryPage.title).toBeVisible();

    // 2. Open the navigation menu and select Logout.
    await inventoryPage.openMenu();
    await inventoryPage.logout();
    await expect(loginPage.form).toBeVisible();

    // 3. Navigate directly to https://www.saucedemo.com/inventory.html.
    await loginPage.openInventoryDirectly();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.form).toBeVisible();
    await expect(inventoryPage.title).toHaveCount(0);
  });
});