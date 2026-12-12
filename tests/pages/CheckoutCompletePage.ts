import { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly title: Locator;
  readonly confirmationHeading: Locator;
  readonly dispatchMessage: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    this.title = page.getByText('Checkout: Complete!', { exact: true });
    this.confirmationHeading = page.getByRole('heading', { name: 'Thank you for your order!' });
    this.dispatchMessage = page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!', { exact: true });
    this.cartButton = page.getByRole('button', { name: 'Cart, empty' });
  }
}
