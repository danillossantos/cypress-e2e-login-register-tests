/// <reference types="cypress" />

export default {
    clicarCadastrar(){
        cy.get('#btnRegister')
          .click()
    
    },

    validarMensagemErro(mensagem){
        cy.get('#errorMessageFirstName')
          .should('be.visible')
          .should('have.text', mensagem)          

    },

        campoNome(nome){
            cy.get('#user')
              .type(nome)
              .should('be.visible')

        },

        campoEmail(email){
            cy.get('#email')
              .type(email)
              .should('be.visible')

        },

        campoSenha(senha){
            cy.get('#password')
              .type(senha)
              .should('be.visible')

        },

        validacaoCadastro(nome){

            cy.get('#swal2-html-container')
              .should('be.visible')
              .should('have.text', `Bem-vindo ${nome}`)


        }

}