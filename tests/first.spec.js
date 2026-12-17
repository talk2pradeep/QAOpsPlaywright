const {test,axpect, expect}= require("@playwright/test");

test('context test case',async({browser})=>{

    const contex=await browser.newContext();
    const page=await contex.newPage();

    await page.goto("https://www.google.com/");

    console.log(await page.title());

    await expect(page).toHaveTitle("Google");



});

test('page test case',async({page})=>{

 await page.goto("https://chatgpt.com/");

});

test('txt boxes', async({page})=>{

    await page.goto("https://www.saucedemo.com/");

    await page.locator('#user-name').fill("standard_user");

     await page.locator('#password').fill("secret_sauce");

      await page.locator('#login-button').click();

       console.log( await page.locator('.app_logo').textContent());

       await expect(await page.locator('.app_logo')).toContainText("Swag Labs")



});
