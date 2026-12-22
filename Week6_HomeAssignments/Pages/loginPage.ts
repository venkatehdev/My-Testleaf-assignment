import { BasePage } from "./basePage";


class loginPages extends BasePage {

    verifyPage() {
        console.log("Login Page Verified ")
    }

    enterUsername() {
        console.log("Username Entered")
    }
    enterPassword() {
        console.log("Password Entered")
    }
    clickLogin() {
        console.log("Login Button Clicked ")
    }

}

let login= new loginPages()
login.waitForPageLoad()
login.verifyPage()
login.enterUsername()
login.enterPassword()
login.clickLogin()
login.getPageTitle()
