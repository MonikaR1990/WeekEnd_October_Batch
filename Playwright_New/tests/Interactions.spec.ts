import { test } from '@playwright/test'

test('Interactions', async ({page})=>{
    
    // //1. fill (textbox, textarea, inputbox, input)
    // await page.goto("https://testautomationpractice.blogspot.com/")  //30 seconds
    // // await page.locator('#name').fill('Bala')
    // //await page.fill('#name', 'Bala')

    // // //2. pressSequentially (Character by character)
    // // await page.getByPlaceholder('Enter EMail').pressSequentially('bala@gmail.com')

    // // //3. click (button, radio, checkbox, textbox, link, image link)
    // // await page.getByRole('radio', {name: 'male'}).first().click()
    // //await page.click('#male')
    // // // await page.getByRole('radio', {name: 'male'}).last().click()
    // // // await page.getByRole('radio', {name: 'male'}).nth(0).click()
    // // // await page.getByRole('radio', {name: 'male'}).nth(1).click()
    // // // await page.getByRole('radio', {name: 'male'}).nth(2).click()

    // // //4. clear
    // // await page.getByPlaceholder('Enter EMail').clear()

    // // //5. check (radio button, checkbox)
    // await page.getByRole('checkbox', {name: 'sunday'}).check()


    // //6. uncheck (check box)
    // await page.getByRole('checkbox', {name: 'sunday'}).uncheck()

    // //7. Dropdown (value, text, index)
    // await page.locator('#country').selectOption('germany') //select based on value attribute

    // await page.locator('#country').selectOption({label: 'France'}) //select based on text

    // await page.locator('#country').selectOption({index: 6}) //select based on text

    // await page.locator('#colors').selectOption(['red', 'green', 'yellow'])

    // await page.locator('#colors').selectOption([{index: 1}, {index: 2}, {index: 3}])

    // //File Upload

    // await page.locator('#singleFileInput').setInputFiles('E:\\MyFiles\\Data.txt')
    
    // await page.locator('#multipleFilesInput').setInputFiles(['E:\\MyFiles\\Data.txt', 'E:\\MyFiles\\Data1.txt', 'E:\\MyFiles\\Data.docx', 'E:\\button.png'])
    
   

    // await page.locator('#singleFileInput').setInputFiles('E:\\MyFiles\\Data.txt')
    // // await page.locator('.form-control').first().fill("Mani")
    // // await page.locator('.form-control').nth(1).fill("mani@gmail.com")
    // // await page.locator('.form-control').nth(2).fill('6786876786')


    // //Double Click
    // await page.getByText('Copy Text').dblclick()
    // //await page.dblclick('button')

    // //Right Click
    // await page.getByText('Copy Text').click({button: 'right'})

    // //Drag and Drop
    // await page.dragAndDrop('#draggable', '#droppable')

    // await page.goto("https://www.amazon.in/")
    // await page.getByRole('link', {name: 'Account & Lists'}).hover()

    //await page.locator('[href="https://www.amazon.in/gp/css/homepage.html?ref_=nav_youraccount_btn"]').hover()
    //await page.locator('[href*="nav_youraccount_btn"]').hover() //contains
    //await page.locator('[href$="nav_youraccount_btn"]').hover()  //endswith
    // await page.locator('[href^="nav_youraccount_btn"]').hover()  //startsswith
    
    //Press
    await page.goto("https://www.google.com/")
    await page.getByRole('combobox', {name: 'Search'}).press('Enter')
    //await page.locator('[aria-label="Search"]').fill('Selenium')

    


    await page.waitForTimeout(5000)


    
})

//first()
//last()
//nth()