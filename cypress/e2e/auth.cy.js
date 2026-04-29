// auth.cy.js
// Module: Authentication
// Coverage: TC-AUTH-001 through TC-AUTH-005
// Application: https://www.saucedemo.com

import { users } from '../fixtures/users.json'

describe('Authentication', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  context('Successful login', () => {

    it('TC-AUTH-001: redirects to products page with valid credentials', () => {
      cy.login(users.standard.username, users.standard.password)

      cy.url().should('include', '/inventory.html')
      cy.get('.title').should('have.text', 'Products')
    })

  })

  context('Failed login attempts', () => {

    it('TC-AUTH-002: shows error message with incorrect password', () => {
      cy.login(users.standard.username, 'incorrect_password')

      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Username and password do not match')

      cy.url().should('not.include', '/inventory')
    })

    it('TC-AUTH-003: shows validation error when fields are empty', () => {
      cy.get('[data-test="login-button"]').click()

      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'Username is required')
    })

    it('TC-AUTH-004: shows locked account error for locked_out_user', () => {
      cy.login(users.locked.username, users.locked.password)

      cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain', 'locked out')
    })

  })

  context('Session management', () => {

    it('TC-AUTH-005: logout clears session and redirects to login page', () => {
      cy.login(users.standard.username, users.standard.password)

      cy.get('#react-burger-menu-btn').click()
      cy.get('#logout_sidebar_link').should('be.visible').click()

      cy.url().should('eq', Cypress.config('baseUrl') + '/')
      cy.get('[data-test="login-button"]').should('be.visible')
    })

    it('TC-AUTH-005b: protected route is inaccessible after logout', () => {
      cy.login(users.standard.username, users.standard.password)

      cy.get('#react-burger-menu-btn').click()
      cy.get('#logout_sidebar_link').click()

      cy.visit('/inventory.html')
      cy.url().should('not.include', '/inventory.html')
      cy.get('[data-test="login-button"]').should('be.visible')
    })

  })

})