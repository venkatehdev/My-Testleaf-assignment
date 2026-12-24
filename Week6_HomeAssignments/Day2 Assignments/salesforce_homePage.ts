import { LoginPage } from "./loginPage"

export class HomePage extends LoginPage {


    async clickOnAppLauncher() {
        await this.page.locator('//button[@class="slds-button slds-context-bar__button slds-icon-waffle_container slds-show"]').click()
    }
    async searchForLead() {
        await this.page.getByPlaceholder("Search apps and items...").fill("Leads")
    }
    async clickOnLeadsButton() {
        await this.page.getByText('Leads', { exact: true }).click();
    }
}