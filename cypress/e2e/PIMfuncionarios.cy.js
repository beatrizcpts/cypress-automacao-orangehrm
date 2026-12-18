// Cenário: PIM Funcionarios
describe('PIM Funcionarios', () => {

  // Pré-requisito: Acessar a página de login com sucesso
  beforeEach(() => {
    cy.visit('auth/login')
    cy.login('Admin', 'admin123')
  }) 

  // Caso de teste: Registrar um novo funcionário
   it('Registrar um novo funcionário', () => {

  // Comando para criar dados únicos antes de preencher o ID do funcionário
   const idAleatorio = Math.floor(1000 + Math.random() * 9000)
   const sufixoUnico = Date.now().toString().slice(-4)
   const nomeUnico = `Carlas_${sufixoUnico}`

  // Preencher os campos do formulário de registro de funcionário
    cy.get(':nth-child(2) > .oxd-main-menu-item').click()
    cy.get('.bi-plus.oxd-button-icon').click()
    cy.get('[name="firstName"]').type(nomeUnico)
    cy.get('[name="lastName"]').type('Silva')

  // Comando para limpar o ID automático e coloca um ID aleatório
    cy.contains('.oxd-input-group', 'Employee Id')
    .find('input')
    .clear()
    .type(idAleatorio)

    cy.get('[type="submit"]').click()

   // Assertions:
    cy.contains('Successfully Saved').should('be.visible')
    cy.url().should('contain', 'pim/viewPersonalDetails/')
    
 })

  // Caso de teste: Registo de funcionário com credenciais de acesso:
   it('Registo de funcionário com credenciais de acesso',() => {

  // Comando para criar dados únicos antes de preencher o ID do funcionário
    const idAleatorio = Math.floor(1000 + Math.random() * 9000)
    const sufixoUnico = Date.now().toString().slice(-4)
    const nomeUnico = `Omar_${sufixoUnico}`

  // Preencher os campos do formulário de registro de funcionário
    cy.get(':nth-child(2) > .oxd-main-menu-item').click()
    cy.get('.bi-plus.oxd-button-icon').click()
    cy.get('[name="firstName"]').type(nomeUnico)
    cy.get('[name="lastName"]').type('Reis')

  // Comando para limpar o ID automático e coloca um ID aleatório
    cy.contains('.oxd-input-group', 'Employee Id')
    .find('input')
    .clear()
    .type(idAleatorio)

  // Ativar a opção Create Login Details
    cy.get('.oxd-switch-input--active.--label-right').click()
    cy.contains('.oxd-input-group', 'Username').find('input').type(`Omar${sufixoUnico}`   )
    cy.contains('.oxd-input-group', 'Password').find('input').type('OmarReis123')
    cy.contains('.oxd-input-group', 'Confirm Password').find('input').type('OmarReis123')
    cy.contains('.oxd-input-field-bottom-space', 'Enabled').click()

  // Clicar em Save e fazer logout 
    cy.get('[type="submit"]').click()
    cy.contains('Successfully Saved').should('exist')
    cy.get('.oxd-userdropdown-name').click()
    cy.get(':nth-child(4) > .oxd-userdropdown-link').click()

  // Tentar iniciar sessão com a nova conta criada
    cy.get('[name="username"]').type(`Omar${sufixoUnico}`)
    cy.get('[name="password"]').type('OmarReis123{enter}')

   //Assertions finais:
    cy.url().should('contain', 'dashboard')
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('be.visible')

   })

  // Caso de teste: Pesquisa de funcionário na lista
    it('Pesquisa de funcionário na lista', () => {
        
     cy.get(':nth-child(2) > .oxd-main-menu-item').click()
     cy.get(':nth-child(2) > .oxd-input').click()
     cy.get(':nth-child(2) > .oxd-input').type('5000')
     cy.contains('.oxd-button--secondary', 'Search').click()

    // Assertions:
      cy.contains('.oxd-text.oxd-text--span', 'Record Found').should('be.visible')
      cy.url().should('contain', 'pim/viewEmployeeList')

    })

  // Caso de teste: Exclusão de funcionário da lista
    it('Exclusão de funcionário da lista', () => {
      it('Exclusão de funcionário da lista', () => {
  const nomeUnico = `User${Date.now()}`;

  // 1. Criar o funcionário primeiro para garantir que ele exista na lista
  cy.contains('Add Employee').click()
  cy.get('input[name="firstName"]').type(nomeUnico)
  cy.get('input[name="lastName"]').type('Teste')
  cy.get('button[type="submit"]').click()
  
  // Aguardar salvar antes de voltar para a lista
  cy.contains('Personal Details', { timeout: 10000 }).should('be.visible')

  // 2. Ir para a lista, pesquisar pelo nome criado e excluir
  cy.contains('Employee List').click()
  cy.get('input[placeholder="Type for hints..."]').first().type(nomeUnico)
  cy.get('button[type="submit"]').click()

  // Assertions:
  cy.contains('(1) Record Found', { timeout: 10000 }).should('be.visible')
  cy.get('.oxd-icon.bi-trash').first().click()
  cy.contains('Yes, Delete').click()
})


})
