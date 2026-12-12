import { Locator, Page } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly title: Locator;
  readonly paymentInformation: Locator;
  readonly shippingInformation: Locator;
  readonly itemTotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Checkout: Overview', { exact: true });
    this.paymentInformation = page.getByText('SauceCard #31337', { exact: true });
    this.shippingInformation = page.getByText('Free Pony Express Delivery!', { exact: true });
    this.itemTotal = page.getByText('Item total: $29.99', { exact: true });
    this.tax = page.getByText('Tax: $2.40', { exact: true });
    this.total = page.getByText('Total: $32.39', { exact: true });
    this.finishButton = page.getByRole('button', { name: 'Finish' });
  }

  product(name: string): Locator {
    return this.page.getByText(name, { exact: true });
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
