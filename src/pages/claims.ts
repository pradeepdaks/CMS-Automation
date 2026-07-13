import { CommonPage } from "./common";
import { Page } from "playwright";
import { expect, Locator } from "@playwright/test";



export class ClaimsPage extends CommonPage{

    page: Page;


    constructor(page: Page) {
        super(page)
        this.page = page;
    
    }
    
    async verifyClaimspage(){
        await expect(this.page.getByRole('link', { name: 'Claims' })).toBeVisible()
        await this.page.getByRole('link', { name: 'Claims' }).click()
        await this.page.waitForTimeout(30000)
        await expect(this.page.getByText('Claim # Filter Contains')).toBeVisible()

        await this.page.getByRole('button', { name: /add_circle_outline New Claim/i })
    }

    async verifyclickNewclaims(){
        await expect(this.page.getByRole('link', { name: 'Claims' })).toBeVisible()
        await this.page.getByRole('link', { name: 'Claims' }).click()
        await this.page.waitForTimeout(30000)
        await expect(this.page.getByText('Claim # Filter Contains')).toBeVisible()
        await this.page.waitForTimeout(30000)
        await this.page.getByRole('button', { name: /add_circle_outline New Claim/i }).click()
        await this.page.waitForTimeout(30000)
        await this.page.locator('#ReportDate').click()
        await this.page.locator('#ReportDate').type('1/1/2027')
        await expect(this.page.locator('#ReportDate')).toBeVisible()
        
        await this.page.getByText('Choose Initial Trigger').click()
       //wait page.locator("li[aria-label='Application'] span").selectOption('Application')
        await this.page.waitForTimeout(20000)
        await this.page.locator('.rz-dropdown-item', { hasText: 'Application'}).click()
        await expect(this.page.locator('label:has-text("Application")')).toBeVisible()    
       // await this.page.waitForTimeout(30000)
       

    }

    async validateEmptyclaimfields() {
        await expect(this.page.getByRole('link', { name: 'Claims' })).toBeVisible()
        await this.page.getByRole('link', { name: 'Claims' }).click()
        await this.page.waitForTimeout(30000)
        await expect(this.page.getByText('Claim # Filter Contains')).toBeVisible()
        await this.page.waitForTimeout(30000)
        await this.page.getByRole('button', { name: /add_circle_outline New Claim/i }).click()
        await this.page.waitForTimeout(30000)
        await this.page.locator('a.rz-steps-next').click()
        await this.page.waitForTimeout(10000)
        await expect (this.page.getByText('Please enter a Report Date', { exact: true })).toBeVisible()
        await expect (this.page.getByText('Claim Initiation is required', { exact: true })).toBeVisible()

    }

    async selectprogramAndpolicy(){
        await expect(this.page.getByRole('link', { name: 'Claims' })).toBeVisible()
        await this.page.getByRole('link', { name: 'Claims' }).click()
        await this.page.waitForTimeout(30000)
        await this.page.getByRole('button', { name: /add_circle_outline New Claim/i }).click()
        await this.page.waitForTimeout(30000)
        await this.page.locator('label').filter({ hasText: 'Errors And Omissions' }).click()
        await this.page.getByRole('option', { name: 'Errors And Omissions' }).click()
        await this.page.waitForTimeout(30000)
        await this.page.locator('label:has-text("2025-26")').click()
        await this.page.waitForTimeout(30000)
        await this.page.getByRole('option', { name: '-25' }).selectOption({label: "2024-25"})
        
        //await this.page.waitForTimeout(30000)

        
    
    }
    
}