import {test as base} from '@playwright/test';

const test = base.extend({
    login: async ({ page }, use) => {
        await page.goto('https://mycontactform.com');
        await page.fill('#user', 'bharath');
        await page.fill('#pass', 'admin@123');
        await page.click('input[type="submit"]');
        await use(page);
    }
});

export { test };