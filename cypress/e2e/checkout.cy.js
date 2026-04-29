// checkout.cy.js
// Module: Cart Management + Checkout Flow
// Coverage: TC-CART-001, TC-CART-002, TC-CHK-001, TC-CHK-002, TC-CHK-003
// Application: https://www.saucedemo.com

import { users, customer } from '../fixtures/users.json'

describe('Cart and Checkout', () => {

  beforeEach(() => {
    cy.visit('/')
    cy.login(users.standard.username, users.standard.password)
  })

  context('Cart management', () => {

    it('TC-CART-001: cart badge increments when a product is added', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

      cy.get('.shopping_cart_badge')
        .should('be.visible')
        .and('have.text', '1')
    })

    it('TC-CART-002: cart badge reflects correct count with multiple products', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

      cy.get('.shopping_cart_badge').should('have.text', '2')
    })

    it('TC-CART-003: removing a product updates cart count correctly', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

      cy.get('[data-test="remove-sauce-labs-backpack"]').click()

      cy.get('.shopping_cart_badge').should('have.text', '1')
    })

    it('TC-CART-004: cart badge disappears when all products are removed', () => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('[data-test="remove-sauce-labs-backpack"]').click()

      cy.get('.shopping_cart_badge').should('not.exist')
    })

  })

  context('Checkout — happy path', () => {

    beforeEach(() => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('.shopping_cart_link').click()
      cy.get('[data-test="checkout"]').click()
    })

    it('TC-CHK-001: completes checkout with valid customer information', () => {
      cy.get('[data-test="firstName"]').type(customer.firstName)
      cy.get('[data-test="lastName"]').type(customer.lastName)
      cy.get('[data-test="postalCode"]').type(customer.postalCode)
      cy.get('[data-test="continue"]').click()

      cy.get('.summary_info').should('be.visible')
      cy.get('[data-test="finish"]').click()

      cy.get('.complete-header')
        .should('be.visible')
        .and('contain', 'Thank you for your order')
    })

  })

  context('Checkout — validation', () => {

    beforeEach(() => {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get('.shopping_cart_link').click()
      cy.get('[data-test="checkout"]').click()
    })

    it('TC-CHK-002: blocks progress when first name is empty', () => {
      cy.get('[data-test="lastName"]').type(customer.lastName)
      cy.get('[data-test="postalCode"]').type(customer.postalCode)
      cy.get('[data-test="continue"]').click()

      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'First Name is required')
    })

    it('TC-CHK-003: blocks progress when last name is empty', () => {
      cy.get('[data-test="firstName"]').type(customer.firstName)
      cy.get('[data-test="postalCode"]').type(customer.postalCode)
      cy.get('[data-test="continue"]').click()

      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Last Name is required')
    })

    it('TC-CHK-004 (BUG-004): whitespace-only first name should be rejected — currently fails', () => {
      cy.get('[data-test="firstName"]').type('   ')
      cy.get('[data-test="lastName"]').type(customer.lastName)
      cy.get('[data-test="postalCode"]').type(customer.postalCode)
      cy.get('[data-test="continue"]').click()

      // Expected: form is blocked with "First Name is required"
      // Actual: form proceeds — this test is expected to FAIL (known bug BUG-004)
      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'First Name is required')
    })

  })

})