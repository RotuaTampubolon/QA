# Test Cases

**Document ID:** TC-001  
**Project:** SauceDemo Web Application — QA Audit  
**Version:** 1.0  
**Prepared by:** [Your Name]  
**Date:** [Date]

---

## Module 1: Authentication

---

### TC-AUTH-001 — Successful login with valid credentials

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-AUTH-001 |
| **Priority** | High |
| **Type** | Functional — Happy Path |
| **Precondition** | User is on the login page at https://www.saucedemo.com |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to https://www.saucedemo.com | Login page is displayed |
| 2 | Enter `standard_user` in the username field | Input is accepted |
| 3 | Enter `secret_sauce` in the password field | Input is masked |
| 4 | Click the "Login" button | — |
| 5 | Observe the resulting page | User is redirected to the inventory/products page. Page title shows "Products". |

**Test Data:**  
Username: `standard_user` / Password: `secret_sauce`

**Pass Criteria:** URL changes to `/inventory.html`. Product grid is visible.

---

### TC-AUTH-002 — Login with incorrect password

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-AUTH-002 |
| **Priority** | High |
| **Type** | Functional — Negative |
| **Precondition** | User is on the login page |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Enter `standard_user` in the username field | Input is accepted |
| 2 | Enter `wrongpassword` in the password field | Input is masked |
| 3 | Click the "Login" button | — |
| 4 | Observe the error message | An inline error message is displayed. User remains on the login page. |

**Test Data:**  
Username: `standard_user` / Password: `wrongpassword`

**Pass Criteria:** Error message is visible and descriptive. No redirect occurs.

---

### TC-AUTH-003 — Login with empty fields

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-AUTH-003 |
| **Priority** | High |
| **Type** | Functional — Validation |
| **Precondition** | User is on the login page. Both fields are empty. |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Leave username and password fields empty | Fields remain blank |
| 2 | Click the "Login" button | — |
| 3 | Observe the validation message | Error appears: "Epic sadface: Username is required" |

**Pass Criteria:** Error is displayed without a page reload. User is not redirected.

---

### TC-AUTH-004 — Login with a locked-out account

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-AUTH-004 |
| **Priority** | Medium |
| **Type** | Functional — Negative |
| **Precondition** | User is on the login page |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Enter `locked_out_user` in the username field | Input is accepted |
| 2 | Enter `secret_sauce` in the password field | Input is masked |
| 3 | Click the "Login" button | — |
| 4 | Observe the error message | Error message indicates the account is locked |

**Test Data:**  
Username: `locked_out_user` / Password: `secret_sauce`

**Pass Criteria:** Error message explicitly mentions account lockout, not a generic credential error.

---

### TC-AUTH-005 — Successful logout clears session

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-AUTH-005 |
| **Priority** | High |
| **Type** | Functional — Happy Path |
| **Precondition** | User is logged in as `standard_user` |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Click the hamburger menu (top-left) | Side navigation opens |
| 2 | Click "Logout" | — |
| 3 | Observe the resulting page | User is redirected to the login page |
| 4 | Press the browser Back button | Login page is shown again; product page is not accessible |

**Pass Criteria:** Session is cleared. Direct URL navigation to `/inventory.html` redirects back to login.

---

## Module 2: Cart Management

---

### TC-CART-001 — Add a product to the cart

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-CART-001 |
| **Priority** | High |
| **Type** | Functional — Happy Path |
| **Precondition** | User is logged in and on the products page |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Locate any product on the listing page | Product is visible with an "Add to Cart" button |
| 2 | Click "Add to Cart" on the selected product | Button label changes to "Remove" |
| 3 | Observe the cart icon (top-right) | Cart badge appears showing the count "1" |

**Pass Criteria:** Cart badge increments correctly. Button state changes to "Remove".

---

### TC-CART-002 — Remove a product from the cart

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-CART-003 |
| **Priority** | High |
| **Type** | Functional — Happy Path |
| **Precondition** | User is logged in; at least one product is in the cart |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Click the cart icon | Cart page is displayed with the added product |
| 2 | Click "Remove" next to the product | Product is removed from the cart |
| 3 | Observe the cart | Cart is empty; no items are listed |
| 4 | Observe the cart icon | Cart badge disappears |

**Pass Criteria:** Product is removed. Badge count updates to 0 or disappears.

---

## Module 3: Checkout Flow

---

### TC-CHK-001 — Complete checkout with valid data

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-CHK-001 |
| **Priority** | High |
| **Type** | Functional — Happy Path (Critical Path) |
| **Precondition** | User is logged in; at least one product is in the cart |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Click the cart icon | Cart page is shown with the product |
| 2 | Click "Checkout" | Checkout information form is displayed |
| 3 | Enter `John` in First Name | Input accepted |
| 4 | Enter `Doe` in Last Name | Input accepted |
| 5 | Enter `12345` in Postal Code | Input accepted |
| 6 | Click "Continue" | Order summary page is displayed |
| 7 | Verify product and price in summary | Correct product name and price are shown |
| 8 | Click "Finish" | Confirmation page is displayed |
| 9 | Read the confirmation message | "Thank you for your order!" is visible |

**Test Data:**  
First Name: `John` / Last Name: `Doe` / Postal Code: `12345`

**Pass Criteria:** Confirmation page loads. Correct completion message is displayed.

---

### TC-CHK-002 — Checkout blocked with empty first name

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-CHK-002 |
| **Priority** | High |
| **Type** | Functional — Validation |
| **Precondition** | User is on the checkout information form |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Leave First Name field empty | Field is blank |
| 2 | Fill Last Name and Postal Code with valid values | Inputs accepted |
| 3 | Click "Continue" | — |
| 4 | Observe the form | Error message: "First Name is required" |

**Pass Criteria:** Form submission is blocked. Error message is displayed inline.

---

### TC-CHK-003 — Whitespace-only input treated as empty

| Field | Detail |
|---|---|
| **Scenario Ref** | TS-CHK-005 |
| **Priority** | Medium |
| **Type** | Boundary — Validation |
| **Precondition** | User is on the checkout information form |

**Test Steps:**

| Step | Action | Expected Result |
|---|---|---|
| 1 | Enter multiple spaces in the First Name field | Spaces are entered |
| 2 | Fill Last Name and Postal Code with valid values | Inputs accepted |
| 3 | Click "Continue" | — |
| 4 | Observe the behavior | Form should reject whitespace-only input as invalid |

**Pass Criteria:** Whitespace input is treated as empty. Error message is shown.  
**Actual Result (observed):** Form proceeds to the next step — whitespace is accepted as valid input.  
**Defect Reference:** BUG-004

---

*Total test cases documented: 12. Detailed steps provided for all High and Medium priority cases.*