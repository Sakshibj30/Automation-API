const { test, expect } = require('@playwright/test');

test('API 5 - Search Product', async ({ request }) => {

    const response = await request.post(
        'https://automationexercise.com/api/searchProduct',
        {
            form: {
                search_product: 'top'
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(body.products).toBeDefined();

    console.log(body);

});