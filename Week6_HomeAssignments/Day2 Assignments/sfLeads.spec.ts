import { viewLead } from "../Pages/salesforce_leadsPage"
import {test} from "@playwright/test"

test('create Lead using Page Object Model ',async ({page}) => {

let Object=new viewLead(page)

//login Page
await Object.loadUrl("https://orgfarm-ff07373a22-dev-ed.develop.my.salesforce.com/")
await Object.enterUsername("venkatitmec@gmail.com")
await Object.clickonLoginButton1()
await Object.enterPassword("Amma@2026#")
await Object.clickonLoginButton2()

//Home Page
await Object.clickOnAppLauncher()
await Object.searchForLead()
await Object.clickOnLeadsButton()

//Lead page
await Object.clickOnNewButton()
await Object.mandatoryFields()
await Object.clickOnSaveButton()

//View Page
await Object.verifyLeadName()
})

//Output//
/*Lead created successfully

  1 passed (28.1s) */