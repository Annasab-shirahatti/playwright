import { test, expect } from '@playwright/test';

test('Flipcart Login Page Mouse Hover', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  //await page.click("//span[@role='button']");
  await page.locator("//span[@role='button']").click()
  await page.waitForLoadState('networkidle');
  await page.hover("//span[normalize-space()='Login']")
  await page.locator("//li[normalize-space()='My Profile']").click()
})