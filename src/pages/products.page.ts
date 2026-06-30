import { expect, Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly title: Locator;

  constructor(private page: Page) {
    this.title = page.getByTestId('title');
  }

  async isLoaded() {
    await expect(this.title).toBeVisible();
  }
}
