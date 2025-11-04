import { test, expect } from '@playwright/test';

test('can add a todo item', async ({ page }) => {

    await page.goto('https://demo.playwright.dev/todomvc/');

    const input = page.getByPlaceholder('What needs to be done?');
    await input.click();
    await input.fill('Learn Playwright');
    await input.press('Enter');

    await page.screenshot({ path: 'debug-screenshot.png' });

    await expect(page.getByText('Learn Playwright')).toBeVisible();
});