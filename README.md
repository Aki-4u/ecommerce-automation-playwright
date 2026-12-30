# E-commerce automation with Playwright

UI and API tests for an online store, written in TypeScript. They cover the path a shopper takes, from login to a finished order, and the account and product APIs behind a store.

The tests run against two public practice sites:

| Layer | Site |
|---|---|
| UI | [Sauce Demo](https://www.saucedemo.com) |
| API | [Automation Exercise](https://automationexercise.com/api_list) |

## What is tested

| Area | Checks |
|---|---|
| Login | Valid login, locked user, wrong password, missing fields, page protection |
| Products | Sorting by price and name |
| Cart | Add, remove, badge count, items kept after refresh |
| Checkout | Full order, subtotal, tax and total, required fields |
| Products API | Response fields, unique ids, search, unsupported method, missing parameter |
| Account API | Create, sign in, read, update and delete |

UI tests run on desktop Chromium, desktop Firefox and a mobile viewport.

## Run it

You need Node.js 20 or later.

```bash
npm install
npx playwright install chromium firefox
npm test
```

| Command | What it runs |
|---|---|
| `npm run test:smoke` | The most important checks |
| `npm run test:ui` | UI tests in all three browsers |
| `npm run test:api` | API tests |
| `npm run test:headed` | UI tests with the browser visible |
| `npm run report` | Opens the last HTML report |

To use another environment, set `UI_BASE_URL` or `API_BASE_URL`.

## Structure

```
src/
  pages/      Page objects: locators and actions
  api/        API client
  fixtures/   Signed-in pages, API client, test accounts
  data/       Products, users, account builder
tests/
  ui/         Login, products, cart, checkout
  api/        Products, account
```

## Design choices

- **Assertions stay in the tests.** Page objects only find things and act on them.
- **Tests don't depend on each other.** Each UI test gets a new browser context. Each API test that needs an account creates its own and deletes it afterwards.
- **Totals are calculated, not copied.** The checkout test works out subtotal and tax from the prices.
- **API results are read from the body.** This practice API puts the real result in `responseCode`, so checking only the HTTP status would miss failures.
- **Failures leave evidence.** A failed test keeps a screenshot (UI) and a trace.

## Pipelines

GitHub Actions runs every test on each push to `main` and each pull request, then uploads the HTML report. `azure-pipelines.yml` does the same in Azure DevOps.

The practice sites are shared and outside this project's control, so CI retries a failed test twice.
