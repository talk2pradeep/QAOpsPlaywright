import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/angularpractice/');
  await page.locator('form input[name="name"]').fill('kumar');
  await page.locator('input[name="email"]').fill('test@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('1234sdfd');
  await page.getByRole('checkbox', { name: 'Check me out if you Love' }).check();
  await page.getByLabel('Gender').selectOption('Female');
  await page.locator('div').filter({ hasText: 'Employed' }).nth(2).click();
  await page.locator('input[name="bday"]').fill('2000-12-12');
  await page.getByText('Name Email Password Check me').click();
  await expect(page.getByText('Check me out if you Love')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit' })).toBeVisible();
  await expect(page.locator('form input[name="name"]')).toHaveValue('kumar');
  await expect(page.getByRole('button', { name: 'Submit' })).toMatchAriaSnapshot(`- button "Submit"`);
});