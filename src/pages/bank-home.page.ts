import { expect, Page, Locator } from '@playwright/test';

class BankHomePage {
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly logInButton: Locator;
  readonly customerLoginHeader: Locator;

  private readonly UI_URL = 'https://parabank.parasoft.com/parabank/index.htm';

  constructor(private page: Page) {
    this.usernameField = page.locator('input[name="username"]');
    this.passwordField = page.locator('input[name="password"]');
    this.logInButton = page.locator('input.button[value="Log In"]');
    this.customerLoginHeader = page.locator('h2', { hasText: 'Customer Login' });
  }

  async goto() {
    await this.page.goto(this.UI_URL);
  }

  async login(username: string, password: string) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.logInButton.click();
  }

  async isLoaded() {
    await expect(this.customerLoginHeader).toBeVisible();
  }
}

export { BankHomePage };
export default BankHomePage;