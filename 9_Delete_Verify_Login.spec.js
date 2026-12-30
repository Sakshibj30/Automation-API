const { test, expect } = require('@playwright/test');

test('API 9 - Delete Verify Login', async ({ request }) => {

    const response = await request.delete(
        'https://automationexercise.com/api/verifyLogin'
    );

    const body = await response.json();

    expect(body.responseCode).toBe(405);

    console.log(body);

});