// Cenário: ADMIN 
describe('ADMIN', () => {

// Pré-requisito: Acessar a página de login com sucesso
  beforeEach(() => {
    cy.visit('auth/login')
    cy.login('Admin', 'admin123')
  }) 

// Caso de teste: Validação de palavras-passe divergentes na criação de utilizador
  it('Validação de palavras-passe divergentes na criação de utilizador', () => {
    cy.contains('.oxd-main-menu-item', 'Admin').click()
    cy.contains('.oxd-button--secondary', 'Add').click()
    cy.get('input[type="password"]').eq(0).type('senhaforte123')
    cy.get('input[type="password"]').eq(1).type('senhaforte321')

    // Assertions:
    cy.get('.oxd-input-field-error-message').first()
    .should('contain', 'Passwords do not match')
    .and('be.visible')

  })

// Caso de teste: Filtro de utilizadores por perfil 
  it('Filtro de utilizadores por perfil', () => {
    cy.contains('.oxd-main-menu-item', 'Admin').click()
    cy.get('.oxd-table-filter-title').should('contain', 'System Users')
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text').click()
    cy.get('.oxd-select-dropdown').contains('Admin').click()
    cy.get('[type="submit"]').click()

    // Assertions:
    cy.contains('.oxd-text--span', 'Records Found').should('be.visible')
    cy.url().should('contain', 'admin/viewSystemUsers')


    })
    


})
