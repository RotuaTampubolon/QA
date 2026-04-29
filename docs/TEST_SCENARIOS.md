# Test Scenarios

**Document ID:** TS-001  
**Project:** SauceDemo Web Application — QA Audit  
**Version:** 1.0  
**Prepared by:** [Rotua Immanuela Tampubolon]


---

## Overview

Test scenarios are written at the feature level. Each scenario represents a distinct user behavior or system condition that requires validation. Detailed step-by-step execution is covered in TEST_CASES.md.

---

## Module 1: Authentication

| ID | Scenario | Type | Priority |
|---|---|---|---|
| TS-AUTH-001 | User logs in with valid credentials and is redirected to the product page | Happy Path | High |
| TS-AUTH-002 | User attempts to log in with an incorrect password | Negative | High |
| TS-AUTH-003 | User submits the login form with empty fields | Negative / Validation | High |
| TS-AUTH-004 | A locked-out user account is rejected with an appropriate message | Negative | Medium |
| TS-AUTH-005 | Logged-in user can log out and session is cleared | Happy Path | High |

---

## Module 2: Product Listing

| ID | Scenario | Type | Priority |
|---|---|---|---|
| TS-PROD-001 | All products are displayed correctly after login | Happy Path | Medium |
| TS-PROD-002 | Products can be sorted by price (low to high) | Happy Path | Medium |
| TS-PROD-003 | Products can be sorted by name (A to Z) | Happy Path | Low |
| TS-PROD-004 | Sort selection is retained when navigating back from product detail page | Edge Case | Low |

---

## Module 3: Cart Management

| ID | Scenario | Type | Priority |
|---|---|---|---|
| TS-CART-001 | User adds a single product to the cart | Happy Path | High |
| TS-CART-002 | User adds multiple products to the cart | Happy Path | High |
| TS-CART-003 | User removes a product from the cart | Happy Path | High |
| TS-CART-004 | Cart badge count reflects the correct number of items | Happy Path | Medium |
| TS-CART-005 | Cart state is cleared after logout (session isolation) | Security / Edge Case | High |

---

## Module 4: Checkout Flow

| ID | Scenario | Type | Priority |
|---|---|---|---|
| TS-CHK-001 | User completes checkout with valid product and shipping information | Happy Path | High |
| TS-CHK-002 | Checkout step is blocked when first name field is empty | Validation | High |
| TS-CHK-003 | Checkout step is blocked when last name field is empty | Validation | High |
| TS-CHK-004 | Checkout step is blocked when postal code field is empty | Validation | High |
| TS-CHK-005 | Whitespace-only input in checkout fields is treated as empty | Boundary | Medium |
| TS-CHK-006 | Order summary displays the correct product and price before confirmation | Happy Path | High |
| TS-CHK-007 | Confirmation page is displayed after successful order completion | Happy Path | High |

---

## Module 5: API Validation

| ID | Scenario | Type | Priority |
|---|---|---|---|
| TS-API-001 | POST /login returns 200 with valid credentials | Happy Path | High |
| TS-API-002 | POST /login returns 401 with invalid credentials | Negative | High |
| TS-API-003 | GET /products returns a list of products with correct schema | Happy Path | Medium |
| TS-API-004 | GET /products/:id returns correct product detail | Happy Path | Medium |

---

*Total scenarios: 26 across 5 modules.*