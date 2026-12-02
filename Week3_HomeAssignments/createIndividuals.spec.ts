import {test, expect} from '@playwright/test';

test('Create Individuals', async ({ page }) => {   

// Login to https://login.salesforce.com 
await page.goto('https://login.salesforce.com')

  await page.locator('#identifier-11').fill('venkatitmec@gmail.com');
  await page.locator('.slds-button.slds-button--brand.slds-button_stretch.slds-m-bottom_x-small.gid-button.slds-m-top--small').click();
  
  await page.locator('#password-14').fill('Amma@2026#'); 
  await page.locator('.slds-button.slds-button--brand.slds-button_stretch.slds-m-bottom_x-small.gid-button.slds-m-top--small').click();

  await page.waitForTimeout(80000); 


// Click on the toggle menu button from the left corner 
 await page.locator('.slds-button.slds-context-bar__button.slds-icon-waffle_container.slds-show').click();

// Click View All and click Individuals from App Launcher 
 await page.locator("//button[@type='button']").nth(14).click();

// Click on the Dropdown icon in the Individuals tab 
await page.locator("//p[normalize-space()='Individuals']").click();

// Click on New Individual 
await page.locator("//div[@title='New']").click();

// Enter the Last Name 
await page.locator("//input[@placeholder='Last Name']").fill('R');
await page.locator("#combobox-button-953").click();
await page.locator("//select[@class='slds-combobox__input slds-input_faux fix-slds-input_faux slds-combobox__input-value']").selectOption({label:'Mr.'})
  

// Click save and verify Individuals Name 
await page.locator("//button[@name='SaveEdit']").click();

await page.waitForTimeout(8000);
 await expect(page.locator("//span[@class='toastMessage slds-text-heading--small forceActionsText']")).toHaveText('Individual "R" was created.');



})