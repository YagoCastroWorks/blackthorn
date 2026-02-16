## Features

- Comprehensive cross-browser testing support for Chromium, Firefox, and WebKit.
- Maintainable and scalable test structure through Page Object Model (POM) design.


1. Test Plan: SauceDemo E-Commerce 

Scope and Objectives 
In Scope: E2E purchase: Login, Chart (add/remove) e Checkout complete.

Out of Scope: Performance Test, acessibility test, real payments methods.

2. Test Approach 

Functional Testing: Business Rules validation (ex: persistência do carrinho).
UI Validation: Robuts selectors focus on (data-test) to ensure better the user actions.
API Validation: Integrity validation via PW request context to simulate api calls.

3. Risk Assessment

Risco	                        Impacto	              Mitigação
Checkout Fail   	            Critical	          Sanity check on each deploy.
Inconsistência de Sessão	    High	              Validate before after refresh.

4. Entry and Exit Criteria 

Entry: Environtment Available and credencials (standard_user).
Exit: 100% critical cases passing and no issue with high severity found "Blocker" or "Critical".

## Playwright Features

This project leverages several powerful Playwright features:

- [Codegen](https://playwright.dev/docs/codegen) - Record and generate tests by interacting with your application

- [Debug UI Mode](https://playwright.dev/docs/running-tests#debug-tests-in-ui-mode) - Run tests and debug failures in a UI with time-travel debugging

- [Inspector](https://playwright.dev/docs/debug#playwright-inspector) - Debug tests with step-by-step execution

- [Trace Viewer](https://playwright.dev/docs/trace-viewer) - Run tests and view an HTML report, great for pipelines

## Prerequisites

- Git for version control
- [Node.js](https://nodejs.org/)
- VS Code (recommended) with extensions:
  - Playwright Test for VS Code

## Installation

1. Clone the repository :
   ```bash
   git clone https://github.com/YagoCastroWorks/blackthorn.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
## Usage

### Environment Setup

1. Copy the `.env.template` file to create your `.env`:

   ```
   # On Windows
   copy .env.template .env
   ```
2. Open the `.env` file and fill in your environment-specific values from the Vault for all passwords and the environment you want to hit:

   ```
    BASE_URL=https://www.saucedemo.com/
    USER_NAME=standard_user
    PASSWORD=secret_sauce
   ```

### Running Tests
#### UI

```bash
# Run all tests
npm run all-test

# Run tests in specific directory
npx playwright test tests/directoryName/

# Open Playwright GUI to see the detail of execution
npm uimode

```

### Reports

Test reports are automatically generated in the `playwright-report` directory after test runs. Open the report with:

```bash
npx playwright show-report
```

## Folder Structure

```
.
├── pages/                # Page Object Models (POMs) organized alphabetically
│   ├── LoginPage.ts      # Root-level page objects
│   └── base.ts           # Hierarchical fixture system combining all pages
│
├── tests/                # Test scripts organized by type
│   ├── api/              # API test scripts
│   └── ui/               # UI test scripts organized by functional domain
│   │
├── utils/                # Utility functions
├── playwright-report/    # Test reports
├── test-results/         # Test artifacts
├── playwright.config.ts  # Playwright configuration
├── package.json          # Project dependencies
├── tsconfig.json         # TypeScript configuration
```
