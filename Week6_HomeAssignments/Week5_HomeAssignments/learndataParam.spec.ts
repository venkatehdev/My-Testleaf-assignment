import { test, expect } from "@playwright/test"
import Data from "../../../Data/dataParam.json"         //importing the data from json file
test('Data Parameterizarion', async ({ page }) => {
    await page.goto('https://leaftaps.com/opentaps/control/main')
    await page.getByRole('textbox', { name: 'Username' }).fill(Data.username)
    await page.getByRole('textbox', { name: 'Password' }).fill(Data.password)
    await page.getByRole('button', { name: 'Login' }).click()
    await page.locator('//div[@id="button"]').click()
    await page.locator('//a [text()="Create Lead"]').click()
    await page.locator('//input[@id="createLeadForm_companyName"]').fill("Data Param")
    await page.locator('//input[@id="createLeadForm_firstName"]').fill("Venkatesh")
    await page.locator('//input[@id="createLeadForm_lastName"]').fill("Devan")
    await page.locator('//select[@name="marketingCampaignId"]').selectOption({ value: "DEMO_MKTG_CAMP" })
    // locating the marketing campaigns options
    const options = page.locator('//select[@name="marketingCampaignId"]/option')
    //Storing all the innertexts in the variable
    const campaignNames = await options.allInnerTexts()
    //Printing the count of the marketing campaign 
    console.log(`Total Marketing campaigns: ${campaignNames.length}`)
    //Printing all the values from the marketing campaign
    for (const name of campaignNames) {
        console.log(name)
    }
    await page.locator('//select[@name="industryEnumId"]').selectOption({ index: 6 })
    await page.locator('//select[@name="currencyUomId"]').selectOption({ label: "INR - Indian Rupee" })
    let state = await page.locator('//select[@name="generalCountryGeoId"]').selectOption({ label: "India" })
    await page.locator('//select[@name="generalStateProvinceGeoId"]').selectOption({ label: "TAMILNADU" })
    const options1 = page.locator('//select[@name="generalStateProvinceGeoId"]/option')
    const statenames = await options1.allInnerTexts()
    console.log(`Total states: ${statenames.length}`)
    for (const state of statenames) {
        console.log(state)
    }
    await page.locator('//input[@name="submitButton"]').click()
    // Assertion - Verify Lead Created Successfully
    await expect(page.locator('#viewLead_firstName_sp')).toHaveText('Venkatesh')
    await expect(page.locator('#viewLead_lastName_sp')).toHaveText('Devan')
    console.log("Lead created successfully")
})

