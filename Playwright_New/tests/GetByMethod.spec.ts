import { test } from '@playwright/test'

test('GetBy Method', async({page})=>{
    // await page.goto("https://www.amazon.in/")
    
    // await page.getByText('AmazonBasics').click()
    // await page.getByText('Grocery & Gourmet Foods').click()

    // await page.getByRole('searchbox', {name: 'Search Amazon.in'}).click()
    // await page.getByRole('button', {name: 'Go'}).click()
    // await page.getByRole('link', {name: 'Customer Service'}).click()
    // await page.getByRole('radio', {name: 'female'}).click()
    // await page.getByRole('img', {name: 'V-Tech Solutions'}).click()
    // await page.getByRole('checkbox', {name: 'Selenium WebDriver'}).click()

    // await page.getByPlaceholder('Search Amazon.in').click()
    // await page.getByPlaceholder('Enter Phone').click()

    await page.goto('https://vinothqaacademy.com/demo-site/')
    await page.getByLabel('Street Address').fill('123 East Street')
   

    await page.getByLabel('First Name  ').fill('Bala')
    await page.waitForTimeout(3000)

    await page.goto("https://www.flipkart.com/")
    await page.getByTitle('Search for Products, Brands and More').fill('Laptop')

    await page.goto("https://vinothqaacademy.com/demo-site/")
    await page.getByAltText('V-Tech Solutions').click() //Image
 
    await page.getByTestId('ptn-login-email-input').fill('') //data-testid attribute
    await page.getByTestId('ptn-login-password-input').fill('')
    //await page.locator('[value="Selenium WebDriver"]').click()
    

})

//visible text, aria-label, value, aria-describedBy, alt (image)