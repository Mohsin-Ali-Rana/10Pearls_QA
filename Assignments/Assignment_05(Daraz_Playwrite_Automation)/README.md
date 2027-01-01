# Daraz.pk – Playwright Automation Project

**Author:** Mohsin Ali  **Domain:** Quality Assurance

UI automation tests for the e-commerce website [Daraz.pk](https://www.daraz.pk) using **Playwright** (JavaScript) and the **Page Object Model (POM)**.

## What is automated

| Task | Test in `tests/daraz.spec.js` |
|------|-------------------------------|
| Navigate to Daraz.pk | Home page loads successfully |
| Search for "electronics" | Search for electronics shows the results page |
| Apply brand filter | Brand filter is applied and results are updated |
| Apply price filter (500–5000) | Price filter 500 to 5000 is applied |
| Validate product count | Product count is greater than zero |
| Open product details page | Product details page opens |
| Verify free shipping | Free Shipping label is visible when available |

## Project structure

```
Daraz-Playwright-Automation/
├── pages/                      Page Object classes
│   ├── HomePage.js             search box, open home page, search
│   ├── SearchResultsPage.js    filters, product count, open product
│   └── ProductDetailsPage.js   title and free shipping label
├── tests/
│   └── daraz.spec.js           the test cases
├── playwright.config.js        Playwright settings
├── package.json                dependencies and scripts
└── README.md
```

## Page Object Model

Each page of the website has its own class in the `pages` folder. The class keeps the **locators** of the page and the **actions** that can be done on it. The test file only calls these actions and contains the assertions. If the website changes, only the page class needs to be updated.

## Setup

1. Install [Node.js](https://nodejs.org) (version 18 or later).
2. Open a terminal in the project folder and run:

```
npm install
npx playwright install chromium
```

## Run the tests

```
npx playwright test
```

The browser window is visible while the tests run (`headless: false` in `playwright.config.js`). Other useful commands:

```
npx playwright test --headed                       run with a visible browser
npx playwright test -g "Product count"             run one test by name
npx playwright show-report                         open the HTML report
```

After a run, the HTML report is created in the `playwright-report` folder. Screenshots and traces of failed tests are saved in `test-results`.

## Notes

- The website content and prices change, so the tests check the page behaviour (URL, visible elements, product count > 0) and not fixed product names.
- The free shipping test checks the label only if it is shown for the selected product. If the product has no free shipping, a message is printed in the console.
- If Daraz shows a captcha or slider in the automated browser, solve it manually once and run the test again.
- If a locator stops working because the website was updated, find the new one with `npx playwright codegen https://www.daraz.pk` and change it in the matching file inside `pages`.

## Test results

| Total tests | Passed | Failed |
|-------------|--------|--------|
| 7 | 7 | 0 |

## Screenshots

Submission evidence is saved in `screenshots/`:

- `project-structure.png` — VS Code project files and folders
- `html-report.png` — Playwright HTML report showing 7 passed, 0 failed

Workflow screenshots:

- `home-page.png`
- `electronics-search.png`
- `brand-filter.png`
- `price-filter-500-5000.png`
- `product-details.png`

The HTML report is generated in `playwright-report/` after running the tests. Open it with `npx playwright show-report`.
