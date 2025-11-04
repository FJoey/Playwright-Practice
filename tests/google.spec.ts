import { test, expect } from '@playwright/test'

test('Google has Search button', async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page.getByRole('button', { name: 'Google Search'})).toBeVisible();
});

test('Google can Search', async ({ page }) => {

    await page.goto('https://www.google.com');

    // Fill the search box and press Enter
    await page.getByRole('combobox', { name: 'Search' }).fill('Playwright');
    await page.getByRole('combobox', { name: 'Search' }).press('Enter');
    
    // Wait for URL to change (confirms navigation happened)
    await page.waitForURL('**/search?q=Playwright*');
    
    // Verify we're on the search results page
    await expect(page).toHaveURL(/search\?q=Playwright/);
});