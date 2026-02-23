import test, { expect } from "@playwright/test";

test("TC01 - Access Signup/Login page", async ({ page }) => {
    //Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);

    // Assertion 01 - "Verify Signup/Login page can be visible"
    await (page.getByRole('link', {name: /Signup/i })).click();
    await expect(page).toHaveURL(url + "login");
})