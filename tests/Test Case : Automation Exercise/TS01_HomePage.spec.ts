import test, { expect } from "@playwright/test";

//SC01 - Visit the website
test("SC01 - Access the website", async ({ page }) => {
    //Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);

    //Assertion 01 - "Verify banner slide should be visible"
    await expect(page.locator("xpath=//section[@id='slider']")).toBeVisible();
})

//SC02 - Navigation bar
test("SC02 - Navigation bar", async ({ page }) => {
    //Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);

        // === TC01 - "Verify home menu" ===
    // Setup -> ค้นหา Link ที่มีข้อความว่า "Home" (ใช้ Regex /Home/i เพื่อให้ยืดหยุ่น)
    const homeMenu = page.getByRole('link', { name: /Home/i });

    // Assertion 01 - "Verify Home menu can be visible"
    // ตรวจสอบว่าแสดงผลอยู่หรือไม่
    await expect(homeMenu).toBeVisible();
    // ตรวจสอบว่ามีข้อความว่า "Home" จริงๆ
    await expect(homeMenu).toHaveText('Home');

    // Assertion 02 - "Verify that the Home menu navigates to the next page when clicked."
    // Action
    await homeMenu.click();
    // Assertion
    await expect(page).toHaveURL(url)


        // === TC02 - "Verify Product menu" ===
    // Setup
    const productMenu = page.getByRole('link', { name: /Product/i }).first();
    // Assertion 01 - "Verify Product menu can be visible"
    await expect(productMenu).toBeVisible();
    await expect(productMenu).toHaveText(/.*Product/);

    // Action
    await productMenu.click();
    // Assertion 02 - "Verify that the Product menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "products");

        // === TC03 - "Verify Cart menu" ===
    // Setup
    const cartMenu = page.getByRole('link', { name: /Cart/i });
    // Assertion 01 - "Verify Cart menu can be visible"
    await expect(cartMenu).toBeVisible();
    await expect(cartMenu).toHaveText(/.*Cart/);

    // Action
    await cartMenu.click();
    // Assertion 02 - "Verify that the Cart menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "view_cart");

        // === TC04 - "Verify Signup/Login menu" ===
    // Setup
    const loginMenu = page.getByRole('link', { name: /login/i });
    // Assertion 01 - "Verify Login menu can be visible"
    await expect(loginMenu).toBeVisible();
    await expect(loginMenu).toHaveText(/.*Login/);

    // Action
    await loginMenu.click();
    // Assertion 02 - "Verify that the Login menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "login");

        // === TC05 - "Verify Test Case menu" ===
    // Setup
    const testcaseMenu = page.getByRole('link', { name: /test case/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(testcaseMenu).toBeVisible();
    await expect(testcaseMenu).toHaveText(/.*Test/);

    // Action
    await testcaseMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "test_cases");

        // === TC06 - "Verify API Testing menu" ===
    // Setup
    const apiMenu = page.getByRole('link', { name: /api/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(apiMenu).toBeVisible();
    await expect(apiMenu).toHaveText(/.*API/);

    // Action
    await apiMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "api_list");

        // === TC07 - "Verify Video Tutorials menu" ===
    // Setup
    const videoMenu = page.getByRole('link', { name: /video/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(videoMenu).toBeVisible();
    await expect(videoMenu).toHaveText(/.*Video/);

    // Action
    await videoMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL("https://www.youtube.com/c/AutomationExercise");

    // Post-Requisite
    await page.goBack();
    await expect(page).toHaveURL("/.*\/automationexercise.com$/");


        // === TC08 - "Verify Contact us menu" ===
    // Setup
    const contactMenu = page.getByRole('link', { name: /contact/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(contactMenu).toBeVisible();
    await expect(contactMenu).toHaveText(/.*Contact/);

    // Action
    await contactMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "contact_us");

})