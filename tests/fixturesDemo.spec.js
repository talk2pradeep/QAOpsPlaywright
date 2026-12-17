const { expect } = require('@playwright/test');
const { customtest } = require('../utils/Fixtures.js');
 
 
customtest('Fixtures demo', async ({ authenticatedPage,createOrder,testDataForOrder }) => {
   await authenticatedPage.goto('https://rahulshettyacademy.com/client');
   await authenticatedPage.locator("button[routerlink*='myorders']").click();
   await authenticatedPage.locator("tbody").waitFor();
   await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();

   console.log("------------------------------------------------------------")
   console.log(createOrder.orderId);
   console.log(createOrder.token);
   console.log("------------------------------------------------------------")
   console.log(testDataForOrder.productName);
   console.log(testDataForOrder.userEmail);
   console.log(testDataForOrder.userPassword);
});