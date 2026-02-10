import test, { expect } from "@playwright/test";

//TC01 - Navigation
test("Navigate", async ({ page }) => {
    //Pre-Requisite
    const  url = "https://www.google.com/";
    await page.goto(url);

    // //Assertion 01 - "Google logo should be visible"
    await expect(page.locator("xpath=//img[@id='hplogo']")).toBeVisible();

    // //Assertion 02 - "Text area to search should be visible"
    await expect(page.locator("xpath=//textarea[@id='APjFqb']")).toBeVisible();

    //Assertion 03 - "Google search button should be visible" -> Error : Element not found
    // const btn = page.getByRole('button', { name: 'btnK' }).first(); 

    //Assertion 04 - "I'm feeling lucky button should be visible" -> Error : Element not found
    // const luckyButton = await page.;
    // expect(luckyButton).toContain("RNmpXc");
})