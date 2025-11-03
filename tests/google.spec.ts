import { test, expect} from '@playwright/test'

test('Google has Search button', async ({ page }) => {

    await page.goto('https://www.google.com');

    await expect(page.getByRole('button', { name: 'Google Search'})).toBeVisible();
});