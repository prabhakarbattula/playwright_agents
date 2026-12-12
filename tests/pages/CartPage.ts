import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly title: Locator;
  readonly cartButton: Locator;
  readonly itemRows: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Your Cart', { exact: true });
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.itemRows = page.locator('.cart_item');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  item(name: string): Locator {
    return this.itemRows.filter({ has: this.page.getByText(name, { exact: true }) });
  }

  itemQuantity(name: string): Locator {
    return this.item(name).locator('.cart_quantity');
  }

  async removeProduct(name: string): Promise<void> {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
