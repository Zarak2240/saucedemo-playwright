# Sauce Demo: Playwright test suite

![Playwright Tests](https://github.com/Zarak2240/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

Automated end-to-end tests for [Sauce Demo](https://www.saucedemo.com), a public practice shop for testers. Built with Playwright and TypeScript, using the Page Object pattern, and run in CI with GitHub Actions on desktop Chrome and a mobile Safari (iPhone 13) profile.

## Scope

| ID | Area | Scenario |
|----|------|----------|
| TC-01 | Login | Valid user reaches the products page |
| TC-02 | Login | Locked out user sees an error |
| TC-03 | Login | Wrong password is rejected |
| TC-04 | Login | Empty username shows a required message |
| TC-05 | Sorting | Price low to high sorts correctly |
| TC-06 | Sorting | Name Z to A sorts correctly |
| TC-07 | Cart | Adding an item updates the cart badge |
| TC-08 | Cart | Removing an item clears the cart badge |
| TC-09 | Checkout | Customer can complete an order |
| TC-10 | Checkout | Missing first name shows an error |

Out of scope: performance testing and the burger menu / social links.

## How to run

```bash
npm install
npx playwright install
npm test
npm run report   # opens the HTML report
```

## Results

_Add a screenshot of your HTML report here and a short summary (tests run, passed, any flaky tests)._

## Bugs found

See [BUGS.md](BUGS.md). _Add a one-line summary of the most interesting bugs here._

## What I learned

_Write 3 or 4 sentences: what was hard, what you'd improve next (for example API tests or visual checks)._
