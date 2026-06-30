import { test, expect } from '@playwright/test';

test('todo tests', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/#/');
    // Add a todo
    const todoInput = await page.getByRole('textbox', { name: 'What needs to be done?' });
    await todoInput.fill('Buy milk');
    await expect(todoInput).toHaveValue('Buy milk');
    await todoInput.press('Enter');

    const todoList = page.locator('.todo-list li', { hasText: 'Buy milk' });
    await expect(todoList).toBeVisible();

    // Filter + chaining
    const todoItem = page.locator('.todo-list li', { hasText: 'Buy milk' });
    await expect(todoItem).toBeVisible();

     // Toggle the item
    await todoItem.locator('.toggle').click();

    // Assertion
    await expect(todoItem).toHaveClass(/completed/);

    const completedButton = page.getByRole('button', { name: 'Clear completed' });
    await completedButton.click();

    // Assertion
    await expect(todoList).not.toBeVisible();    
});