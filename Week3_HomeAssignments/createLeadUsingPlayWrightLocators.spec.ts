import {test, expect} from '@playwright/test';


  test('Create a Lead Using PlayWright Locators', async ({page}) => {

    //Navigate to the URL: http://leaftaps.com/opentaps/control/main 
    await page.goto('https://leaftaps.com/opentaps/control/main');
    

    //Enter the username as Demosalesmanager 
    await page.getByRole('textbox',{name:'Username'}).fill('Demosalesmanager');

    //Enter the password as crmsfa 

    await page.getByRole('textbox',{name:'Password'}).fill('crmsfa');

    //Click the Login button 

    await page.getByRole('button',{name:'Login'}).click();

    await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform');


    //Click CRM/SFA 
    await page.getByRole('link',{name:'CRM/SFA'}).click();


    //Click Leads 

    await page.getByRole('link',{name:'Leads'}).click();

    //Click Create Lead 

    await page.getByRole('link',{name:'Create Lead'}).click();

    // Fill the Company Name

    await page.locator('#createLeadForm_companyName').fill('HCL Technologies');

    // Fill the First Name

    await page.locator('#createLeadForm_firstName').fill('Venkatesh Devan');

    // Fill the Last Name

    await page.locator('#createLeadForm_lastName').fill('R');

    // Fill the Salutation 

    await page.locator('#createLeadForm_personalTitle').fill('Mr');

    //Fill the Title

    await page.locator('#createLeadForm_generalProfTitle').fill('Software Engineer');

    // Fill the Annual Revenue 

   await page.locator('#createLeadForm_annualRevenue').fill('1000000');

    //Fill the Department 

    await page.locator('#createLeadForm_departmentName').fill('IT');
    //Fill the Phone Number 
     await page.locator('#createLeadForm_primaryPhoneNumber').fill('9876543210');

    
    //Click Create Lead button 
   await page.getByRole('button',{name:'Create Lead'}).click();

    


  })