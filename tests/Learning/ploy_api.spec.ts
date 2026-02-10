import test, { APIResponse, expect, request } from "@playwright/test"

const BASE_URL = "https://jsonplaceholder.typicode.com";

test.describe("GET example", () => {

    test("GET /posts/1", async ({ request }) => {
        const res = await request.get(`${BASE_URL}/posts/1`);
        expect(res.status()).toBe(200);

        const data = await res.json(); //แปลง response เป็น json format
        expect(data).toMatchObject({
            userId: expect.any(Number),
            id: 1,
            title: expect.any(String),
            body: expect.any(String),
        });
    });
});

test("Sample auth", async ({ request }) => {
    const domain = "https://example.com";
    // const path = "/api/protected-resource";

    const payload = {
        phone: "0123456789",
        identity_type: "citizen_id",
        password: "password123",
    }

    const resp = await request.post(
        `${domain}/api/auth/login`,
        {
            data: payload,
            headers: {
                "Accept-Language": "NULL",
                "User-Agent": "QA_Automation",
            }
        }
    );

    expect(resp.status()).toBe(200);

    const respBody = await resp.json();
    const accessToken = respBody.data["access_token"];
    console.log("Access Token:", accessToken);
    expect(respBody).toEqual(
        expect.objectContaining({
            code: 200,
            status: "success",
            data: expect.objectContaining({
                access_token: expect.any(String),
                refresh_token: expect.any(String),
            })
        })
    )
});

