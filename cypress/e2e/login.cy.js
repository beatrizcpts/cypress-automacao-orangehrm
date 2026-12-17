// Cenário: Login
describe('Login', () => {
  beforeEach(() => {

    cy.visit('auth/login')
  })

  // Caso de teste: Acessar a página de login com sucesso
  it('Acessar a página de login com sucesso', () => {
    cy.get('input[name="username"]').should('be.visible').type('Admin')
    cy.get('input[name="password"]').should('be.visible').type('admin123{enter}')

    // Assertions
    cy.url().should('contain', 'dashboard')
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('be.visible')
  })

  // Caso de teste: Acessar a página de login com password inválido
  it('Acessar a página de login com password inválido', () => {
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('senhaerrada{enter}')

    // Assertions
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('contain', 'Invalid credentials')
  })

  // Caso de teste: Acessar a página de login com username inválido
  it('Acessar a página de login com username inválido', () => {
    cy.get('input[name="username"]').type('blabla123')
    cy.get('input[name="password"]').type('admin123{enter}')

    // Assertions
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('contain', 'Invalid credentials')
  })

  // Caso de teste: Acessar a página de login com utilizador inexistente
  it('Acessar a página de login com utilizador inexistente', () => {
    cy.get('input[name="username"]').type('rhuaia')
    cy.get('input[name="password"]').type('senhaerrada{enter}')

    // Assertions
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('contain', 'Invalid credentials')
  })

  // Caso de teste: Acessar a página de login com campos vazios
  it('Acessar a página de login com campos vazios', () => {
    cy.get('.oxd-button').click()

    // Assertions
   cy.get('.oxd-input-field-error-message').first()
  .should('be.visible')
  .and('contain', 'Required')

  cy.get('.oxd-input-field-error-message').last()
  .should('be.visible')
  .and('contain', 'Required')
  })

  //Caso de teste: Logout com sucesso
  it('Logout com sucesso', () => {
    cy.login('Admin', 'admin123')
    cy.get('.oxd-userdropdown-name').click()
    cy.contains('.oxd-userdropdown-link', 'Logout').click()

    // Assertions
    cy.url().should('contain', 'auth/login')
    cy.get('.orangehrm-login-title').first()
    .should('be.visible')
    .and('contain', 'Login')
  })    

})