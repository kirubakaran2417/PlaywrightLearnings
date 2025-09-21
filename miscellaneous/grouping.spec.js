import { test, expect } from '@playwright/test';

test.describe('Grouping tests', () => {
  test('Test 1: Verify page title', async ({ page }) => {
    await page.goto('https://Google.com');
    const title = await page.title();
    expect(title).toBe('Google');
  });

  test('Test 2: Verify element visibility', async ({ page }) => {
    await page.goto('https://Google.com');
    const moreInfoLink = page.locator('.gLFyf');
    await expect(moreInfoLink).toBeVisible();
  });

});