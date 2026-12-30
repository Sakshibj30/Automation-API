const { test, expect } = require('@playwright/test');

test('API 7 - Verify Login With Valid Details', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/verifyLogin',
        {
            form: {
                email: 'YOUR_REGISTERED_EMAIL',
                password: 'YOUR_PASSWORD'
            }
        }
    );

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User exists!');

    console.log(body);

});