import { test, expect } from '@playwright/test';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';
import { ProductDetailsPage } from '../../pages/ProductDetailsPage';

// spec: specs/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('2. Discover products', () => {
  test('Sort the catalog and inspect a product', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // 1. Start fresh, sign in with standard_user / secret_sauce, and confirm the Products catalog is open.
    await loginPage.open();
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await expect(inventoryPage.title).toBeVisible();
    await expect(inventoryPage.productCards).toHaveCount(6);
    await expect(inventoryPage.sortDropdown).toHaveValue('az');

    // 2. Select Price (low to high) from the Sort products dropdown.
    await inventoryPage.sortByPriceLowToHigh();
    await expect(inventoryPage.sortDropdown).toHaveValue('lohi');
    await expect(inventoryPage.productNames.first()).toHaveText('Sauce Labs Onesie');
    await expect(inventoryPage.productNames.last()).toHaveText('Sauce Labs Fleece Jacket');

    // 3. Open the Sauce Labs Backpack product details.
    await inventoryPage.openProductDetails('Sauce Labs Backpack');
    const productDetailsPage = new ProductDetailsPage(page);
    await expect(productDetailsPage.name).toHaveText('Sauce Labs Backpack');
    await expect(productDetailsPage.description).toContainText('carry.allTheThings()');
    await expect(productDetailsPage.price).toHaveText('$29.99');
    await expect(productDetailsPage.addToCartButton).toBeVisible();

    // 4. Select Back to products.
    await productDetailsPage.backToProducts();
    await expect(inventoryPage.title).toBeVisible();
  });
});