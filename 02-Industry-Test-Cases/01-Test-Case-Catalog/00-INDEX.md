# Master Test Case Index (TC-001–TC-050)

One row per test case. Use this as the entry point; click through to the module file for full detail (steps, data, Playwright concepts, interview questions).

See the [field legend](README.md#field-legend-applies-to-every-test-case) for column meanings.

| ID | Title | Module | Priority | Tags | Automation Priority | Difficulty |
|---|---|---|---|---|---|---|
| [TC-001](TC-Login.md#tc-001--successful-login-with-standard_user) | Successful login with `standard_user` | Login | Critical | smoke, sanity, regression | P0 | Beginner |
| [TC-002](TC-Login.md#tc-002--login-blocked-for-locked_out_user) | Login blocked for `locked_out_user` | Login | Critical | smoke, negative, regression | P0 | Beginner |
| [TC-003](TC-Login.md#tc-003--login-fails-with-an-invalid-password) | Login fails with an invalid password | Login | High | negative, regression | P1 | Beginner |
| [TC-004](TC-Login.md#tc-004--login-fails-with-an-unregistered-username) | Login fails with an unregistered username | Login | High | negative, regression | P1 | Beginner |
| [TC-005](TC-Login.md#tc-005--login-fails-when-username-is-empty) | Login fails when username is empty | Login | Medium | negative, regression | P1 | Beginner |
| [TC-006](TC-Login.md#tc-006--login-fails-when-password-is-empty) | Login fails when password is empty | Login | Medium | negative, regression | P1 | Beginner |
| [TC-007](TC-Login.md#tc-007--login-fails-when-both-fields-are-empty) | Login fails when both fields are empty | Login | Medium | negative, regression | P1 | Beginner |
| [TC-008](TC-Login.md#tc-008--login-succeeds-for-problem_user-despite-known-ui-bugs) | Login succeeds for `problem_user` despite known UI bugs | Login | Medium | regression | P2 | Intermediate |
| [TC-009](TC-Login.md#tc-009--login-succeeds-for-performance_glitch_user-with-a-delayed-response) | Login succeeds for `performance_glitch_user` with a delayed response | Login | Medium | regression | P2 | Intermediate |
| [TC-010](TC-Login.md#tc-010--login-succeeds-for-error_user-and-visual_user-data-driven) | Login succeeds for `error_user` and `visual_user` (data-driven) | Login | Low | regression | P2 | Intermediate |
| [TC-011](TC-Inventory.md#tc-011--inventory-page-loads-with-6-products) | Inventory page loads with 6 products | Inventory | Critical | smoke, sanity | P0 | Beginner |
| [TC-012](TC-Inventory.md#tc-012--add-a-single-product-to-cart-from-inventory) | Add a single product to cart from inventory | Inventory | Critical | smoke, sanity | P0 | Beginner |
| [TC-013](TC-Inventory.md#tc-013--add-multiple-products-to-cart-from-inventory) | Add multiple products to cart from inventory | Inventory | High | sanity, regression | P1 | Beginner |
| [TC-014](TC-Inventory.md#tc-014--remove-a-product-from-cart-directly-on-inventory-page) | Remove a product from cart directly on inventory page | Inventory | High | regression | P1 | Beginner |
| [TC-015](TC-Inventory.md#tc-015--cart-badge-count-updates-correctly-on-addremove) | Cart badge count updates correctly on add/remove | Inventory | High | regression | P1 | Intermediate |
| [TC-016](TC-Inventory.md#tc-016--problem_user-shows-broken-or-mismatched-product-images) | `problem_user` shows broken or mismatched product images | Inventory | Low | regression | P3 | Intermediate |
| [TC-017](TC-Product-Details.md#tc-017--navigate-to-product-details-from-inventory) | Navigate to Product Details from inventory | Product Details | High | sanity, regression | P1 | Beginner |
| [TC-018](TC-Product-Details.md#tc-018--product-details-content-matches-the-inventory-listing) | Product Details content matches the inventory listing | Product Details | Medium | regression | P1 | Beginner |
| [TC-019](TC-Product-Details.md#tc-019--add-to-cart-from-the-product-details-page) | Add to cart from the Product Details page | Product Details | High | regression | P1 | Beginner |
| [TC-020](TC-Product-Details.md#tc-020--back-button-returns-to-inventory-with-state-preserved) | Back button returns to inventory with state preserved | Product Details | Medium | regression | P2 | Intermediate |
| [TC-021](TC-Sorting.md#tc-021--sort-products-by-name-a-to-z) | Sort products by Name (A to Z) | Sorting | Medium | sanity, regression | P1 | Beginner |
| [TC-022](TC-Sorting.md#tc-022--sort-products-by-name-z-to-a) | Sort products by Name (Z to A) | Sorting | Medium | regression | P1 | Beginner |
| [TC-023](TC-Sorting.md#tc-023--sort-products-by-price-low-to-high) | Sort products by Price (low to high) | Sorting | Medium | regression | P1 | Beginner |
| [TC-024](TC-Sorting.md#tc-024--sort-products-by-price-high-to-low) | Sort products by Price (high to low) | Sorting | Medium | regression | P1 | Beginner |
| [TC-025](TC-Cart.md#tc-025--cart-page-displays-all-added-items-correctly) | Cart page displays all added items correctly | Cart | Critical | smoke, sanity | P0 | Beginner |
| [TC-026](TC-Cart.md#tc-026--remove-an-item-from-the-cart-page) | Remove an item from the Cart page | Cart | High | regression | P1 | Beginner |
| [TC-027](TC-Cart.md#tc-027--continue-shopping-button-returns-to-inventory) | "Continue Shopping" button returns to inventory | Cart | Low | regression | P2 | Beginner |
| [TC-028](TC-Cart.md#tc-028--cart-contents-persist-across-navigation) | Cart contents persist across navigation | Cart | High | regression | P1 | Intermediate |
| [TC-029](TC-Cart.md#tc-029--checkout-is-reachable-even-with-an-empty-cart) | Checkout is reachable even with an empty cart | Cart | Low | negative, regression | P3 | Intermediate |
| [TC-030](TC-Checkout.md#tc-030--checkout-step-one-accepts-valid-customer-info) | Checkout Step One accepts valid customer info | Checkout | Critical | smoke, sanity | P0 | Beginner |
| [TC-031](TC-Checkout.md#tc-031--checkout-step-one-rejects-a-missing-first-name) | Checkout Step One rejects a missing First Name | Checkout | High | negative, regression | P1 | Beginner |
| [TC-032](TC-Checkout.md#tc-032--checkout-step-one-rejects-a-missing-last-name) | Checkout Step One rejects a missing Last Name | Checkout | High | negative, regression | P1 | Beginner |
| [TC-033](TC-Checkout.md#tc-033--checkout-step-one-rejects-a-missing-postal-code) | Checkout Step One rejects a missing Postal Code | Checkout | High | negative, regression | P1 | Beginner |
| [TC-034](TC-Checkout.md#tc-034--checkout-overview-shows-correct-items-subtotal-tax-and-total) | Checkout Overview shows correct item(s), subtotal, tax, and total | Checkout | Critical | sanity, regression | P0 | Intermediate |
| [TC-035](TC-Checkout.md#tc-035--finish-button-completes-the-order-and-shows-confirmation) | Finish button completes the order and shows confirmation | Checkout | Critical | smoke, e2e | P0 | Beginner |
| [TC-036](TC-Checkout.md#tc-036--cancel-on-step-one-returns-to-the-cart-page) | Cancel on Step One returns to the Cart page | Checkout | Medium | regression | P2 | Beginner |
| [TC-037](TC-Checkout.md#tc-037--cancel-on-step-two-returns-to-the-products-page) | Cancel on Step Two returns to the Products page | Checkout | Medium | regression | P2 | Beginner |
| [TC-038](TC-Navigation.md#tc-038--hamburger-menu-opens-and-closes-correctly) | Hamburger menu opens and closes correctly | Navigation | Medium | sanity, regression | P1 | Beginner |
| [TC-039](TC-Navigation.md#tc-039--all-items-link-resets-the-view-to-the-inventory-page) | "All Items" link resets the view to the inventory page | Navigation | Medium | regression | P2 | Beginner |
| [TC-040](TC-Navigation.md#tc-040--about-link-navigates-to-the-sauce-labs-marketing-site) | "About" link navigates to the Sauce Labs marketing site | Navigation | Low | regression | P3 | Intermediate |
| [TC-041](TC-Navigation.md#tc-041--reset-app-state-clears-the-cart) | "Reset App State" clears the cart | Navigation | Medium | regression | P1 | Intermediate |
| [TC-042](TC-Logout.md#tc-042--logout-redirects-to-login-and-ends-the-session) | Logout redirects to login and ends the session | Logout | Critical | smoke, sanity | P0 | Beginner |
| [TC-043](TC-Logout.md#tc-043--browser-back-after-logout-does-not-restore-the-session) | Browser back after logout does not restore the session | Logout | High | negative, regression | P1 | Intermediate |
| [TC-044](TC-Validation-Negative.md#tc-044--direct-url-access-to-inventory-without-login-is-blocked) | Direct URL access to inventory without login is blocked | Validation/Negative | Critical | negative, regression, security | P1 | Intermediate |
| [TC-045](TC-Validation-Negative.md#tc-045--login-fields-safely-reject-sql-injection-style-input) | Login fields safely reject SQL-injection-style input | Validation/Negative | High | negative, regression, security | P1 | Intermediate |
| [TC-046](TC-Validation-Negative.md#tc-046--error-banner-close-button-dismisses-the-login-error) | Error banner close (X) button dismisses the login error | Validation/Negative | Low | regression | P2 | Beginner |
| [TC-047](TC-Validation-Negative.md#tc-047--cart-badge-count-stays-accurate-through-a-full-purchase-cycle) | Cart badge count stays accurate through a full purchase cycle | Validation/Negative | Medium | regression | P1 | Intermediate |
| [TC-048](TC-E2E-Regression.md#tc-048--e2e-login--add-items--checkout--confirmation) | E2E: login → add items → checkout → confirmation | E2E/Regression | Critical | smoke, e2e | P0 | Intermediate |
| [TC-049](TC-E2E-Regression.md#tc-049--e2e-regression-full-catalog-journey-with-sorting-details-and-visual_user) | E2E regression: full catalog journey with sorting, details, and `visual_user` | E2E/Regression | High | regression, e2e | P1 | Advanced |
| [TC-050](TC-E2E-Regression.md#tc-050--e2e-negative-to-positive-locked-user-blocked-then-standard-user-completes-a-purchase) | E2E negative-to-positive: locked user blocked, then standard user completes a purchase | E2E/Regression | High | regression, e2e, negative | P1 | Advanced |

## Related

- [README.md](README.md) — field legend and folder structure
- [02-Test-Data](../02-Test-Data/README.md)
- [03-Module-Mapping](../03-Module-Mapping/README.md)
- [04-Learning-Order](../04-Learning-Order/README.md)
