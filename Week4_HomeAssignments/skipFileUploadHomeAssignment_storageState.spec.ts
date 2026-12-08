///<reference types="node"/>
import { test, expect } from "@playwright/test"

import path from 'path';
test.use({

    storageState: 'Data/sflogin_state.json'

})

test('storageState to skip the login', async ({ page }) => {

    //await page.goto("https://login.salesforce.com/")

    await page.goto("https://orgfarm-c27774d796-dev-ed.develop.lightning.force.com/lightning/n/devedapp__Welcome")


    // - Click App Launcher icon 
    await page.getByRole('button', { name: 'App Launcher' }).click();

    // - Click View All 
    await page.getByRole('button', { name: 'View All Applications' }).click();

    // - Enter Accounts in App Launcher search box 
    await page.getByRole('combobox', { name: 'Search apps or items...' }).fill('Accounts');

    // - Click Accounts 
    await page.getByRole('link', { name: 'Accounts' }).click();


    // - Click New 
    await page.getByRole('button', { name: 'New' }).click();

    // - Enter Account Name
    await page.getByRole('textbox', { name: 'Account Name' }).fill('Venkat IT MEC');

    // - Select Warm from the Rating dropdown
    await page.getByRole('combobox', { name: 'Rating' }).click();
    await page.locator('//span[@title="Warm"]').click();


    // - Select Prospect from the Type dropdown 
    await page.getByRole('combobox', { name: 'Type' }).click();
    await page.waitForTimeout(3000)
    await page.getByText('Prospect').click();


    // - Select Banking from the Industry dropdown 
    await page.getByRole('combobox', { name: 'Industry' }).click();
    await page.getByText('Banking').click();


    // - Select Public from the Ownership dropdown 
    await page.getByRole('combobox', { name: 'Ownership' }).click();
    await page.getByText('Public').click();


    // - Click Save 
    await page.getByRole('button', { name: 'Save' }).click();


    // - Assert the Account created 
    await expect(page.locator('//*[@class=\'toastMessage slds-text-heading--small forceActionsText\']')).toContainText('Account "Venkat ITMEC" was created.');

    // - Upload files  
    let fileupload = page.waitForEvent('filechooser')
    await page.locator('//span[@part="button"]').click()

    let upload = await fileupload
    await upload.setFiles(path.join(__dirname, '../../../Data/Image1.jpg'))

    // - Click Done and assert the uploaded file

    await page.getByRole('button', { name: 'Done' }).click();
    await expect(page.locator('.toastMessage.slds-text-heading--small.forceActionsText')).toContainText('1 file was added to the Account.');


})
