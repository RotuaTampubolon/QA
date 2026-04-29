# QA Portfolio — Web Application Testing

**Author:** [Rotua Immanuela Tampubolon]
**Role:** QA Engineer  
**Project Type:** End-to-End QA Audit (Time-boxed Sprint)  
**Application Under Test:** SauceDemo E-Commerce Web App  

---

## Overview

This portfolio project demonstrates a structured QA workflow applied to an e-commerce web application. It covers test planning, manual test case design, end-to-end automation using Cypress, REST API validation using Postman, and formal bug reporting — all executed within a focused 5-hour sprint.

The goal is to reflect how QA work is conducted in a real team environment: scoped, documented, reproducible, and traceable.

---

## Scope of Testing

| Module | Testing Type | Priority |
|---|---|---|
| User Authentication | Manual + Automation | High |
| Product Listing & Search | Manual | Medium |
| Add to Cart | Manual + Automation | High |
| Checkout Flow | Manual + Automation | High |
| Form Validation | Manual | High |
| API Endpoints | API Testing (Postman) | Medium |

---

## Technology Stack

| Tool | Purpose |
|---|---|
| Cypress 13 | End-to-end test automation |
| JavaScript | Automation scripting |
| Postman | REST API endpoint validation |
| GitHub | Version control and documentation |

---

## Project Structure

```
qa-portfolio/
├── README.md
├── package.json
├── cypress.config.js
├── docs/
│   ├── TEST_PLAN.md
│   ├── TEST_SCENARIOS.md
│   └── BUG_REPORT.md
├── test-cases/
│   └── TEST_CASES.md
├── cypress/
│   ├── e2e/
│   │   ├── auth.cy.js
│   │   └── checkout.cy.js
│   ├── fixtures/
│   │   └── users.json
│   └── support/
│       └── commands.js
└── postman/
    └── saucedemo_collection.json
```

---

## Running the Tests

**Prerequisite:** Node.js 18+

```bash
# Install dependencies
npm install

# Open Cypress interactive runner
npx cypress open

# Run all tests headless
npx cypress run

# Run a specific spec file
npx cypress run --spec "cypress/e2e/auth.cy.js"
```

---

## Test Execution Summary

| Module | Total TC | Passed | Failed | Blocked |
|---|---|---|---|---|
| Authentication | 5 | 4 | 1 | 0 |
| Product & Cart | 4 | 4 | 0 | 0 |
| Checkout Flow | 3 | 2 | 1 | 0 |
| **Total** | **12** | **10** | **2** | **0** |

---

## Key Defects Found

| ID | Title | Severity | Status |
|---|---|---|---|
| BUG-001 | Generic error message on login failure | Medium | Open |
| BUG-002 | Cart state persists across user sessions after logout | High | Open |
| BUG-003 | No loading state on "Add to Cart" button | Low | Open |
| BUG-004 | Checkout accepts whitespace-only input as valid | Medium | Open |
| BUG-005 | Sort filter resets after navigating back from product detail | Low | Open |

---

## QA Approach

Testing was prioritized by user impact and business risk. Critical flows — authentication and checkout — were covered first with both manual and automated tests. Negative and boundary cases were added to validate input handling. Bug reports are structured to be directly transferable to issue trackers such as Jira or Linear.

---

## Contact

**Name:** [Your Name]  
**Email:** [your@email.com]  
**LinkedIn:** [linkedin.com/in/yourprofile]  
**GitHub:** [github.com/yourusername]