import { CommonPage } from "./common";
import { Page } from "@playwright/test";
import { expect } from "@playwright/test";

export class UsersPage extends CommonPage {

    page: Page

    constructor(page: Page) {
        super(page)
        this.page = page
    }

    async verifyUserPage() {

        await expect(this.page.getByRole('heading', { name: 'Users' })).toBeVisible()
        await this.page.waitForTimeout(3000)


        //await page.getByRole('heading', { name: 'Users' })

    }

    async verifyUserCreationdetails() {
        await this.page.getByRole('button', { name: /add_circle_outline Add/i }).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByRole('button', { name: /add_circle_outline Add/i }).click()
        await this.page.waitForTimeout(3000)
        await this.page.locator('[name="Email"]').fill('pradeep1@example.com')
        await this.page.waitForTimeout(1000)
        await this.page.locator('[name="UserFullName"]').fill('Pradeep')
        await this.page.waitForTimeout(1000)
        await this.page.locator('[name="Password"]').fill('Test1234!')
        await this.page.waitForTimeout(1000)
        await this.page.locator('[name="ConfirmPassword"]').fill('Test1234!')
        await this.page.waitForTimeout(1000)
        await this.page.locator('div.rz-chkbox-box:visible').click()
        await this.page.getByRole('button', { name: /save Save/i }).click()
        await this.page.waitForTimeout(3000)
        //based on the tutor,no need to create a new user due to 
        // application implementation in progres.

    }

    async verifyValidationFieldsareempty() {
        await this.page.getByRole('button', { name: /add_circle_outline Add/i }).waitFor({ state: 'visible', timeout: 60000 })
        await this.page.getByRole('button', { name: /add_circle_outline Add/i }).click()
        await this.page.waitForTimeout(3000)
        await this.page.locator('[name="Email"]').fill('pradeep1@example.com')
        await this.page.waitForTimeout(1000)
        await this.page.locator('[name="UserFullName"]').fill('Pradeep')
        await this.page.waitForTimeout(1000)
        await this.page.locator('div.rz-chkbox-box:visible').click()
        await this.page.getByRole('button', { name: /save Save/i }).click()
        await this.page.waitForTimeout(3000)


    }

    async verifyNameHeaderfilter() {
        const nameHeader = this.page.getByRole('columnheader', { name: /Name/i })
        const filterIcon = nameHeader.locator('i[class*="filter"], .rzi.rz-grid-filter-icon').first()
        await filterIcon.waitFor({ state: 'visible', timeout: 60000 })
        await filterIcon.click()
        const filterInput = this.page.getByRole('textbox').nth(3)
        await expect(filterInput).toBeVisible()
        await this.page.waitForTimeout(6000)
        await filterInput.fill('Test6')
        await this.page.waitForTimeout(1000)

        await this.page.getByRole('button', { name: /apply/i }).click()
        await expect(this.page.locator('tbody')).toContainText('Test6')
    }
     //Verify Validation messages should be displayed for all mandatory fields
    async verifyValidationmessagesdisplayed (){
        const nameHeader = this.page.getByRole('columnheader', { name: /Name/i })
        const filterIcon = nameHeader.locator('i[class*="filter"], .rzi.rz-grid-filter-icon').first()
        await filterIcon.waitFor({ state: 'visible', timeout: 60000 })
        await filterIcon.click()
        const filterInput = this.page.getByRole('textbox').nth(3)
        await expect(filterInput).toBeVisible()
        await this.page.waitForTimeout(6000)
        await filterInput.fill('Test6')
        await this.page.waitForTimeout(1000)
        await this.page.getByRole('button', { name: /apply/i }).click()
        await expect(this.page.locator('tbody')).toContainText('Test6')
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().waitFor({ state: 'visible', timeout: 6000})
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().click()
        await this.page.waitForTimeout(60000)
        await this.page.evaluate(() => {window.scrollBy(0, 500)})
        await this.page.getByRole('button', { name: 'save Save' }).click()
        await this.page.waitForTimeout(60000)
    
    }

    async verifyDeactivation () {
        const nameHeader = this.page.getByRole('columnheader', { name: /Name/i })
        const filterIcon = nameHeader.locator('i[class*="filter"], .rzi.rz-grid-filter-icon').first()
        await filterIcon.waitFor({ state: 'visible', timeout: 60000 })
        await filterIcon.click()
        const filterInput = this.page.getByRole('textbox').nth(3)
        await expect(filterInput).toBeVisible()
        await this.page.waitForTimeout(6000)
        await filterInput.fill('Test6')
        await this.page.waitForTimeout(1000)
        await this.page.getByRole('button', { name: /apply/i }).click()
        await expect(this.page.locator('tbody')).toContainText('Test6')
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().waitFor({ state: 'visible', timeout: 6000})
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().click()
        await this.page.waitForTimeout(60000)
        await this.page.evaluate(() => {window.scrollBy(0, 500)})
        await this.page.waitForTimeout(3000)
        await this.page.getByRole('button', { name: 'person_off Deactivate User' }).click()
        await this.page.waitForTimeout(1000)
        await expect(this.page.locator('div').filter({ hasText: /^Deactivate User$/ }))
        await this.page.waitForTimeout(3000)
        await this.page.getByText('Deactivate', { exact: true }).click()
        await this.page.waitForTimeout(6000)
        await expect(this.page.locator("//div[@class='rz-growl-item']"))
    }

    async validatePassword(){
        const nameHeader = this.page.getByRole('columnheader', { name: /Name/i })
        const filterIcon = nameHeader.locator('i[class*="filter"], .rzi.rz-grid-filter-icon').first()
        await filterIcon.waitFor({ state: 'visible', timeout: 60000 })
        await filterIcon.click()
        const filterInput = this.page.getByRole('textbox').nth(3)
        await expect(filterInput).toBeVisible()
        await this.page.waitForTimeout(6000)
        await filterInput.fill('Test6')
        await this.page.waitForTimeout(1000)
        await this.page.getByRole('button', { name: /apply/i }).click()
        await expect(this.page.locator('tbody')).toContainText('Test6')
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().waitFor({ state: 'visible', timeout: 6000})
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().click()
        await this.page.waitForTimeout(30000)
        await this.page.locator('[name="Password"]').click()
        await this.page.locator('[name="Password"]').fill('Test1234')
        await this.page.locator('input[name="ConfirmPassword"]').click()
        await this.page.locator('input[name="ConfirmPassword"]').fill('Test12345')
        await this.page.evaluate(() => {window.scrollBy(0, 500)})
        await this.page.getByRole('button', { name: 'save Save' }).click()
        await this.page.evaluate(() => {window.scrollBy(0, -500)})
        await expect(this.page.locator(':text-is("Confirm Password does not match Password")')).toBeVisible()

    }

    async verifyNewlyaddedfirm() {
        const nameHeader = this.page.getByRole('columnheader', { name: /Name/i })
        const filterIcon = nameHeader.locator('i[class*="filter"], .rzi.rz-grid-filter-icon').first()
        await filterIcon.waitFor({ state: 'visible', timeout: 60000 })
        await filterIcon.click()
        const filterInput = this.page.getByRole('textbox').nth(3)
        await expect(filterInput).toBeVisible()
        await this.page.waitForTimeout(6000)
        await filterInput.fill('Test6')
        await this.page.waitForTimeout(1000)
        await this.page.getByRole('button', { name: /apply/i }).click()
        await expect(this.page.locator('tbody')).toContainText('Test6')
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().waitFor({ state: 'visible', timeout: 6000})
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().click()
        await this.page.waitForTimeout(30000)
        await this.page.evaluate(() => {window.scrollBy(0, 700)})
        await this.page.locator('label').filter({ hasText: 'Alen Riley' }).click()
        await this.page.waitForTimeout(30000)
        //await this.page.locator('[id="1TDRF105xU"] > .rz-dropdown-trigger')
        await this.page.getByRole('option', { name: 'Alen Riley' }).click()
        await this.page.waitForTimeout(30000)
        await this.page.getByRole('option', { name: 'Axxima' }).click()
        await this.page.waitForTimeout(1000)
        await this.page.evaluate(() => {window.scrollBy(0, 500)})
        await this.page.getByRole('button', { name: 'save Save' }).click()
        await this.page.waitForTimeout(10000)

    }

    async addfirmpopupclosedAndentereddataisnotsaved(){
        const nameHeader = this.page.getByRole('columnheader', { name: /Name/i })
        const filterIcon = nameHeader.locator('i[class*="filter"], .rzi.rz-grid-filter-icon').first()
        await filterIcon.waitFor({ state: 'visible', timeout: 60000 })
        await filterIcon.click()
        const filterInput = this.page.getByRole('textbox').nth(3)
        await expect(filterInput).toBeVisible()
        await this.page.waitForTimeout(6000)
        await filterInput.fill('Test6')
        await this.page.waitForTimeout(1000)
        await this.page.getByRole('button', { name: /apply/i }).click()
        await expect(this.page.locator('tbody')).toContainText('Test6')
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().waitFor({ state: 'visible', timeout: 6000})
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().click()
        await this.page.waitForTimeout(30000)
        await this.page.locator('input[name="UserFullName"]').fill('Test66')
        await this.page.getByText('Alen Riley Agree Incorporated').click()
        await this.page.getByRole('button', { name: 'Cancel' }).click()
        await this.page.waitForTimeout(30000)

        
        await expect(this.page.locator('tbody')).toContainText('Test6')
        await 
        
        
        this.page.locator('td').filter({ hasText: 'Test6' }).first().waitFor({ state: 'visible', timeout: 6000})
        await this.page.locator('td').filter({ hasText: 'Test6' }).first().click()
        await this.page.waitForTimeout(30000)

        
    }

}