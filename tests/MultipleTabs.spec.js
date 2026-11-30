const { expect, test } = require('@playwright/test');

test('Multiple_Tabs', async ({ browser }) => {
    const browserContext = await browser.newContext();

    try {
        const page1 = await browserContext.newPage();
        const page2 = await browserContext.newPage();
        const page3 = await browserContext.newPage();

        await page1.goto('https://rahulshettyacademy.com/AutomationPractice/');
        await page2.goto('https://www.rahulshettyacademy.com/seleniumPractise/#/');
        await page3.goto('https://www.rahulshettyacademy.com/AutomationPractice/');

        const pages = browserContext.pages();
        expect(pages).toHaveLength(3);

        const secondPage = pages[1];
        console.log(await secondPage.title());
        await expect(secondPage).toHaveURL(/seleniumPractise/);
    } finally {
        await browserContext.close();
    }
});
