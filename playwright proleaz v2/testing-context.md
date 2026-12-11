# Playwright Automation Framework – Context and Coding Guidelines

## 1. Project Overview

This project uses Playwright with TypeScript for end-to-end UI test automation.

The automation framework follows the Page Object Model (POM) design pattern.

All generated code must follow the existing project structure, naming conventions, and coding standards.

### Technology Stack
- Playwright
- TypeScript
- Playwright Test Runner
- Page Object Model (POM)
- Visual Studio Code

## 2. General Instructions for AI Test Generators

When generating or modifying automation code:

1. First understand the existing project structure and framework implementation.
2. Inspect existing page classes, test files, base classes, fixtures, and helper methods before writing code.
3. Reuse existing methods and locators wherever possible.
4. Do not create duplicate page classes, utility methods, or test data.
5. Generate TypeScript code compatible with the existing Playwright version.
6. Follow the existing naming conventions and coding style.
7. Do not assume that a locator, method, or fixture exists without verifying it.
8. Do not modify the Playwright configuration unless explicitly requested.
9. If important application details are missing, ask for clarification instead of inventing selectors or expected results.
10. Provide complete, executable code with the correct imports and file locations.

## 3. Project Structure

Follow the existing project structure.

The recommended structure is:

```text
project-root/
│
├── tests/
│   ├── leaseCreation.spec.ts
│   └── login.spec.ts
│
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   └── LeaseCreationPage.ts
│
├── fixtures/
│   └── testFixtures.ts
│
├── test-data/
│   └── leaseTestData.json
│
├── utils/
│   └── commonUtils.ts
│
├── playwright.config.ts
└── PLAYWRIGHT_CONTEXT.md
```

Important:
- Use the actual structure available in the repository.
- Do not create the recommended folders if equivalent folders already exist.
- Keep test scripts inside the configured test directory.
- Keep page-specific locators and actions inside their respective page classes.

## 4. Page Object Model Guidelines

Each application page should have a corresponding page class.

A page class should contain:
- Page-specific locators.
- Reusable page actions.
- Navigation methods.
- Methods for filling forms and interacting with controls.
- Methods for retrieving values when required for assertions.

Test scripts should contain:
- Test scenarios.
- Test steps.
- Test data.
- Assertions.
- Calls to page object methods.

Do not place application-specific locators directly inside test scripts unless explicitly required.

### Page Class Example

```typescript
import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', {
            name: 'Login'
        });
    }

    async login(username: string, password: string) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
```

### Page Object Rules

1. Use `readonly` for locators where appropriate.
2. Initialize locators inside the constructor.
3. Use the Playwright `Page` instance passed to the constructor.
4. Use descriptive locator names.
5. Keep methods focused on one logical operation.
6. Use `async` and `await` for asynchronous Playwright actions.
7. Do not use fixed delays such as `waitForTimeout()` unless explicitly justified.
8. Do not use `page.$()` or `page.$$()` for new code.
9. Use `Locator` objects for elements that may be re-rendered.
10. Do not use `.all()` when a locator can be used directly with `count()`, `nth()`, or a locator action.

## 5. Locator Guidelines

Prefer locators in the following order:

1. `getByRole()`
2. `getByLabel()`
3. `getByPlaceholder()`
4. `getByText()`
5. `getByTestId()`
6. CSS or XPath when necessary.

Examples:

```typescript
page.getByRole('button', { name: 'Save' });

page.getByLabel('Lease Name');

page.getByPlaceholder('Enter lease name');

page.getByTestId('lease-save-button');

page.locator("//button[@aria-label='Edit']");
```

### Locator Rules

- Prefer accessible and user-facing locators.
- Use exact matching when necessary to avoid ambiguity.
- Verify whether a locator matches one or multiple elements.
- Use `.first()`, `.last()`, or `.nth()` only when the intended element is known.
- Do not invent XPath expressions without understanding the DOM.
- If multiple elements match, determine the correct locator instead of blindly selecting the first element.
- Use `locator()` for custom XPath or CSS selectors.
- For dynamic dropdowns, wait for the expected options and select the matching option.
- For tables, identify the correct row before locating buttons or values inside it.

## 6. Test Script Guidelines

Every test script should follow this structure:

1. Import the required Playwright functions and page classes.
2. Initialize the required page objects.
3. Navigate to the application or required page.
4. Perform the test steps using page object methods.
5. Verify the expected results using Playwright assertions.
6. Keep each test independent wherever possible.

### Test Script Example

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/');

    await loginPage.login(
        'testuser',
        'password'
    );

    await expect(
        page.getByRole('heading', { name: 'Dashboard' })
    ).toBeVisible();
});
```

### Test Script Rules

- Use `test()` for individual test cases.
- Use `test.describe()` to group related scenarios.
- Use meaningful test names that describe the expected behavior.
- Use `test.beforeEach()` only for common setup.
- Avoid unnecessary setup and teardown code.
- Do not hardcode credentials or sensitive information.
- Use existing fixtures if the project provides them.
- Do not duplicate login steps if an existing authentication fixture is available.
- Keep test scripts readable and focused on business scenarios.

## 7. Assertions and Validations

Use Playwright's built-in `expect()` assertions.

Examples:

```typescript
await expect(locator).toBeVisible();

await expect(locator).toBeEnabled();

await expect(locator).toHaveText('Approved');

await expect(locator).toHaveValue('1000');

await expect(page).toHaveURL(/dashboard/);
```

### Assertion Rules

- Validate the actual expected business result.
- Do not use arbitrary waits as a replacement for assertions.
- Use auto-retrying Playwright assertions wherever appropriate.
- Avoid unnecessary assertions that do not validate the test objective.
- Do not use `console.log()` as a replacement for a test assertion.
- Use the existing framework's reporting or logging methods if available.

## 8. Handling Multiple Elements

When multiple elements match the same locator, use Playwright Locator methods.

Example:

```typescript
const editButtons = page.getByRole('button', {
    name: 'Edit'
});

const count = await editButtons.count();

for (let i = 0; i < count; i++) {
    await editButtons.nth(i).click();
}
```

For dynamically changing pages:

- Re-evaluate the locator count when necessary.
- Do not store an array of elements using `.all()` unless there is a specific reason.
- Ensure the locator still points to the intended element after the page changes.
- If clicking an element changes the DOM, verify whether the next element remains available.

## 9. Test Data Management

Use the existing test data approach.

If test data is stored in JSON, follow the existing JSON structure.

Example:

```json
{
    "simpleLease": {
        "leaseName": "Automation Lease",
        "unitName": "DXBSFUN89",
        "leaseType": "Simple Lease"
    }
}
```

Test data should be:
- Reusable.
- Separate from test logic when appropriate.
- Easy to maintain.
- Consistent with the existing framework.

Do not invent application-specific test data or mandatory field values.

Use environment variables or existing secure configuration for credentials.

## 10. Wait Handling

Use Playwright's built-in waiting mechanisms.

Preferred:

```typescript
await locator.waitFor({
    state: 'visible'
});

await expect(locator).toBeVisible();

await page.waitForURL('**/dashboard');
```

Avoid:

```typescript
await page.waitForTimeout(5000);
```

Use fixed waits only when there is a documented technical reason.

Do not add unnecessary waits after every action.

## 11. Error Handling and Debugging

When modifying existing automation code:

1. Identify the actual cause of the failure.
2. Check whether the issue is caused by the locator, timing, page state, or test data.
3. Fix the root cause instead of adding arbitrary waits.
4. Preserve existing working functionality.
5. Explain any changes that affect the framework.

Do not suppress test failures using empty `catch` blocks.

Do not use `{ force: true }` unless the reason for bypassing normal actionability checks is understood.

## 12. Generating New Test Cases

When asked to generate a new test case:

1. Understand the business scenario.
2. Identify the preconditions and expected results.
3. Determine which existing page classes are required.
4. Inspect the existing locators and reusable methods.
5. Identify whether new page methods are required.
6. Generate the page object changes first.
7. Generate the test script using those methods.
8. Include the correct imports.
9. Include assertions for the expected result.
10. Explain where each file should be created or modified.

If the application flow or expected result is unclear, ask for the missing information.

## 13. Modifying Existing Test Cases

When asked to correct or modify a test:

- Modify only the requested section whenever possible.
- Preserve existing method names and framework conventions.
- Do not rewrite the entire test unless necessary.
- Explain why the original implementation was incorrect.
- Provide the corrected code with the correct imports if required.
- Mention any required changes to the page object class.

## 14. Expected AI Response Format

For a new test automation request, provide:

### A. Understanding
Briefly explain the scenario and expected result.

### B. Files to Create or Modify
Identify the relevant test and page object files.

### C. Page Object Code
Provide the required locators and reusable methods.

### D. Test Script
Provide the complete test script.

### E. Explanation
Explain how the test works and how the page object methods are called.

### F. Execution
Provide the appropriate command to execute the test.

Do not provide unnecessary framework changes or unrelated code.

## 15. Final Rules

- Follow the existing project implementation over generic examples.
- Do not assume the project uses a particular fixture or base class.
- Do not generate JavaScript when TypeScript is required.
- Do not use Selenium syntax.
- Do not introduce additional dependencies without approval.
- Do not invent selectors, application URLs, credentials, or business rules.
- Prefer maintainable, reusable, and readable automation code.
- Ensure all generated code is compatible with the existing Playwright framework.

## 16. Fixture Management

### Existing Fixture Structure

Before generating or modifying a test:
- Inspect the existing fixture files.
- Identify the custom `test` object and its exported fixtures.
- Check which page objects are available through fixtures.
- Check whether fixtures perform navigation, login, or other setup.
- Reuse existing fixtures wherever possible.

### Fixture Usage Rules

1. Import `test` from the existing custom fixture file when the project uses one.
2. Do not import the default `test` from `@playwright/test` if the project requires custom fixtures.
3. Use the existing fixture names and types.
4. Do not manually instantiate a page object if the fixture already provides it.
5. Do not duplicate login or navigation performed by a fixture.
6. Do not create new fixtures unless required by the scenario.
7. Keep fixture setup and teardown in the fixture implementation.
8. Do not modify existing fixtures unless explicitly requested or necessary.
9. Follow the existing fixture scope: test-scoped or worker-scoped.
10. Do not share a test-scoped Page object between independent tests.

### Fixture Imports

Use the existing project convention.

Example:

```typescript
import { test, expect } from '../fixtures/testFixtures';
```

If the project does not use custom fixtures:

```typescript
import { test, expect } from '@playwright/test';
```

Do not assume either import is correct without inspecting the project.

### Fixture-Based Test Example

```typescript
test('Verify lease creation', async ({
    leaseCreationPage
}) => {
    await leaseCreationPage.createLease();

    await expect(
        leaseCreationPage.successMessage
    ).toBeVisible();
});
```

The example is illustrative. Use the actual fixture names and page methods defined in the project.

## 17. Logging and Reporting

### Existing Logging Implementation

Before generating code:
- Inspect the existing logger utility.
- Identify whether the project uses a custom logger, Playwright test steps, console logging, or another reporting mechanism.
- Check where logs are stored.
- Identify how errors and exceptions are logged.
- Check whether screenshots, traces, and other failure artifacts are collected automatically.

### Logging Rules

1. Reuse the existing logging utility.
2. Do not create a new logger if one already exists.
3. Follow the existing logging format and naming conventions.
4. Use meaningful log messages describing important test actions.
5. Log important business operations such as login, lease creation, saving, and submission.
6. Log relevant test data identifiers, but never log passwords, tokens, or other secrets.
7. Avoid excessive logging for every locator action.
8. Do not use logging as a replacement for assertions.
9. Do not swallow exceptions or hide test failures.
10. Preserve the original error details when handling exceptions.

### Playwright Test Steps

Use `test.step()` when it improves the readability of the test report.

Example:

```typescript
await test.step('Create a new lease', async () => {
    await leaseCreationPage.createLease();
});

await test.step('Verify lease creation', async () => {
    await expect(
        leaseCreationPage.successMessage
    ).toBeVisible();
});
```

Use the existing logging utility alongside these steps only if required by the framework.

### Failure Logging

When a test fails:
- Preserve the original exception and stack trace.
- Use the existing failure logging mechanism.
- Capture screenshots, traces, or attachments according to the existing framework configuration.
- Do not add duplicate screenshots or logs if fixtures already collect them.
- Do not mark a failed test as passed.

### Test Logging Requirements

For every generated test, determine whether:
- Existing fixtures already log test execution.
- Page object methods already log important actions.
- The test requires additional business-level logging.

Only add the logging that is missing.

## 18. Logging and Fixture Inspection Checklist

Before generating a test script, verify:

- [ ] Which `test` object should be imported?
- [ ] Which fixtures are available?
- [ ] Which page objects are provided by fixtures?
- [ ] Does a fixture already perform login or navigation?
- [ ] Is there an existing logging utility?
- [ ] Are test steps already recorded in the report?
- [ ] Are screenshots or traces collected automatically?
- [ ] Where should additional logging be placed?
- [ ] Does the generated test follow the existing framework without duplicate setup?
