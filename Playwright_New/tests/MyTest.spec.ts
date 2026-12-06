import { test } from '@playwright/test'

test('Google Launch', async({page})=>{ 
    await page.goto("https://www.google.com/")
    await page.waitForTimeout(3000)
})

test('Facebook Launch', async ({page})=>{ 
    await page.goto("https://www.facebook.com/")
    await page.waitForTimeout(3000)
})
