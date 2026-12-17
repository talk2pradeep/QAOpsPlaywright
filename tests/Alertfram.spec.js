const{test,expect}= require('@playwright/test');

test('Alert and iframe test @web', async({page})=>{

    //await page.goto("https://google.com/");
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

   //await page.pause();

    // await page.goBack();
    // await page.goForward();

    // await page.reload();

    await page.locator("[value='radio1']").click();

     await expect(page.locator("#displayed-text")).toBeVisible();

     await page.locator("#hide-textbox").click();
     await expect(page.locator("#displayed-text")).toBeHidden();


     page.on('dialog',dialog=> dialog.accept());
     await page.locator("[value='Confirm']").click();

    // page.on('dialog',dialog=> dialog.dismiss());
     await page.locator("[value='Confirm']").click();

     //page.on('dialog',dialog=> dialog.accept());
     await page.locator("[value='Alert']").click();


     await page.locator("#mousehover").hover();


     //await page.locator(text='iFrame Example').scrollIntoViewIfNeeded();

     const fram=page.frameLocator("#courses-iframe")

     await fram.locator("li a[href*='lifetime-access']:visible").click();

     const textCheck= await fram.locator(".text h2").textContent();
     console.log(textCheck.split(" ")[1]);



});