import {test, expect} from '@playwright/test';

test('Create Lead', async ({ page }) => {

  // Navigate to the application
  await page.goto('https://login.salesforce.com ')

  await page.locator('#identifier-11').fill('venkatitmec@gmail.com');
  await page.locator('.slds-button.slds-button--brand.slds-button_stretch.slds-m-bottom_x-small.gid-button.slds-m-top--small').click();
  
  await page.locator('#password-14').fill('Amma@2026#'); 
  await page.locator('.slds-button.slds-button--brand.slds-button_stretch.slds-m-bottom_x-small.gid-button.slds-m-top--small').click();

  await page.waitForTimeout(80000); 

  //await page.context().storageState({ path: 'Data/salesforcelogin_1.json' })

  // Click on toggle menu button from the left corner
  await page.locator('.slds-button.slds-context-bar__button.slds-icon-waffle_container.slds-show').click();

  //Click view All and click Sales from App Launcher 
  await page.locator("//button[@type='button']").nth(14).click();

  //Click on Leads tab 
   await page.locator("//p[normalize-space()='Leads']").click(); 

  //Click on New button 
   await page.locator("//button[@name='New']").click(); 

  // Select Salutation dropdown
   await page.locator("#combobox-button-953").click();
   await page.locator("//select[@class='slds-combobox__input slds-input_faux fix-slds-input_faux slds-combobox__input-value']").selectOption({label:'Mr.'})
  
   //Enter the Last Name 

  await page.locator("//input[@placeholder='Last Name']").fill('R');

  //Enter the Company Name  

  await page.locator("#input-1171").fill('HCL Technologies');

  //Click Save and Verify Leads name created
  await page.locator("//button[@name='SaveEdit']").click();

  await page.waitForTimeout(8000);

  await expect(page.locator("//span[@class='toastMessage slds-text-heading--small forceActionsText']")).toHaveText('Lead "R" was created.');


})