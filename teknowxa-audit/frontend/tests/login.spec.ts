import { test, expect } from '@playwright/test';

test.describe('Login Flow', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:3000/login');
    });

    test('should display login form', async ({ page }) => {
        await expect(page.locator('text=Teknowxa Audit')).toBeVisible();
        await expect(page.locator('input[placeholder*="Username"]')).toBeVisible();
        await expect(page.locator('input[placeholder*="Password"]')).toBeVisible();
        await expect(page.locator('button:has-text("Sign In")')).toBeVisible();
    });

    test('should show error for invalid credentials', async ({ page }) => {
        await page.fill('input[placeholder*="Username"]', 'wrong@user.com');
        await page.fill('input[placeholder*="Password"]', 'wrongpass');
        await page.click('button:has-text("Sign In")');

        await expect(page.locator('text=Invalid username or password')).toBeVisible();
    });
});