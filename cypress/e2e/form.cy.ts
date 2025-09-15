describe('Fluxo do formulário', () => {
  it('Deve abrir o formulário a partir da home', () => {
    cy.visit('http://localhost:3000')
    cy.contains('Clique aqui para ir para o formulário').click()
    cy.contains('Abrir formulário').click()

    cy.get('#name').type('Mateus Melo')
    cy.get('#email').type('mateus@example.com')
    cy.get('#message').type('Olá, estou testando o formulário!')

    cy.get('button[type="submit"]').click()
  })

  it('Não deve enviar email inválido', () => {
    cy.visit('/')
    cy.contains('Clique aqui para ir para o formulário').click()
    cy.contains('Abrir formulário').click()

    cy.get('#name').type('Mateus Melo')
    cy.get('#email').type('emailinvalido')
    cy.get('#message').type('Mensagem teste')

    cy.get('button[type="submit"]').click()
    cy.get('#email:invalid').should('exist')
  })

  it('Não deve enviar formulário com todos os campos vazios', () => {
    cy.visit('/')
    cy.contains('Clique aqui para ir para o formulário').click()
    cy.contains('Abrir formulário').click()

    // Tenta enviar sem preencher nenhum campo
    cy.get('button[type="submit"]').click()

    // Verifica que os campos ainda existem (form não foi enviado)
    cy.get('#name').should('exist')
    cy.get('#email').should('exist')
    cy.get('#message').should('exist')
  })
})
