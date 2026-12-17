# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visulTesting.spec.js >> visual
- Location: tests/visulTesting.spec.js:22:1

# Error details

```
Error: expect(Buffer).toMatchSnapshot(expected) failed

  616360 pixels (ratio 0.67 of all image pixels) are different.

  Snapshot: landing.png

```

# Test source

```ts
  1  | const {test,expect} = require('@playwright/test');
  2  | 
  3  | test("Screenshot & Visual comparison", async ({ page }) => {
  4  |     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  5  | 
  6  |     await expect(page.locator("#displayed-text")).toBeVisible();
  7  | 
  8  |     await page.locator("#displayed-text").screenshot({
  9  |         path: 'partialScreenshot.png'
  10 |     });
  11 | 
  12 |     await page.locator("#hide-textbox").click();
  13 | 
  14 |     await page.screenshot({ path: 'screenshot.png' });
  15 | 
  16 |     await expect(page.locator("#displayed-text")).toBeHidden();
  17 | });
  18 | 
  19 | 
  20 | // screenshot – store -> screenshot
  21 | 
  22 | test('visual', async ({ page }) => {
  23 |     await page.goto("https://www.irctc.co.in/nget/train-search");
  24 | 
> 25 |     expect(await page.screenshot()).toMatchSnapshot('landing.png');
     |                                     ^ Error: expect(Buffer).toMatchSnapshot(expected) failed
  26 | });
```