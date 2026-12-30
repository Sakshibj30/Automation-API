const { test, expect } = require('@playwright/test');

test('API 4 - PUT To All Brands List', async ({ request }) => {

    const response = await request.put(
        'https://automationexercise.com/api/brandsList'
    );

    const body = await response.json();

    expect(body.responseCode).toBe(405);

    console.log(body);

});