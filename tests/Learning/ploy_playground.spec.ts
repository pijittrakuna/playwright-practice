import test, {expect} from "@playwright/test"

test("Click save button", async ({page}) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations")

    await page.click('xpath=//button[@data-testid="btn-save"]')
    await expect(page.locator('xpath=//div[@data-testid="status-text"]')).toHaveText("Saved")

})

test("Double click save button", async ({page}) => {

    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations")

    await page.dblclick('xpath=//button[@data-testid="btn-double"]')
    await expect(page.locator('xpath=//div[@data-testid="status-text"]')).toHaveText("Double Saved")
})

test("Click disable button", async ({page}) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations")
    await page.uncheck('xpath=//input[@data-testid="toggle-enabled"]')

    await page.click('xpath=//button[@data-testid="btn-save"]', { force: true })
    // await page.click('xpath=//button[@data-testid="btn-save"]')

    await expect(page.locator('xpath=//div[@data-testid="status-text"]')).toHaveText("Idle")
})

test("Mouse hover", async ({ page } ) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations")

    await page.getByTestId("hover-target").hover()

    await expect(page.getByTestId("tooltip")).toHaveText(/Tooltip visible/)
})

test("Navigate", async ({ page } ) => {
    const url = "https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations"
    await page.goto(url)

    await page.getByText("Session 1 — Locator Finding").click()

    await expect(page).toHaveURL(/.*session-1-locators/)
    await expect(page).toHaveURL("https://swongsuddee.github.io/playwright-playground/sessions/session-1-locators")
});

test("Input text", async ({ page } ) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-2")
    const inputText = "Playwright is awesome!"

    await page.fill('css=#username', inputText)
    // await page.getByPlaceholder("e.g. John")

    await expect(page.getByTestId("username-value")).toHaveText(inputText)
})

test("Input typing", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-2")
    const inputText = "Playwright is awesome!"

    await page.click('css=#username')
    await page.keyboard.type(inputText)

    await expect(page.getByTestId("username-value")).toHaveText(inputText)
    await expect(page.locator('css=#username')).toHaveValue(inputText)
})

test("Input password with masking", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-2")
    const passwordText = "Password"

    await page.getByTestId("input-password").fill(passwordText)

    await expect(page.getByTestId("password-len")).toHaveText(passwordText.length.toString())
    await expect(page.getByTestId("input-password")).toHaveValue(passwordText)
})

test("Retrieve text content", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-3")

    const textContent = await page.getByTestId("weird-text").textContent()

    expect(textContent).toBe("  Hello   Playwright  ")
    expect(textContent?.trim()).toBe("Hello   Playwright")
    expect(textContent).toMatch(/Hello\s+Playwright/)
})

test("Retrieve all text content", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-1-locators")

    const listTextContents = await page.locator("xpath=//ul[@data-testid='seat-list']/li").allTextContents()

    expect(listTextContents).toEqual(["2A", "2B", "3C", "3D"]) //->ลำดับจต้องตรงเป๊ะ
    expect(listTextContents).toEqual(expect.arrayContaining(["3D", "2A", "3C", "2B"])) //->ลำดับไม่ต้องตรงเป๊ะได้
    expect(listTextContents).toContain("3C")
    expect(listTextContents).toEqual(expect.arrayContaining(["3D", "2A"]))
    expect(listTextContents).toHaveLength(4)
    expect(listTextContents[0]).toBe("2A")
})

test("Select option from dropdown value (Single select)", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-5")

    await page.getByTestId("select-seat-type").selectOption("standard")

    await expect(page.getByTestId("value-seatType")).toHaveText("standard")
})

test("Custom dropdown selection", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-5")

    await page.getByTestId("dropdown-country").click()
    await page.getByTestId("country-Thailand").click()

    await expect(page.getByTestId("value-country")).toHaveText("Thailand")

})

// test("Checkbox operation", async ({ page }) => {
//     await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-5")

// })

test("Radio button operations", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-5")

    await page.getByTestId("radio-cash").check()

    await expect(page.getByTestId("radio-cash")).toBeChecked()
    await expect(page.getByTestId("value-payment")).toHaveText("cash")

})

test("Date picker operation", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-6")
    const dateToSelect = "2026-02-01" // Format: YYY-MM-DD

    await page.getByTestId("input-date").fill(dateToSelect)

    const selectedDate  = await page.getByTestId("input-date").inputValue()
    expect(selectedDate).toBe(dateToSelect)
})

test("Toggle switch operation", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-7")

    await page.getByTestId("toggle").check()

    const isChecked = await page.getByTestId("toggle").getAttribute("aria-checked")
    expect(isChecked).toBe("true")

    await expect(page.getByTestId("toggle-label")).toHaveText("ON")
})

test("Single file upload", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-8")
    const filePath = "/Users/pijittrasukvatanakul/Downloads/playwright-class/image/image_1.jpg"

    await page.getByTestId("single-file-input").setInputFiles(filePath)

    const uploadFileNames = await page.locator("xpath=//div[@data-testid='single-file-name']").allTextContents()
    expect(uploadFileNames).toEqual(["image_1.jpg"])
})

test("Multiple files upload", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-8")
    const filePaths = [
        "/Users/pijittrasukvatanakul/Downloads/playwright-class/image/image_1.jpg",
        "/Users/pijittrasukvatanakul/Downloads/playwright-class/image/image_2.jpg"]

    await page.getByTestId("bulk-file-input").setInputFiles(filePaths)

    // const uploadFileNames = await page.locator("xpath=//div[@data-testid='bulk-file-name']").allTextContents()
    // expect(uploadFileNames).toEqual(["image_1.jpg", "image_2.jpg"])

    // Alternative assertion
    const uploadedFileList = await page.getByTestId("bulk-img-preview").all()
    const fileNames = []
    for (const fileElement of uploadedFileList) {
        const fileName = await fileElement.getAttribute("alt")
        fileNames.push(fileName)
    }
    expect(fileNames).toEqual(["preview-0", "preview-1"])
})

import fs from "fs";
test.use({ acceptDownloads: true });

test("File download", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-9")

    const [download] = await Promise.all([
        page.waitForEvent('download'),  // Wait for the download to start
        page.getByTestId("btn-download").click(),   // Triggers the download
    ]);

    const downloadPath = "./downloads/downloaded-example.txt"
    await download.saveAs(downloadPath)

    const isExist = fs.existsSync(downloadPath) //Check ว่าไฟล์ที่ download มาอยู่ใน folder path จริงหรือไม่
    expect(isExist).toBeTruthy()

    const content = fs.readFileSync (downloadPath, 'utf-8') //Check content ข้างในไฟล์ว่าถูกต้องจริงหรือไม่
    expect(content).toMatch(/Ticket generated at:/)
})

test("Scroll to element", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-10")

    const targetElement1 = page.getByTestId("item-9")
    await targetElement1.scrollIntoViewIfNeeded()

    const targetElement2 = page.getByTestId("item-19")
    await targetElement2.scrollIntoViewIfNeeded()

    await expect(targetElement2).toBeVisible()
})

// test("Colosal drag to scroll", async ({ page }) => {
//     await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-11")

// })

test("Colosal drag to scroll", async ({ page }) => {
    await page.goto("https://swongsuddee.github.io/playwright-playground/sessions/session-2-basic-operations#2-11")

})