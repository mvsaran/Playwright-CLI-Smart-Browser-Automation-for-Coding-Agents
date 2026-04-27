// filepath: tests/todo-add.spec.js
const { test, expect } = require('@playwright/test');

test.describe('TodoMVC - Add Todo', () => {
  test('should add a new todo item', async ({ page }) => {
    // Navigate to TodoMVC app
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Get the todo input field
    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    
    // Verify the input is visible and empty
    await expect(todoInput).toBeVisible();
    await expect(todoInput).toBeEmpty();
    
    // Type a new todo item
    await todoInput.fill('Buy groceries');
    
    // Press Enter to submit
    await todoInput.press('Enter');
    
    // Verify the todo was added
    const todoItem = page.locator('li').filter({ hasText: 'Buy groceries' });
    await expect(todoItem).toBeVisible();
    
    // Verify the item count shows "1 item left"
    const itemCount = page.locator('strong').first();
    await expect(itemCount).toHaveText('1');
  });

  test('should add multiple todo items', async ({ page }) => {
    // Navigate to TodoMVC app
    await page.goto('https://demo.playwright.dev/todomvc');
    
    const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
    
    // Add first todo
    await todoInput.fill('Buy groceries');
    await todoInput.press('Enter');
    
    // Add second todo
    await todoInput.fill('Walk the dog');
    await todoInput.press('Enter');
    
    // Add third todo
    await todoInput.fill('Read a book');
    await todoInput.press('Enter');
    
    // Verify all todos are present
    await expect(page.locator('li').filter({ hasText: 'Buy groceries' })).toBeVisible();
    await expect(page.locator('li').filter({ hasText: 'Walk the dog' })).toBeVisible();
    await expect(page.locator('li').filter({ hasText: 'Read a book' })).toBeVisible();
    
    // Verify item count shows "3 items left"
    const itemCount = page.locator('strong').first();
    await expect(itemCount).toHaveText('3');
  });
});