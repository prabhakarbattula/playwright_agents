import type { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly sortDropdown: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly cartButton: Locator;
  readonly menuButton: Locator;
  readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Products', { exact: true });
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.productCards = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.cartButton = page.getByRole('button', { name: /^Cart/ });
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  productCard(name: string): Locator {
    return this.productCards.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  productActionButton(name: string, action: 'Add to cart' | 'Remove'): Locator {
    return this.productCard(name).getByRole('button', { name: action });
  }

  async addProductToCart(name: string): Promise<void> {
    await this.productActionButton(name, 'Add to cart').click();
  }

  async removeProductFromCart(name: string): Promise<void> {
    await this.productActionButton(name, 'Remove').click();
  }

  async openProductDetails(name: string): Promise<void> {
    // The image and title links share a name; both belong to this card.
    await this.productCard(name)
      .getByRole('button', { name: `View details for ${name}` })
      .first()
      .click();
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.sortDropdown.selectOption('lohi');
  }

  async openCart(): Promise<void> {
    await this.cartButton.click();
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
