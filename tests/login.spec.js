// filepath: tests/login.spec.js
const { test, expect } = require('@playwright/test');

test.describe('AutomationExercise - Login', () => {
  test('should show error for invalid credentials', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://automationexercise.com/login');
    
    // Fill login form with invalid credentials (use data-qa attributes for specificity)
    await page.locator('[data-qa="login-email"]').fill('test@example.com');
    await page.locator('[data-qa="login-password"]').fill('testpassword123');
    
    // Click login button
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Verify error message is displayed
    const errorMessage = page.getByText('Your email or password is incorrect!');
    await expect(errorMessage).toBeVisible();
  });

  test('should display login form elements', async ({ page }) => {
    // Navigate to login page
    await page.goto('https://automationexercise.com/login');
    
    // Verify login form is visible
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    
    // Verify email and password fields (use data-qa attributes)
    await expect(page.locator('[data-qa="login-email"]')).toBeVisible();
    await expect(page.locator('[data-qa="login-password"]')).toBeVisible();
    
    // Verify login button
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    
    // Verify signup section is visible
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
  });
});