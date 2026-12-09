# Sauce Demo: Playwright test suite

![Playwright Tests](https://github.com/Zarak2240/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

Automated end-to-end tests for [Sauce Demo](https://www.saucedemo.com), a public practice shop for testers. Built with Playwright and TypeScript, using the Page Object pattern, and run automatically with GitHub Actions on desktop Chrome and an iPhone 13 Safari profile.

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

Not automated: the burger menu and social links (covered by manual testing, see BUGS.md). Out of scope: performance testing.

## Tech

Playwright, TypeScript, Node.js, GitHub Actions.

## How to run

```bash
npm install
npx playwright install
npm test
npm run report   # opens the HTML report
```

## Design notes

- **Page Object pattern:** login steps live in `pages/LoginPage.ts` so tests stay short and readable.
- **Stable selectors:** tests use the site's `data-test` attributes instead of CSS classes or text positions.
- **Two profiles:** every test runs on desktop Chrome and on an iPhone 13 (WebKit) profile, so layout differences on a mobile browser are covered too.
- **Retries:** failed tests are retried so a one-off network problem is reported as flaky instead of failing the whole run.

## Problems I hit and how I fixed them

- **Every Mobile Safari test failed locally** with an SSL certificate error. WebKit on my Windows machine could not verify the site's certificate, while Chrome could. I read the error in the HTML report and set `ignoreHTTPSErrors` for the Mobile Safari profile only. This is acceptable for a public practice site and I would not use it on a real application.
- **One test failed with `ERR_CONNECTION_RESET`.** Re-running it passed, so it was a dropped connection. I added retries and reduced the number of parallel workers.

## Results

All automated tests pass locally and in GitHub Actions, on both desktop Chrome and the iPhone 13 Safari profile. Open the latest run in the Actions tab to see the HTML report.

## Bugs found

Manual exploratory testing found 5 bugs: four affecting `problem_user` (product images don't match the products, items can't be removed from the cart, the last name can't be entered at checkout, and sorting has no effect) and a broken About link in the menu. Full reports with steps to reproduce are in [BUGS.md](BUGS.md).

## What I learned

- How to structure a test project with Page Objects and reusable helpers.
- How to read a Playwright error and the HTML report to find the real cause of a failure.
- The difference between a failing test, a flaky test and an environment problem.
- How to run tests automatically on every push with GitHub Actions.
