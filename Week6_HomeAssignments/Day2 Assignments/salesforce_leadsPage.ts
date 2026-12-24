import { HomePage } from "./homePage"

export class LeadPage extends HomePage {


    async clickOnNewButton() {
        await this.page.getByRole('button', { name: "New" }).click()
    }
    async mandatoryFields() {
        await this.page.getByRole('combobox', { name: 'Salutation' }).click();
        await this.page.getByText('Ms.', { exact: true }).click();
        await this.page.locator('//input[@name="lastName"]').fill("Testleaf_lead_POM")
        await this.page.locator('//input[@name="Company"]').fill("Testleaf_company_POM")

    }
    async clickOnSaveButton() {
        await this.page.locator('//button[text()="Save"]').click()
    }
}