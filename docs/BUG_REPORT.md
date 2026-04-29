# Bug Report

**Document ID:** BR-001  
**Project:** SauceDemo Web Application — QA Audit  
**Version:** 1.0  
**Prepared by:**[Rotua Immanuela Tampubolon]  

---

## Severity Classification

| Severity | Definition |
|---|---|
| Critical | Application crash, data loss, security vulnerability, or complete feature failure |
| High | Core functionality broken with no workaround |
| Medium | Feature behaves incorrectly but a workaround exists |
| Low | Minor UX issue or cosmetic defect with no functional impact |

---

## Bug Summary

| ID | Title | Module | Severity | Priority | Status |
|---|---|---|---|---|---|
| BUG-001 | Generic error message does not distinguish unknown user from wrong password | Authentication | Medium | Medium | Open |
| BUG-002 | Cart badge retains previous session state after logout | Cart / Session | High | High | Open |
| BUG-003 | "Add to Cart" button lacks loading or disabled state during action | Cart | Low | Low | Open |
| BUG-004 | Checkout form accepts whitespace-only input as valid | Checkout | Medium | Medium | Open |
| BUG-005 | Sort selection resets after navigating back from product detail | Product Listing | Low | Low | Open |

---

---

## BUG-001

**Title:** Generic error message does not distinguish unknown user from wrong password

| Field | Detail |
|---|---|
| **Bug ID** | BUG-001 |
| **Module** | Authentication |
| **Severity** | Medium |
| **Priority** | Medium |
| **Status** | Open |
| **Found in** | TC-AUTH-002 |
| **Environment** | Chrome 124, Windows 10, https://www.saucedemo.com |
| **Reported by** | [Your Name] |
| **Date** | [Date] |

**Description:**  
When a user enters a username that does not exist in the system, the error message returned is identical to the one shown when a valid username is paired with an incorrect password. The application gives no indication as to which credential is invalid.

**Steps to Reproduce:**

1. Navigate to https://www.saucedemo.com.
2. Enter a username that does not exist in the system (e.g., `unknown_user`).
3. Enter any password (e.g., `anypassword`).
4. Click "Login".
5. Observe the error message.

**Expected Result:**  
The error message clearly communicates that the username was not found, enabling the user to understand whether to correct their username or recover their password.

Example: *"No account found with that username. Please check and try again."*

**Actual Result:**  
The error message reads: *"Epic sadface: Username and password do not match any user in this service"* — identical to the message shown for a wrong password on a valid account.

**Impact:**  
Users cannot distinguish between a non-existent account and a wrong password. This increases friction during account recovery and may lead to unnecessary support requests. In systems with account lockout policies, this ambiguity compounds the problem.

**Recommendation:**  
Return distinct error messages for (a) unrecognized username and (b) incorrect password for a valid account. If security policy requires not revealing whether a username exists, document that this is an intentional design decision.

---

---

## BUG-002

**Title:** Cart badge retains previous session state after logout

| Field | Detail |
|---|---|
| **Bug ID** | BUG-002 |
| **Module** | Cart / Session Management |
| **Severity** | High |
| **Priority** | High |
| **Status** | Open |
| **Found in** | TC-AUTH-005, TS-CART-005 |
| **Environment** | Chrome 124, Windows 10, https://www.saucedemo.com |
| **Reported by** | [Your Name] |
| **Date** | [Date] |

**Description:**  
After a user logs out, the cart badge briefly continues to display the item count from the previous session when a new user logs in. The cart data from one user session leaks into the next session for a short period.

**Steps to Reproduce:**

1. Log in as `standard_user` / `secret_sauce`.
2. Add 2 or more products to the cart.
3. Open the hamburger menu and click "Logout".
4. Immediately log in as a different user (e.g., `problem_user` / `secret_sauce`).
5. Observe the cart icon before the page fully re-renders.

**Expected Result:**  
Upon login, the cart badge reflects the new user's cart state (empty, for a fresh session). No data from the previous session should be visible at any point.

**Actual Result:**  
The cart badge briefly shows the item count from the previous user's session before resetting. Depending on render timing, the old count can be visible for 1–3 seconds.

**Impact:**  
This constitutes a session isolation failure. In a production application with real user data, this behavior could expose one user's cart contents (product preferences, quantities) to another user. This is a privacy and security concern in addition to a UX defect.

**Recommendation:**  
Cart state should be cleared entirely on logout — from both local storage and any in-memory state. A session boundary should be enforced before rendering any page element for the new user.

---

---

## BUG-003

**Title:** "Add to Cart" button lacks loading or disabled state during action

| Field | Detail |
|---|---|
| **Bug ID** | BUG-003 |
| **Module** | Product Listing / Cart |
| **Severity** | Low |
| **Priority** | Low |
| **Status** | Open |
| **Found in** | TC-CART-001 |
| **Environment** | Chrome 124, Throttled connection (Slow 3G), Windows 10 |
| **Reported by** | [Your Name] |
| **Date** | [Date] |

**Description:**  
When a user clicks "Add to Cart", the button transitions from "Add to Cart" to "Remove" without any intermediate loading or disabled state. On slower connections, this window creates an opportunity for duplicate clicks and unintended duplicate requests.

**Steps to Reproduce:**

1. Open Chrome DevTools > Network > set throttling to "Slow 3G".
2. Log in and navigate to the products page.
3. Click "Add to Cart" on any product.
4. Observe the button state between click and state change.

**Expected Result:**  
The button is immediately disabled or shows a loading indicator after the first click, preventing duplicate submissions until the action is confirmed.

**Actual Result:**  
The button remains active and clickable during the transition period. No visual feedback indicates that the action is in progress.

**Impact:**  
Low risk in current form (client-side state only), but would cause duplicate add-to-cart requests in a real API-backed implementation. Also reduces perceived responsiveness.

**Recommendation:**  
Disable the button immediately on click. Optionally, display a brief spinner or transition animation before rendering the final "Remove" state.

---

---

## BUG-004

**Title:** Checkout form accepts whitespace-only input as valid

| Field | Detail |
|---|---|
| **Bug ID** | BUG-004 |
| **Module** | Checkout |
| **Severity** | Medium |
| **Priority** | Medium |
| **Status** | Open |
| **Found in** | TC-CHK-003 |
| **Environment** | Chrome 124, Windows 10, https://www.saucedemo.com |
| **Reported by** | [Your Name] |
| **Date** | [Date] |

**Description:**  
The checkout form's input validation only checks whether the field is empty (no characters). It does not validate against whitespace-only input. Entering one or more space characters in the First Name, Last Name, or Postal Code fields passes validation and allows the user to proceed to the order summary step.

**Steps to Reproduce:**

1. Log in and add any product to the cart.
2. Proceed to checkout.
3. In the "First Name" field, enter a string of spaces (e.g., press the spacebar 3 times).
4. Fill "Last Name" and "Postal Code" with valid values.
5. Click "Continue".
6. Observe whether the form advances.

**Expected Result:**  
Whitespace-only input is treated as logically empty. Validation rejects the input and displays an appropriate error message: *"First Name is required."*

**Actual Result:**  
The form accepts whitespace-only input and proceeds to the order summary page. The First Name field in the summary is blank or contains only invisible characters.

**Impact:**  
Orders could be placed with effectively empty customer information. This would cause downstream issues in order processing, shipping, and customer support. Proper input sanitization (trim + empty check) is a standard form validation practice.

**Recommendation:**  
Apply `.trim()` to all text inputs before validation. If the trimmed value is empty, treat the field as unfilled and display the required field error.

---

---

## BUG-005

**Title:** Sort selection resets after navigating back from product detail page

| Field | Detail |
|---|---|
| **Bug ID** | BUG-005 |
| **Module** | Product Listing |
| **Severity** | Low |
| **Priority** | Low |
| **Status** | Open |
| **Found in** | TS-PROD-004 |
| **Environment** | Chrome 124, Windows 10, https://www.saucedemo.com |
| **Reported by** | [Your Name] |
| **Date** | [Date] |

**Description:**  
When a user applies a sort filter on the products page (e.g., "Price — Low to High"), then clicks into a product detail page and navigates back using the browser back button, the sort selection reverts to the default value. The user's filter preference is not preserved across navigation.

**Steps to Reproduce:**

1. Log in and navigate to the products page.
2. Change the sort dropdown from "Name (A to Z)" to "Price (low to high)".
3. Verify that products are reordered accordingly.
4. Click on any product to open its detail page.
5. Click the browser Back button.
6. Observe the sort dropdown and product order.

**Expected Result:**  
The previously selected sort filter is retained. Products remain in the same order the user had selected.

**Actual Result:**  
The sort dropdown resets to the default ("Name (A to Z)") and products are reordered accordingly.

**Impact:**  
Users browsing products with a specific sort preference must reapply the filter each time they navigate away. This is a UX friction point, particularly for users comparing prices across multiple products.

**Recommendation:**  
Persist the sort selection in URL query parameters (e.g., `?sort=price_asc`) or in session storage. This ensures the filter is restored correctly on back navigation and also makes the sorted view bookmarkable.

---

*Total defects reported: 5 (1 High, 2 Medium, 2 Low). All defects were found during manual exploratory testing against defined test scenarios.*