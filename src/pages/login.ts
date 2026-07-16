import{expect} from  '@playwright/test'
import{Page} from "playwright"

export class LoginPage{
    page:Page;
    baseUrl: string;
    userName: string;
    passWord: string;

    constructor(page:Page) {
        this.page = page
        this.baseUrl = process.env.BASE_URL || ''
        this.userName = process.env.USER_NAME || ''
        this.passWord = process.env.PASS_WORD || ''

    }

    async userLogin() {

        await this.page.goto(`${this.baseUrl}/Login`)
        await this.page.getByRole('textbox', { name: 'Username' }).fill(this.userName)
        await this.page.getByRole('textbox', { name: 'Password' }).fill(this.passWord)
        await this.page.getByRole('button', { name: 'Login' }).click()
               
        await this.page.locator('[class="rz-menu rz-profile-menu"]').waitFor({ state: 'visible', timeout: 60000 })
        await expect(this.page.locator('[class="rz-menu rz-profile-menu"]')).toBeVisible()
        

    }
}