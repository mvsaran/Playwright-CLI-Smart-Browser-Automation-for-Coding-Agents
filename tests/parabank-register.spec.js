// filepath: tests/parabank-register.spec.js
const { test, expect } = require('@playwright/test');

test.describe('ParaBank - Registration', () => {
  test('should register a new user successfully', async ({ page }) => {
    // Generate unique username with timestamp
    const uniqueId = Date.now();
    
    // Navigate directly to registration page
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    
    // Fill registration form
    await page.locator('[id="customer.firstName"]').fill('John');
    await page.locator('[id="customer.lastName"]').fill('Doe');
    await page.locator('[id="customer.address.street"]').fill('123 Main Street');
    await page.locator('[id="customer.address.city"]').fill('New York');
    await page.locator('[id="customer.address.state"]').fill('NY');
    await page.locator('[id="customer.address.zipCode"]').fill('10001');
    await page.locator('[id="customer.phoneNumber"]').fill('555-1234');
    await page.locator('[id="customer.ssn"]').fill('1234');
    await page.locator('[id="customer.username"]').fill(`johndoe${uniqueId}`);
    await page.locator('[id="customer.password"]').fill('password123');
    await page.locator('#repeatedPassword').fill('password123');
    
    // Click Register button
    await page.getByRole('button', { name: 'Register' }).click();
    
    // Wait for navigation and verify successful registration
    await page.waitForLoadState('networkidle');
    
    // Verify success message
    await expect(page.getByText('Your account was created successfully')).toBeVisible({ timeout: 15000 });
    await expect(page.getByText('You are now logged in')).toBeVisible();
  });
});