import {test,expect} from "@playwright/test"

test("Test1", async({page})=>{
  await page.goto("https://playwright.dev/")
  expect(page).toHaveTitle(/Playwright/)  
})