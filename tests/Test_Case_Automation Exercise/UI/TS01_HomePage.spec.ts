import test, { expect } from "@playwright/test";

//Trip...
    // ^ หมายถึงเริ่มประโยค
    // .* หมายถึง ขึ้นต้นด้วยอักขระอะไรก็ได้ (ไอคอน)
    // i (Case-insensitive) หมายถึง "ไม่สนใจตัวพิมพ์เล็กหรือพิมพ์ใหญ่"
    // / ... /	หมายถึง เครื่องหมายระบุว่าเป็น Regex (Regular Expression)
    // \b (Word Boundary) หมายถึง "ขอบเขตของคำ" คือต้องเป็นคำว่า Men ที่อยู่โดดๆ เท่านั้น ห้ามมีตัวอักษรอื่นมาต่อหน้าหรือต่อท้าย
    // const user1 = { id: 1, name: "Alice" };
        // const user2 = { id: 1, name: "Alice" };
        // expect(user1).toEqual(user2); // ✅ ผ่าน (เพราะข้อมูลข้างในเหมือนกันเป๊ะ)
        // expect(user1).toBe(user2);    // ❌ พัง (เพราะเป็น Object คนละตัวกันใน Memory)
//Example...
    // name: /^.*Kids$/i  -> ขึ้นต้นด้วยอักขระอะไรก็ได้ (.*) ตามด้วยคำว่า Kids และ ต้องจบลงที่คำว่า Kids เท่านั้น (ใช้ $ เพื่อปิดท้าย)
    // name: /Women/i  -> /Women/: คือคำค้นหาว่า "Women" , i (Case-insensitive): หมายถึง "ไม่สนใจตัวพิมพ์เล็กหรือพิมพ์ใหญ่" ดังนั้นคำสั่งนี้จะหาเจอทั้ง Women, women, หรือ WOMEN
    // name: /\bMen\b/i -> ต้องการหาคำว่า Men โดดๆ โดยไม่สนใจตัวเล็กหรือใหญ่
//TypeScript
    // page.locator('xpath=//div[@data-testid="status-text"]'))
    // await expect(page.locator('xpath=//div[@data-testid="status-text"]')).toHaveText("Double Saved")
    // await page.dblclick('xpath=//button[@data-testid="btn-double"]')
    // await expect(page).toHaveURL("https://swongsuddee.github.io/playwright-playground/sessions/session-1-locators")
    // await expect(page.locator('css=#username')).toHaveValue(inputText)
    // await expect(page.locator("xpath=//section[@id='slider']")).toBeVisible();

test("TC01 - Visit the website", async ({ page }) => {
    //Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);

    //Assertion 01 - "Verify banner slide should be visible"
    await expect(page.locator("xpath=//section[@id='slider']")).toBeVisible();
})


test("TC02 - Navigation bar", async ({ page }) => {
    //Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);

        // "Verify home menu"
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


        // "Verify Product menu"
    // Setup
    const productMenu = page.getByRole('link', { name: /Product/i }).first();
    // Assertion 01 - "Verify Product menu can be visible"
    await expect(productMenu).toBeVisible();
    await expect(productMenu).toHaveText(/.*Product/);

    // Action
    await productMenu.click();
    // Assertion 02 - "Verify that the Product menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "products");

        // "Verify Cart menu"
    // Setup
    const cartMenu = page.getByRole('link', { name: /Cart/i });
    // Assertion 01 - "Verify Cart menu can be visible"
    await expect(cartMenu).toBeVisible();
    await expect(cartMenu).toHaveText(/.*Cart/);

    // Action
    await cartMenu.click();
    // Assertion 02 - "Verify that the Cart menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "view_cart");

        // "Verify Signup/Login menu"
    // Setup
    const loginMenu = page.getByRole('link', { name: /login/i });
    // Assertion 01 - "Verify Login menu can be visible"
    await expect(loginMenu).toBeVisible();
    await expect(loginMenu).toHaveText(/.*Login/);

    // Action
    await loginMenu.click();
    // Assertion 02 - "Verify that the Login menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "login");

        // "Verify Test Case menu"
    // Setup
    const testcaseMenu = page.getByRole('link', { name: /test case/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(testcaseMenu).toBeVisible();
    await expect(testcaseMenu).toHaveText(/.*Test/);

    // Action
    await testcaseMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "test_cases");

        // "Verify API Testing menu"
    // Setup
    const apiMenu = page.getByRole('link', { name: /api/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(apiMenu).toBeVisible();
    await expect(apiMenu).toHaveText(/.*API/);

    // Action
    await apiMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "api_list");

        // "Verify Video Tutorials menu"
    // Setup
    const videoMenu = page.getByRole('link', { name: /video/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(videoMenu).toBeVisible();
    await expect(videoMenu).toHaveText(/.*Video/);

    // Action
    await videoMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL("https://www.youtube.com/c/AutomationExercise");

    // Post-Requisite
    await page.goBack();
    // await expect(page).toHaveURL("/.*\/automationexercise.com$/");
    await expect(page).toHaveURL(/automationexercise\.com/);



        // "Verify Contact us menu"
    // Setup
    const contactMenu = page.getByRole('link', { name: /contact/i });
    // Assertion 01 - "Verify Test Case menu can be visible"
    await expect(contactMenu).toBeVisible();
    await expect(contactMenu).toHaveText(/.*Contact/);

    // Action
    await contactMenu.click();
    // Assertion 02 - "Verify that the Test Case menu navigates to the next page when clicked."
    await expect(page).toHaveURL(url + "contact_us");
    console.log('The Contact menu is clickable and navigates to the correct page.');

    // Post-Requisite
        await homeMenu.click();
    // Assertion
    await expect(page).toHaveURL(url)
})

test("TC03 - Category Sidebar", async ({ page }) => {
    // Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);
    // Setup
    const sideBar = page.locator("xpath=//div[@class='left-sidebar']");

    // "Verify Category sidebar can be visible"
    // Assertion 01 - "Verify that the left side bar can be visible"
    await expect(sideBar).toBeVisible();
    await expect(sideBar).toHaveText(/.*Category/);

    // Assertion 02 - "Verify that the category side bar can be visible"
    await expect(page.locator("xpath=//div[@class='panel-group category-products']")).toBeVisible();

    // Assertion 03 - "Verify Woman Category can be usable"
    const womenLink = page.getByRole('link', { name: /Women/i });
    // เช็กว่ามี attribute สำหรับการทำ collapse หรือไม่
    await expect(womenLink).toHaveAttribute('data-toggle', 'collapse');
    // เช็กเบื้องต้นว่าสถานะเริ่มต้น "ปิด" อยู่หรือไม่ (ถ้าปิด มักจะไม่มี class 'in')
    // หรือตรวจสอบว่าเป้าหมายที่มันจะเปิด (href="#Women") มีอยู่จริง
    const collapseWomanContent = page.locator('#Women'); //(href="#Women") มีอยู่จริง
    await expect(collapseWomanContent).toBeAttached();
    // เช็กว่ามีคำว่า Woman หรือไม่
    const panelWomanHeading = page.locator('.panel-heading').filter({ hasText: 'Women' });
    await expect(panelWomanHeading).toBeVisible();
    // 1. เช็กว่ากด Woman แล้ว expand ออกมามี 3 ค่าหรือไม่
    await womenLink.click();
    // 2. ระบุไปที่กลุ่มเมนูที่กางออกมา
    const womanCateList = page.locator('#Women ul li a'); // (href="#Women") มีอยู่จริง
    // 3. ตรวจสอบจำนวนว่ามี 3 ค่าจริงไหม
    await expect(womanCateList).toHaveCount(3);
    // 4. ตรวจสอบว่ามีข้อความที่ต้องการครบถ้วน (ตรวจสอบแบบ Array)
    await expect(womanCateList).toHaveText(['Dress', 'Tops', 'Saree']);
    // 5. เช็กว่ากด DRESS แล้วเปิดไปหน้าถัดไปหรือไม่
    const dressLink = page.getByRole('link', { name: /Dress/i });
    await dressLink.click();
    await expect(page).toHaveURL("https://automationexercise.com/category_products/1");
    await page.goBack();
    await womenLink.click();
    // 6. เช็กว่ากด TOPS แล้วเปิดไปหน้าถัดไปหรือไม่
    const topsLink = page.getByRole('link', { name: /Top/i });
    await topsLink.click();
    await expect(page).toHaveURL("https://automationexercise.com/category_products/2");
    await page.goBack();
    await womenLink.click();
    // 7. เช็กว่ากด SAREE แล้วเปิดไปหน้าถัดไปหรือไม่
    const sareeLink = page.getByRole('link', { name: /Saree/i });
    await sareeLink.click();
    await expect(page).toHaveURL(url + "category_products/7");
    await page.goBack();

    // Assertion 04 - "Verify Men Category can be usable"
    const menLink = page.getByRole('link', { name: /\bMen\b/i });
    await expect(menLink).toHaveAttribute('data-toggle', 'collapse');
    const collapseMenContent = page.locator('#Men'); //(href="#Men") มีอยู่จริง
    await expect(collapseMenContent).toBeAttached();
    const panelMenHeading = page.locator('.panel-heading').filter({ hasText: /\bMen\b/i });
    await expect(panelMenHeading).toBeVisible();
    await menLink.click();
    const menCateList = page.locator('#Men ul li a'); // (href="#Men") มีอยู่จริง
    await expect(menCateList).toHaveCount(2);
    await expect(menCateList).toHaveText(['Tshirts', 'Jeans ']);
    const tshirtLink = page.getByRole('link', { name: /Tshirts/i });
    await tshirtLink.click();
    await expect(page).toHaveURL(url + "category_products/3");
    await page.goBack();
    await menLink.click();
    const jeansLink = page.getByRole('link', { name: /Jean/i });
    await jeansLink.click();
    await expect(page).toHaveURL(url + "category_products/6");
    await page.goBack();

    // Assertion 05 - "Verify KIDS Category can be usable"
    const kidsLink = page.getByRole('link', { name: /Kids/i }).filter({ hasNotText: 'Kookie' }); // ""มีคำว่า Kids" และ "ต้องไม่มีคำว่า Kookie""
    await expect(kidsLink).toHaveAttribute('data-toggle', 'collapse');
    const collapseKidsContent = page.locator('#Kids'); //(href="#Kids") มีอยู่จริง
    await expect(collapseKidsContent).toBeAttached();
    const panelKidsHeading = page.locator('.panel-heading').filter({ hasText: 'Kids' });
    await expect(panelKidsHeading).toBeVisible();
    await kidsLink.click();
    const kidsCateList = page.locator('#Kids ul li a'); // (href="#Kids") มีอยู่จริง
    await expect(kidsCateList).toHaveCount(2);
    await expect(kidsCateList).toHaveText(['Dress', 'Tops & Shirts']);
    const dressKidsLink = page.getByRole('link', { name: /Dress/i });
    await dressKidsLink.click();
    await expect(page).toHaveURL(url + "category_products/4");
    await page.goBack();
    await kidsLink.click();
    const shirtLink = page.getByRole('link', { name: /Shirt/i });
    await shirtLink.click();
    await expect(page).toHaveURL(url + "category_products/5");
    await page.goBack();
})

test("TC04 - Brand Sidebar", async ({ page }) => {
    // Pre-Requisite
    const  url = "https://automationexercise.com/";
    await page.goto(url);

    // Assertion 01 - "Verify brands sidebar can be visible"
    const brandSideBar = page.locator("xpath=//div[@class='brands_products']");
    await expect(brandSideBar).toBeVisible();
    await expect(brandSideBar).toHaveText(/Brands/);
    const brandLists = page.locator("xpath=//div[@class='brands-name']");
    await expect(brandLists).toBeVisible();
    // คัดกรองเอา <li> ที่อยู่ใน .brands-name
    const brandItems = page.locator('.brands-name ul li');
    // ตรวจสอบว่ามีจำนวนเท่ากับ 8 หรือไม่ (ตาม HTML ที่คุณให้มา)
    await expect(brandItems).toHaveCount(8);

    // Assertion 02 - "Verify brands sidebar can usable"
    // เช็กปุ่ม POLO Brand
    const poloBrand = page.getByRole('link', { name: /polo/i });
    await expect(poloBrand).toBeVisible();
    await (poloBrand).click();
    await expect(page).toHaveURL(url + "brand_products/Polo");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม H&M Brand
    const HmBrand = page.getByRole('link', {name: /H&M/i } );
    await expect(HmBrand).toBeVisible();
    await (HmBrand).click();
    await expect(page).toHaveURL(url + "brand_products/H&M");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม MADAME Brand
    const madameBrand = page.getByRole('link', {name: /Madame/i });
    await expect(madameBrand).toBeVisible();
    await (madameBrand).click();
    await expect(page).toHaveURL(url + "brand_products/Madame");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม MAST Brand
    const mastBrand = page.getByRole('link', {name: /Mast & Harbour/i });
    await expect(mastBrand).toBeVisible();
    await mastBrand.click();
    await expect(page).toHaveURL(url + "brand_products/Mast%20&%20Harbour");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม BABYHUG Brand
    const babyBrand = page.getByRole('link', {name: /Babyhug/i });
    await expect(babyBrand).toBeVisible();
    await babyBrand.click();
    await expect(page).toHaveURL(url + "brand_products/Babyhug");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม ALLEN Brand
    const alleyBrand = page.getByRole('link', {name: /Allen Solly Junior/i });
    await expect(alleyBrand).toBeVisible();
    await alleyBrand.click();
    await expect(page).toHaveURL(url + "brand_products/Allen%20Solly%20Junior");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม KOOKIE Brand
    const kookieBrand = page.getByRole('link', {name: /Kookie Kids/i });
    await expect(kookieBrand).toBeVisible();
    await kookieBrand.click();
    await expect(page).toHaveURL(url + "brand_products/Kookie%20Kids");
    await page.goBack();
    await expect(page).toHaveURL(url);
    // เช็กปุ่ม BIBA Brand
    const bibaBrand = page.getByRole('link', {name: /Biba/i });
    await expect(bibaBrand).toBeVisible();
    await bibaBrand.click();
    await expect(page).toHaveURL(url + "brand_products/Biba");
    await page.goBack();
    await expect(page).toHaveURL(url);
})