/// <reference types="cypress" />

export default {

    clicarLogin(){

        cy.get('#btnLogin')
          .click()

    }, 
    
    mensagemErro(mensagem){

        cy.get('.invalid_input')
          .should('be.visible')
          .should('have.text', mensagem) 
    },

    campoEmail(email){

        cy.get('#user')
          .type(email)
          .should('be.visible')      
    },

    campoSenha(senha){

        cy.get('#password')
          .type(senha)
          .should('be.visible')
    },

    validacaoLogin(nome){
        cy.get('#swal2-html-container')
          .should('be.visible')
          .should('have.text', `Olá, ${nome}`)

    }

}