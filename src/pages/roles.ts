import { CommonPage } from "./common";
import { Page } from "playwright";
import { expect, Locator } from "@playwright/test";


export class RolesPage extends CommonPage{

    page: Page;
    inputBox: Locator;
    saveBtn: Locator;
    cancelBtn: Locator;
    createdRoles: number[] = [];

    constructor(page: Page) {
        super(page)
        this.page = page;
        this.inputBox = this.page.locator('input[name="Name"]');
        this.saveBtn = this.page.getByRole('button', { name: 'Save' });
        this.cancelBtn = this.page.getByRole('button', { name: 'Cancel' });
    }

     
    async verifyAddApplication() {

        await this.page.getByRole('heading', { name: 'Roles' }).waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByRole('heading', { name: 'Roles' })).toBeVisible()
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).click()
        await this.page.getByText('Add Application Role').waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByText('Add Application Role', { exact: true })).toBeVisible()
       
        await expect(this.inputBox).toBeVisible()
        await expect(this.saveBtn).toBeVisible()
        await expect(this.cancelBtn).toBeVisible()
    }

    async createNewRole() {
        const num = await this.randomNumGenerator()
        this.createdRoles.push(num)
        await this.inputBox.fill(`Test_${num}`)
        await this.saveBtn.click()
    }

    getCreatedRoles() {
        return this.createdRoles;
    }

    getLastCreatedRole() {
        return this.createdRoles[this.createdRoles.length - 1];
    }

    async navigateViaDashboard(parentMenu: string, childMenu: string) {
        await super.navigateViaDashboard('Administrator', 'Roles')
    }

    async verifyduplicateRoleError() {
        await super.navigateViaDashboard('Administrator', 'Roles')
        await this.page.getByRole('heading', { name: 'Roles' }).waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByRole('heading', { name: 'Roles' })).toBeVisible()
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).click()
        await this.page.getByText('Add Application Role').waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByText('Add Application Role', { exact: true })).toBeVisible()
        await expect(this.inputBox).toBeVisible()
        await this.inputBox.fill("Test_159159")
        await expect(this.saveBtn).toBeVisible()
        await this.saveBtn.click()
        await expect(this.page.locator('div.rz-growl-message')).toBeVisible()


    } 

    async verifyRolespage(){
        await super.navigateViaDashboard('Administrator', 'Roles')
        await this.page.getByRole('heading', { name: 'Roles' }).waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByRole('heading', { name: 'Roles' })).toBeVisible()
        await this.page.waitForTimeout(30000)
        await this.page.evaluate(() => {window.scrollBy(0, 900)})
       // await this.page.evaluate(() => {window.scrollTo(0, document.body.scrollHeight)})
        await this.page.waitForTimeout(10000)
        //await this.page.getByRole('link', { name: 'last_page' }).click()
        await this.page.locator(".rz-paginator-last.rz-paginator-element").click()
        await this.page.waitForTimeout(40000)
        await expect(this.page.getByRole('link', { name: '45' })).toBeVisible()
        

    }

    async verifyroleDeleted(){
        await super.navigateViaDashboard('Administrator', 'Roles')
        await this.page.getByRole('heading', { name: 'Roles' }).waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByRole('heading', { name: 'Roles' })).toBeVisible()
        await this.page.waitForTimeout(30000)
        await this.page.locator('.rzi.rz-grid-filter-icon').click()
        await this.page.waitForTimeout(10000)
        await this.page.getByRole('textbox').nth(3).fill('roleName')
        await this.page.getByRole('button', { name: 'Apply' }).click()
        await this.page.waitForTimeout(30000)
        await expect(this.page.getByText('roleName')).toBeVisible()
        await this.page.getByRole('button', { name: 'close' }).click()
        await this.page.waitForTimeout(10000)
        await this.page.getByRole('button', { name: 'Delete' }).click()

     // creating same role for again to delete
        await this.page.getByRole('heading', { name: 'Roles' }).waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByRole('heading', { name: 'Roles' })).toBeVisible()
        await this.page.getByRole('button', { name: 'add_circle_outline Add' }).click()
        await this.page.getByText('Add Application Role').waitFor({state: 'visible', timeout: 60000})
        await expect(this.page.getByText('Add Application Role', { exact: true })).toBeVisible()
        await this.inputBox.fill('roleName')
        await this.saveBtn.click()
        await this.page.waitForTimeout(30000)

        
    }

}  