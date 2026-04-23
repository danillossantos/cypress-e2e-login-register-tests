/// <reference types="cypress" />

    import informacaoUsuario from '../fixtures/informacaoUsuario.json'
    import commum_page from "../support/pages/commum_page"
    import login_pages from "../support/pages/login_pages"

    
describe('Login', () =>{

   
 beforeEach('Acessando Tela de Login', () =>{
        
    commum_page.acessarPaginaLogin()
 })
    
 it('Login com email vazio', ()=>{

    login_pages.clicarLogin()
    login_pages.mensagemErro('E-mail inválido.')
        
 })


    it('Login com senha vazia', ()=>{

    login_pages.campoEmail(informacaoUsuario.valido.email)
    login_pages.clicarLogin()
    login_pages.mensagemErro('Senha inválida.')


    })

    it('Login com senha inválida', ()=>{

    login_pages.campoEmail(informacaoUsuario.valido.email)
    login_pages.campoSenha(informacaoUsuario.invalido.senha)
    login_pages.clicarLogin()
    login_pages.mensagemErro('Senha inválida.')


    })

    it('Login com sucesso', ()=>{

    login_pages.campoEmail(informacaoUsuario.valido.email)
    login_pages.campoSenha(informacaoUsuario.valido.senha)
    login_pages.clicarLogin()
    login_pages.validacaoLogin(informacaoUsuario.valido.email)    


    })

})

