import { test } from '@playwright/test'

test('Amazon Page', async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator('input#twotabsearchtextbox').fill("Laptop")
    await page.locator('#nav-search-submit-button').click()

    //await page.locator('.nav-input.nav-progressive-attribute').click()
    await page.locator('[aria-label="Search Amazon.in"]').fill('')
    await page.waitForTimeout(5000)
})