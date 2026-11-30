import { test, expect } from '@playwright/test';

test('Automating JavaScript Prompt Dialog using Playwright', async ({ page }) => {

    // Navigate to the application
    await page.goto('https://www.leafground.com/alert.xhtml');


    //Click on "Prompt Dialog"
    page.on('dialog', async (dialog) => {

        let alertType = dialog.type();
        console.log(`Dialog type: ${alertType}`);

        let alertMessage = dialog.message();
        console.log(`Dialog message: ${alertMessage}`);


        if (alertType === 'prompt') {
            //Enter the value "Playwright" in the prompt using the accept() method
            await dialog.accept('Playwright');
        } else {
            await dialog.dismiss();
        }

    })

    await page.locator('(//span[text()="Show"])[5]').click();

})