# Bugs found

Found by manual testing of https://www.saucedemo.com on 4 December 2026.

**Environment:** desktop browser on Windows (add your browser name and version here).

> Before you commit this file: confirm every step and result below by repeating it yourself, and fix anything that doesn't match what you saw.

---

## BUG-001: Product images don't match the product names (problem_user)

- **User:** `problem_user`
- **Steps to reproduce:**
  1. Log in as `problem_user` (password `secret_sauce`).
  2. Look at the product list.
- **Expected result:** Each product shows its own image.
- **Actual result:** The images shown do not match the product names. _(Describe exactly what you saw, e.g. whether every product shows the same picture.)_
- **Severity:** Medium. Customers can't tell what they are buying.

## BUG-002: Item can't be removed from the cart once added (problem_user)

- **User:** `problem_user`
- **Steps to reproduce:**
  1. Log in as `problem_user`.
  2. Select **Add to cart** on a product.
  3. Try to remove it with the **Remove** button. _(State whether you tried on the products page, the cart page, or both.)_
- **Expected result:** The item is removed and the cart badge goes down.
- **Actual result:** The item stays in the cart. _(Describe what you saw.)_
- **Severity:** High. Customers can't correct their order.

## BUG-003: Last name can't be entered at checkout (problem_user)

- **User:** `problem_user`
- **Steps to reproduce:**
  1. Log in as `problem_user` and add an item to the cart.
  2. Open the cart and select **Checkout**.
  3. Try to type a last name.
- **Expected result:** The last name field accepts text.
- **Actual result:** The last name can't be entered. _(Describe what you saw, e.g. nothing appears, or the text goes into another field.)_
- **Severity:** High. It blocks the order from being completed.

## BUG-004: "About" menu link leads to a "Page Not Found" page

- **User:** any user (add the one you used)
- **Steps to reproduce:**
  1. Open the site and log in.
  2. Open the menu (burger icon).
  3. Select **About**.
- **Expected result:** The About page opens.
- **Actual result:** The browser goes to `saucelabs.com/error/404` and shows "Page Not Found".
- **Severity:** Low to medium. It is a broken link, but the page it points to belongs to Sauce Labs' own website, so it may be fixed or changed by them.

---

## BUG-005: Sorting has no effect on the product list (problem_user)

- **User:** `problem_user`
- **Steps to reproduce:**
  1. Log in as `problem_user` (password `secret_sauce`).
  2. On the products page, open the sort dropdown.
  3. Choose each option in turn: Name (A to Z), Name (Z to A), Price (low to high), Price (high to low).
- **Expected result:** The products reorder to match the chosen option.
- **Actual result:** The order of the products does not change for any of the four options.
- **Severity:** Medium. Customers can't sort to find products or compare prices.
- **Related test:** `tests/problem-user.spec.ts` (marked as an expected failure)

---

## Checked and ruled out

- **Dynamic Catalog slider shows "Test.allTheThings() T-Shirt (Red)".** This is the real name of a product in the store, as it appears on the Products page, so it is not a bug. _(Confirm by finding the same name on the Products page before keeping this note.)_
