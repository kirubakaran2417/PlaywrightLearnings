import {test, expect} from '@playwright/test';

test.describe('Products tests', () => {
    test.beforeEach(async ({ page }) => {
        // This will run before each test in this describe block.
        await page.goto('https://saucedemo.com/');
        await page.fill('#user-name', 'standard_user');
        await page.fill('#password', 'secret_sauce');
        await page.click('#login-button');                                                                                                                                          
    });
    
    test('Test 1: Verify Add to cart @smoke', async ({ page }) => {
        expect(await page.isVisible('#add-to-cart-sauce-labs-backpack')).toBeTruthy();
    });
    
    test.skip('Test 2: Verify Continue Shopping link', async ({ page }) => {
        await page.click('.shopping_cart_link');
        expect(await page.isVisible('#continue-shopping')).toBeTruthy();
    });
});