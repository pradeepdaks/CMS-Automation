import{expect} from  '@playwright/test'
import{Page} from "playwright"

export class LoginPage{
    page:Page

    constructor(page:Page) {
        this.page = page

    }

    async userLogin() {

        await this.page.goto('https://testcms.reco-claims.ca/Login')
        await this.page.getByRole('textbox', { name: 'Username' }).fill('info+programmanager@xlgclaims.com')
        await this.page.getByRole('textbox', { name: 'Password' }).fill('Test1234!')
        await this.page.getByRole('button', { name: 'Login' }).click()
               
        await this.page.locator('[class="rz-menu rz-profile-menu"]').waitFor({ state: 'visible', timeout: 60000 })
        await expect(this.page.locator('[class="rz-menu rz-profile-menu"]')).toBeVisible()
        

    }
}