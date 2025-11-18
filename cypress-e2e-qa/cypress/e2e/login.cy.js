describe('Login flow', () => {
  beforeEach(() => {
    cy.fixture('user').as('userData')
    cy.visit('/')
  })

  it('logs in with valid credentials and visits dashboard', function () {
    cy.intercept('POST', '/users/login', {
      statusCode: 200,
      body: { token: 'fake-jwt-token' }
    }).as('loginCall')

    cy.get('input[name="email"]').type(this.userData.email)
    cy.get('input[name="password"]').type(this.userData.password)
    cy.get('button[type="submit"]').click()

    cy.wait('@loginCall').its('response.statusCode').should('eq', 200)
    cy.url().should('include', '/commands')
    cy.contains('Welcome').should('exist')
  })

  it('shows error on invalid credentials', () => {
    cy.get('input[name="email"]').type('bad@example.com')
    cy.get('input[name="password"]').type('wrongpass')
    cy.get('button[type="submit"]').click()
    cy.get('.error').should('be.visible')
  })
})
