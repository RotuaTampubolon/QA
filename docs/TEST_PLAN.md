# Test Plan

**Document ID:** TP-001  
**Project:** SauceDemo Web Application — QA Audit  
**Version:** 1.0  
**Prepared by:** [Rotua Immanuela Tampubolon]  


---

## 1. Introduction

### 1.1 Purpose

This document defines the scope, approach, resources, and schedule for quality assurance activities on the SauceDemo web application. It serves as the primary reference for all testing decisions made during this project.

### 1.2 Application Under Test

| Field | Detail |
|---|---|
| Application | SauceDemo E-Commerce Web Application |
| URL | https://www.saucedemo.com |
| Type | Web-based retail platform |
| Environment | Staging / Demo |

---

## 2. Objectives

- Validate that core user flows function correctly under normal and edge-case conditions.
- Identify functional defects before they reach end users.
- Provide structured, reproducible test documentation that can be handed off to any team.
- Demonstrate coverage across manual testing, automation, and API validation.

---

## 3. Scope

### In Scope

- User Authentication (login, logout, session management)
- Product listing and sort/filter behavior
- Add to cart and cart management
- End-to-end checkout flow
- Client-side form validation
- API response validation for key endpoints

### Out of Scope

- Payment gateway processing (third-party system)
- Mobile native application
- Performance and load testing
- Accessibility (WCAG) compliance audit

---

## 4. Test Approach

| Testing Type | Method | Tool |
|---|---|---|
| Manual Testing | Exploratory + scripted | Browser (Chrome) |
| Automation Testing | Script-based E2E | Cypress + JavaScript |
| API Testing | Request/response validation | Postman |

**Prioritization strategy:** Risk-based. High-impact user flows (authentication, checkout) are covered first. Negative and boundary cases are added per module. Automation is applied to scenarios that are high-frequency or regression-prone.

---

## 5. Entry and Exit Criteria

### Entry Criteria

- Application is accessible and stable in the test environment.
- Test cases and scenarios have been reviewed and finalized.
- Test data is prepared.

### Exit Criteria

- All planned test cases have been executed.
- All High and Critical severity bugs have been documented.
- Test summary report has been produced.

---

## 6. Test Environment

| Component | Detail |
|---|---|
| Browser | Google Chrome (latest stable) |
| Operating System | Windows 10 / macOS |
| Automation Framework | Cypress 13.x |
| Node.js | v18+ |
| API Client | Postman v10 |

---

## 7. Risk Assessment

| Risk | Impact | Mitigation |
|---|---|---|
| Test environment instability | High | Use a stable public demo site (saucedemo.com) |
| Incomplete requirement documentation | Medium | Base test cases on observable application behavior |
| Time constraints | Medium | Prioritize critical path; defer low-priority edge cases |
| Data dependencies between tests | Low | Use beforeEach hooks to reset state before each test |

---

## 8. Deliverables

| Deliverable | Description |
|---|---|
| Test Plan (this document) | Scope, strategy, and risk assessment |
| Test Scenarios | Feature-level coverage outline |
| Test Cases | Step-by-step test specifications with expected results |
| Automation Suite | Cypress scripts for critical flows |
| Bug Reports | Structured defect reports for all identified issues |
| Test Summary | Execution results and overall quality assessment |

---

## 9. Test Schedule (5-Hour Sprint)

| Hour | Activity |
|---|---|
| Hour 1 | Environment setup, scope definition, test plan finalization |
| Hour 2 | Test scenario and test case writing |
| Hour 3 | Automation scripting (Cypress) |
| Hour 4 | Bug documentation and API testing (Postman) |
| Hour 5 | Documentation cleanup, README, repository finalization |

---

## 10. Roles and Responsibilities

| Role | Responsibility |
|---|---|
| QA Engineer | Test planning, test case design, automation, bug reporting |
| Developer (reference) | Bug reproduction support, fix verification |

---

*Document prepared as part of a QA portfolio project. All testing was conducted on a publicly available demo application.*