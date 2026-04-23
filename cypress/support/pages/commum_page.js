/// <reference types="cypress" />




export default {

  elements: {
    header: '#top_header',
    botaoLogin: '.fa-user',
    botaoCadastro: '.fa-lock'
  },

  acessarCadastroUsuario() {
    cy.visit('/')
    cy.get(this.elements.header)

    cy.get(this.elements.botaoCadastro)
      .click()
  },

  acessarPaginaLogin() {
    cy.visit('/')
    cy.get(this.elements.header)

    cy.get(this.elements.botaoLogin)
      .click()
  }

}

