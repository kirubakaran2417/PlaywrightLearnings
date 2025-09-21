import {test, expect} from '../miscellaneous/fixture.spec.js';

test('Test 1: Verify Add to cart @smoke', async ({ page }) => {
    expect(await page.isVisible('#add-to-cart-sauce-labs-backpack')).toBeTruthy();
});

test('Test 2: Verify Continue Shopping link', async ({ page }) => {
    await page.click('.shopping_cart_link');
    expect(await page.isVisible('#continue-shopping')).toBeTruthy();
});