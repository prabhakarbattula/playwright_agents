import { test, expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

// spec: specs/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('3. Manage the cart', () => {
  test('Add and remove products in the cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // 1. Start fresh, sign in with standard_user / secret_sauce, and open the product catalog.
    await loginPage.open();
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');

    // 2. Add Sauce Labs Backpack and Sauce Labs Bike Light to the cart using their product Add to cart controls.
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.addProductToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, 2 items');
    await expect(inventoryPage.productActionButton('Sauce Labs Backpack', 'Remove')).toBeVisible();
    await expect(inventoryPage.productActionButton('Sauce Labs Bike Light', 'Remove')).toBeVisible();

    // 3. Open the cart.
    await inventoryPage.openCart();
    await expect(cartPage.item('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.item('Sauce Labs Bike Light')).toBeVisible();
    await expect(cartPage.itemQuantity('Sauce Labs Backpack')).toHaveText('1');
    await expect(cartPage.itemQuantity('Sauce Labs Bike Light')).toHaveText('1');
    await expect(cartPage.continueShoppingButton).toBeVisible();
    await expect(cartPage.checkoutButton).toBeVisible();

    // 4. Remove Sauce Labs Bike Light from the cart.
    await cartPage.removeProduct('Sauce Labs Bike Light');
    await expect(cartPage.cartButton).toHaveAccessibleName('Cart, 1 items');
    await expect(cartPage.item('Sauce Labs Backpack')).toBeVisible();
    await expect(cartPage.item('Sauce Labs Bike Light')).toHaveCount(0);

    // 5. Select Continue Shopping, then remove Sauce Labs Backpack from the catalog.
    await cartPage.continueShopping();
    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
    await expect(inventoryPage.productActionButton('Sauce Labs Backpack', 'Add to cart')).toBeVisible();

    // 6. Open the cart again.
    await inventoryPage.openCart();
    await expect(cartPage.itemRows).toHaveCount(0);
  });
});