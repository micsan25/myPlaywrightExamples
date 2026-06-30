import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/fixtures';

test.describe('Login Page Tests', () => {
  test('valid Login using fixtures', async ({ loginPage, productsPage }) => {
    await loginPage.goto(); 
    await loginPage.login('standard_user', 'secret_sauce'); 

    await productsPage.isLoaded();
  });

  test('invalid credentials', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_password');

    await expect(loginPage.errorButton).toBeVisible();
    await loginPage.errorButton.click();
    await expect(loginPage.errorButton).not.toBeVisible();
  });
});