import {test, expect} from '@playwright/test';

test('Edit Lead', async ({ page }) => {

    // Navigate to the application  
  await page.goto('https://leaftaps.com/opentaps/control/main');
    
 // Enter the username 

 await page.locator('#username').fill('Demosalesmanager');
//Enter the password 

await page.locator('#password').fill('crmsfa');

//Click Login 
await page.locator('.decorativeSubmit').click();

//Click CRM/SFA link 

await page.locator('#label').click();

//Click Leads link 
await page.locator("//a[normalize-space()='Leads']").click();


//Click on Create Lead 
await page.locator("//a[normalize-space()='Create Lead']").click();

//Enter company name 
await page.locator('#createLeadForm_companyName').fill('HCL Technologies');

//Enter first name 
await page.locator('#createLeadForm_firstName').fill('Venkatesh');

//Enter last name 
await page.locator('#createLeadForm_lastName').fill('Devan');

//Click on Create Lead button   
await page.locator("//input[@value='Create Lead']").click();


//Click Edit 
await page.locator("//a[normalize-space()='Edit']").click();


//Change the company name 
await page.locator('#updateLeadForm_companyName').fill('HCL Technologies Pvt Ltd');

//Click Update 
await page.locator("//input[@name='submitButton']").click();
//await expect(page.locator('#viewLead_companyName_sp')).toHaveText('HCL Technologies Pvt Ltd');





})