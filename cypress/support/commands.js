// commands.js
// Custom Cypress commands for shared test actions

/**
 * cy.login(username, password)
 * Performs login via the UI.
 * Use this for tests where the login flow itself is NOT what is being tested.
 * For auth-specific tests, interact with the UI directly in the spec.
 */
Cypress.Commands.add('login', (username, password) => {
  cy.get('[data-test="username"]').clear().type(username)
  cy.get('[data-test="password"]').clear().type(password)
  cy.get('[data-test="login-button"]').click()
})

/**
 * cy.loginViaSession(username, password)
 * Performs login using Cypress session caching.
 * Use this in tests where login state needs to be preserved across multiple specs
 * without repeating the full login UI flow.
 */
Cypress.Commands.add('loginViaSession', (username, password) => {
  cy.session([username, password], () => {
    cy.visit('/')
    cy.get('[data-test="username"]').type(username)
    cy.get('[data-test="password"]').type(password)
    cy.get('[data-test="login-button"]').click()
    cy.url().should('include', '/inventory.html')
  })
})

/**
 * cy.addToCart(productTestId)
 * Adds a product to cart by its data-test attribute.
 * Example: cy.addToCart('sauce-labs-backpack')
 */
Cypress.Commands.add('addToCart', (productTestId) => {
  cy.get(`[data-test="add-to-cart-${productTestId}"]`).click()
})

/**
 * cy.proceedToCheckout()
 * Navigates from the current page to the checkout form.
 * Precondition: at least one item must be in the cart.
 */
Cypress.Commands.add('proceedToCheckout', () => {
  cy.get('.shopping_cart_link').click()
  cy.get('[data-test="checkout"]').click()
})

/**
 * cy.fillCheckoutForm(firstName, lastName, postalCode)
 * Fills in and submits the checkout information form.
 */
Cypress.Commands.add('fillCheckoutForm', (firstName, lastName, postalCode) => {
  cy.get('[data-test="firstName"]').clear().type(firstName)
  cy.get('[data-test="lastName"]').clear().type(lastName)
  cy.get('[data-test="postalCode"]').clear().type(postalCode)
  cy.get('[data-test="continue"]').click()
})