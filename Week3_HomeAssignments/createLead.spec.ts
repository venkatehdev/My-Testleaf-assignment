import {test, expect} from '@playwright/test';

test('Create Lead', async ({ page }) => {
  // Navigate to the application
  await page.goto('https://login.salesforce.com ')

  await page.locator('#identifier-11').fill('venkatitmec@gmail.com');
  await page.locator('.slds-button.slds-button--brand.slds-button_stretch.slds-m-bottom_x-small.gid-button.slds-m-top--small').click();
  
  await page.locator('#password-14').fill('Amma@2026#'); 
  await page.locator('.slds-button.slds-button--brand.slds-button_stretch.slds-m-bottom_x-small.gid-button.slds-m-top--small').click();

  await page.waitForTimeout(80000); 

  // Click on toggle menu button from the left corner

  await page.locator('.slds-button.slds-context-bar__button.slds-icon-waffle_container.slds-show').click();

  //Click view All and click Sales from App Launcher 

  await page.locator("(//button[@type='button'])[14]").click();
  //Click on Leads tab 



})