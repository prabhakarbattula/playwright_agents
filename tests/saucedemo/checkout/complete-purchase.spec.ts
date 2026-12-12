import { test, expect } from '@playwright/test';
import { CartPage } from '../../pages/CartPage';
import { CheckoutCompletePage } from '../../pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { LoginPage } from '../../pages/LoginPage';

// spec: specs/saucedemo-core-user-operations.plan.md
// seed: tests/seed.spec.ts

test.describe('4. Checkout and place an order', () => {
  test('Validate checkout information and complete a purchase', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const informationPage = new CheckoutInformationPage(page);

    // 1. Start fresh, sign in with standard_user / secret_sauce, add Sauce Labs Backpack, open the cart, and select Checkout.
    await loginPage.open();
    await loginPage.loginAs('standard_user', 'secret_sauce');
    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await cartPage.checkout();
    await expect(informationPage.title).toBeVisible();
    await expect(informationPage.firstName).toBeVisible();
    await expect(informationPage.lastName).toBeVisible();
    await expect(informationPage.postalCode).toBeVisible();
    await expect(informationPage.cancelButton).toBeVisible();
    await expect(informationPage.continueButton).toBeVisible();

    // 2. Select Continue without entering any information.
    await informationPage.continue();
    await expect(informationPage.title).toBeVisible();
    await expect(informationPage.errorMessage).toContainText('First Name is required');

    // 3. Enter Taylor as First Name, Tester as Last Name, and 10001 as Zip/Postal Code, then select Continue.
    await informationPage.fillInformation('Taylor', 'Tester', '10001');
    await informationPage.continue();
    const overviewPage = new CheckoutOverviewPage(page);
    await expect(overviewPage.title).toBeVisible();
    await expect(overviewPage.product('Sauce Labs Backpack')).toBeVisible();
    await expect(overviewPage.paymentInformation).toBeVisible();
    await expect(overviewPage.shippingInformation).toBeVisible();
    await expect(overviewPage.itemTotal).toBeVisible();
    await expect(overviewPage.tax).toBeVisible();
    await expect(overviewPage.total).toBeVisible();

    // 4. Select Finish.
    await overviewPage.finish();
    const completePage = new CheckoutCompletePage(page);
    await expect(completePage.title).toBeVisible();
    await expect(completePage.confirmationHeading).toBeVisible();
    await expect(completePage.dispatchMessage).toBeVisible();
    await expect(completePage.cartButton).toBeVisible();
  });
});