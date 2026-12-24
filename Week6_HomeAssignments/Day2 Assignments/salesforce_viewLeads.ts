import {expect} from "@playwright/test"
import { LeadPage} from "./leadPage";

export class ViewLead extends LeadPage{
async verifyLeadName()
{
await expect(this.page.locator('(//slot[@name="primaryField"])[2]')).toContainText("Testleaf_lead_POM")
console.log("Lead created successfully")
}
}