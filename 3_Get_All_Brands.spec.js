const { test, expect } = require('@playwright/test');

test('API 3 - Get All Brands List', async ({ request }) => {

    const response = await request.get(
        'https://automationexercise.com/api/brandsList'
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.brands).toBeDefined();

    console.log(body);

});