const { test, expect } = require('@playwright/test');

test('API 2 - POST To All Products List', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/productsList'
    );

    const body = await response.json();

    expect(body.responseCode).toBe(405);

    console.log(body);

});