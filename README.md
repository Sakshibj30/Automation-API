# Playwright API Automation Testing

## 1. Project Overview

This project focuses on **API Automation Testing using Playwright and JavaScript**. The APIs are tested using the [Automation Exercise](https://automationexercise.com/api_list) website.

The main objective is to understand API testing and automate different API scenarios using Playwright.

A total of **14 API test cases** are covered using GET, POST, PUT, and DELETE HTTP methods.

## 2. Technologies Used

- JavaScript
- Node.js
- Playwright
- Visual Studio Code
- Automation Exercise API

## 3. Project Structure

```text
Automation_API_Testing/
│
├── tests/
│   ├── API_01_Get_All_Products.spec.js
│   ├── API_02_Post_All_Products.spec.js
│   ├── API_03_Get_All_Brands.spec.js
│   ├── API_04_Put_All_Brands.spec.js
│   ├── API_05_Search_Product.spec.js
│   ├── API_06_Search_Product_Without_Parameter.spec.js
│   ├── API_07_Verify_Login_Valid.spec.js
│   ├── API_08_Verify_Login_Without_Email.spec.js
│   ├── API_09_Delete_Verify_Login.spec.js
│   ├── API_10_Verify_Login_Invalid.spec.js
│   ├── API_11_Create_Account.spec.js
│   ├── API_12_Delete_Account.spec.js
│   ├── API_13_Update_Account.spec.js
│   └── API_14_Get_User_Detail.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Installation and Setup

### Step 1: Create a project folder

Create a folder named `Automation_API_Testing` and open it in VS Code.

### Step 2: Initialize Node.js

Open the VS Code terminal and execute:

```bash
npm init -y
```

### Step 3: Install Playwright

```bash
npm install -D @playwright/test
```

### Step 4: Install Playwright browsers (optional)

Browser installation is not required for API-only testing.

```bash
npx playwright install
```

### Step 5: Configure Playwright

Create a file named `playwright.config.js`:

```javascript
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30000,
    retries: 0,
    reporter: 'list',
});
```

### Step 6: Create the tests folder

Create a folder named `tests` and save all 14 API test files inside it.

## 5. API Test Cases

| API No. | API Test Scenario | HTTP Method |
|---|---|---|
| 1 | Get All Products List | GET |
| 2 | POST To All Products List | POST |
| 3 | Get All Brands List | GET |
| 4 | PUT To All Brands List | PUT |
| 5 | Search Product | POST |
| 6 | Search Product Without Parameter | POST |
| 7 | Verify Login With Valid Details | POST |
| 8 | Verify Login Without Email | POST |
| 9 | Delete To Verify Login | DELETE |
| 10 | Verify Login With Invalid Details | POST |
| 11 | Create/Register User Account | POST |
| 12 | Delete User Account | DELETE |
| 13 | Update User Account | PUT |
| 14 | Get User Account Detail By Email | GET |

## 6. API Endpoints

Base URL:

```text
https://automationexercise.com
```

| API | Endpoint |
|---|---|
| Products List | `/api/productsList` |
| Brands List | `/api/brandsList` |
| Search Product | `/api/searchProduct` |
| Verify Login | `/api/verifyLogin` |
| Create Account | `/api/createAccount` |
| Delete Account | `/api/deleteAccount` |
| Update Account | `/api/updateAccount` |
| Get User Detail | `/api/getUserDetailByEmail` |

## 7. How to Run the Tests

### Run all API test cases

```bash
npx playwright test
```

### Run a specific API test file

```bash
npx playwright test tests/API_01_Get_All_Products.spec.js
```

### Display all available test cases

```bash
npx playwright test --list
```

### Run tests with HTML report

```bash
npx playwright test --reporter=html
```

### Open the HTML report

```bash
npx playwright show-report
```

## 8. Testing Concepts Covered

The following concepts are used in this project:

- **GET:** Retrieve information from the server.
- **POST:** Send data to the server.
- **PUT:** Update existing information.
- **DELETE:** Delete existing information.
- **API Endpoint:** URL used to access an API.
- **Request:** Data sent to the server.
- **Response:** Data received from the server.
- **Status Code:** Indicates the result of an API request.
- **JSON:** Format used to exchange data.
- **Assertions:** Verify whether the actual result matches the expected result.

## 9. Important Notes

1. API 7, 12, 13, and 14 require a valid registered user account.
2. API 11 creates a new account. It generates a unique email address.
3. API 12 deletes an existing account. Run this test only with a disposable test account.
4. API 13 updates an existing user account.
5. API 10 uses invalid login credentials to verify the error response.
6. API 2, 4, and 9 verify whether unsupported HTTP methods are rejected.
7. Use the correct registered email and password wherever account authentication is required.

**Note:** Account-related tests may depend on test data. Run them with the appropriate account details and in a suitable order.

## 10. Expected Outcome

After executing the test scripts, Playwright displays the test execution results in the terminal.

The test cases validate:

- API response status codes.
- Response messages.
- JSON response data.
- Product and brand information.
- User login functionality.
- Account creation and deletion.
- Account information updates.
- User details retrieval.

## 11. Conclusion

This project provides practical knowledge of API Automation Testing using Playwright and JavaScript. It covers different HTTP methods and positive and negative test scenarios.

By completing this project, I gained hands-on experience in writing API automation scripts, validating API responses, using assertions, and executing automated test cases through the VS Code terminal.
