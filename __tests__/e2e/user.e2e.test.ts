import { test, expect } from '@playwright/test';

test.describe('User Management End-to-End Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'adminPassword');
    await page.click('button[type="submit"]');
    await page.goto('/user-management');
  });

  test('should display list of users', async ({ page }) => {
    const users = await page.$$eval('.user-list-item', items => items.map(item => item.textContent));
    expect(users.length).toBeGreaterThan(0);
  });

  test('should create a new user', async ({ page }) => {
    await page.click('button#add-user');
    await page.fill('input[name="username"]', 'newuser');
    await page.fill('input[name="email"]', 'newuser@example.com');
    await page.fill('input[name="password"]', 'newUserPassword');
    await page.click('button#save-user');
    const newUser = await page.locator('.user-list-item:has-text("newuser")');
    await expect(newUser).toBeVisible();
  });
});