const { test, expect } = require('@playwright/test');

test('API 6 - Search Without Parameter', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/searchProduct',
        {
            form: {}
        }
    );

    const body = await response.json();

    expect(body.responseCode).toBe(400);

    console.log(body);

});