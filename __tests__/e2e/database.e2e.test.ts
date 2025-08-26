import { test, expect } from '@playwright/test';

test.describe('End-to-End Database Tests', () => {
  test('should allow user to create and view a project', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');

    await page.click('text=Create Project');
    await page.fill('input[name="projectName"]', 'Test Project');
    await page.click('text=Save');

    await page.waitForSelector('text=Test Project');
    const projectName = await page.textContent('text=Test Project');
    expect(projectName).toEqual('Test Project');
  });

  // Additional E2E tests for other workflows
});