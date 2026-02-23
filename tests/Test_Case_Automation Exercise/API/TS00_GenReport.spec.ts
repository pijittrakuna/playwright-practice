import test, { APIResponse, expect, request } from "@playwright/test"

const BASE_URL = "https://dummyjson.com/posts"

test('TC01 - GET All User', async ({ request }) => {
    // 1. เรียกใช้งานเว็บด้วย method GET
    const response = await request.get(BASE_URL);

    // 2. pm.test("Status code is 200")
    // Playwright มี Built-in matcher สำหรับเช็ค OK (Status 200-299)
    // expect(response.ok()).toBeTruthy();
    // หรือจะเช็คแบบระบุตัวเลขตรงๆ เหมือน Postman:
    expect(response.status()).toBe(404);

    // 3. ดึงข้อมูล JSON
    const responseBody = await response.json();

    // 4. pm.test("tags = " + pm.response.json().posts[0].tags[0])
    const firstPostTag = responseBody.posts[0].tags[0];
  
    console.log(`tags = ${firstPostTag}`);

    // การเขียน Assertion เพื่อตรวจสอบค่า tag (แนะนำให้ใส่เพื่อให้ Test สมบูรณ์)
    expect(firstPostTag).toBeDefined();
});

test('TC02 - GET Only ID', async ({ request }) => {
    // 1. เรียกใช้งานเว็บด้วย GET (ตัวอย่างเรียกโพสต์ที่ 1 เพื่อให้มี tags ชั้นนอกสุด)
    const response = await request.get(BASE_URL + '/5');

    // 2. pm.test("Status code is 200")
    expect(response.status()).toBe(404);

    // 3. pm.test("Status code name has string")
    // ใน Playwright เราใช้ statusText() เพื่อดึงค่า "OK"
    expect(response.statusText()).toBe('OK');

    // 4. pm.test("Body matches string")
    const bodyText = await response.text();
    expect(bodyText).toContain('Hopes');

    // 5. pm.test("Content-Type is present")
    // ตรวจสอบว่ามี Header ชื่อ Content-Type หรือไม่
    const headers = response.headers();
    expect(headers).toHaveProperty('content-type'); 
    // หมายเหตุ: Playwright จะแปลงชื่อ Header เป็นตัวพิมพ์เล็ก (lowercase) ทั้งหมด

    // 6. pm.test("tags = " + pm.response.json().tags[0])
    const responseBody = await response.json();
    const firstTag = responseBody.tags[0];

    console.log(`tags = ${firstTag}`);

    // ตรวจสอบว่า tag ตัวแรกต้องมีค่า (ไม่ใช่ undefined)
    expect(firstTag).toBeDefined();
});


test('TC03 - GET Comment', async ({ request }) => {
  // เริ่มจับเวลา (Start Timer)
  const startTime = performance.now();

  // เรียกใช้งาน GET method
  const response = await request.get(BASE_URL + '/1/comments');

  // คำนวณเวลา (End Timer)
  const endTime = performance.now();
  const responseTime = endTime - startTime;

  // 1. pm.test("Status code is 200")
  expect(response.status()).toBe(404);

  // 2. pm.test("Response time is less than 1000ms")
  console.log(`Response time: ${responseTime.toFixed(2)}ms`);
  expect(responseTime).toBeLessThan(1000);

  // 3. pm.test("Status code name has string")
  // .statusText() จะคืนค่า เช่น "OK", "Not Found"
  expect(response.statusText()).toBe('OK');

  // 4. pm.test("Header is present")
  const headers = response.headers();
  
  // ตรวจสอบว่ามี Header ที่ต้องการหรือไม่
  // หมายเหตุ: Playwright จะเก็บชื่อ Header เป็นตัวพิมพ์เล็ก (lowercase) ทั้งหมด
  expect(headers).toHaveProperty('content-type');
  expect(headers).toHaveProperty('date');
});

