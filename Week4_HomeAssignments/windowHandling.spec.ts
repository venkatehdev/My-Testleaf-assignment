import { test, expect } from '@playwright/test';

test('window handling', async ({ page, context }) => {
    await page.goto('http://leaftaps.com/opentaps/control/main');


    // Enter the username
    await page.locator('#username').fill('demosalesmanager');

    // Enter the password
    await page.locator('#password').fill('crmsfa');

    // Click the Login button
    await page.locator('.decorativeSubmit').click();

    // Click CRM/SFA
    await page.locator('#label').click();


    // Click Leads
    await page.getByRole('link', { name: 'Leads' }).click();

    // Click Merge Leads
    await page.getByRole('link', { name: 'Merge Leads' }).click();

    // Click From Lead widget
    let parentWindow = context.waitForEvent('page')

    await page.getByAltText('Lookup').nth(0).click();

    //await page.locator('//a[@id=\'ext-gen613\']//img').click()

    // Select the first resulting lead id
    let childWindow = await parentWindow;
    await childWindow.waitForLoadState('domcontentloaded');

    await page.getByRole('link', { name: '10243' }).click();


    // Click To Lead widget
    await page.bringToFront()

    await page.getByAltText('Lookup').nth(1).click();
    let parentWindow2 = context.waitForEvent('page')


    let childWindow1 = await parentWindow2;
    await childWindow1.waitForLoadState('domcontentloaded');

    // Select the second resulting lead id
     await page.getByRole('link', { name: '10243' }).click();


    // Click Merge button
    await page.bringToFront()

    await page.getByRole('link', { name: 'Merge' }).click();

    // Get the message and type of the alert  // Accept the alert

    page.once('dialog', async (alert) => {

        let alertType = alert.type();
        console.log("Alert Type: " + alertType);

        let alertMessage = alert.message();
        console.log("Alert Message: " + alertMessage);

        await alert.accept();

    })


    // Click Merge button
    await page.getByRole('link', { name: 'Merge' }).click();

    // Assert the title of the page
    let pageTitle = await page.title();
    console.log("Page Title: " + pageTitle);

    await expect(page).toHaveTitle('Merge Lead | opentaps CRM');

})