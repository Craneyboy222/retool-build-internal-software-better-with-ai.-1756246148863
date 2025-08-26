import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'securePassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/home');
  });

  test('should fail login with invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'invalid@example.com');
    await page.fill('input[name="password"]', 'wrongPassword');
    await page.click('button[type="submit"]');
    await expect(page.locator('.error-message')).toBeVisible();
  });

  test('should logout successfully', async ({ page }) => {
    await page.goto('/home');
    await page.click('button#logout');
    await expect(page).toHaveURL('/login');
  });
});