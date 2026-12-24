import { Page, chromium } from "@playwright/test"

export class LoginPage {
    page: Page
    constructor(salesforcePage: Page) {
        this.page = salesforcePage

    }

    async loadUrl(url: string) {

        await this.page.goto(url)

    }

    async enterUsername(username: string) {

        await this.page.locator('#username').fill(username)
    }
    async clickonLoginButton1() {

        await this.page.locator('#Login').click()

    }
    async enterPassword(password: string) {

        await this.page.locator('#password').fill(password)
    }
    async clickonLoginButton2() {
        await this.page.locator('#Login').click()
    }
}