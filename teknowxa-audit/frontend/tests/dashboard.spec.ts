import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
    test.beforeEach(async ({ page }) => {
        // Login first
        await page.goto('http://localhost:3000/login');
        await page.fill('input[placeholder*="Username"]', 'admin@teknowxa.com');
        await page.fill('input[placeholder*="Password"]', 'Admin@123');
        await page.click('button:has-text("Sign In")');
        await page.waitForURL('http://localhost:3000/dashboard');
    });

    test('should show command center header', async ({ page }) => {
        await expect(page.locator('text=COMMAND CENTER')).toBeVisible();
        await expect(page.locator('text=Teknowxa · v3.2.1')).toBeVisible();
    });

    test('should display stats cards', async ({ page }) => {
        await expect(page.locator('text=Total Logs')).toBeVisible();
        await expect(page.locator('text=Success Rate')).toBeVisible();
        await expect(page.locator('text=Open Findings')).toBeVisible();
        await expect(page.locator('text=Active Rules')).toBeVisible();
    });

    test('should navigate to users page', async ({ page }) => {
        await page.click('text=Users');
        await expect(page).toHaveURL(/.*users/);
        await expect(page.locator('text=User Management')).toBeVisible();
    });
});