/// <reference types="cypress" />
    import informacaoUsuario from "../fixtures/informacaoUsuario.json"
    import commum_page from "../support/pages/commum_page"    
    import cadastro_usuario_page from "../support/pages/cadastro_usuario_page"
describe('Cadastro de Usuário', () =>{

    beforeEach('Acessar cadastro de Usuário', ()=>{
        commum_page.acessarCadastroUsuario()

    })
    
    it('Campo Nome Vazio', ()=>{

       cadastro_usuario_page.clicarCadastrar()
       cadastro_usuario_page.validarMensagemErro('O campo nome deve ser prenchido')



    })

    it('Campo E-mail Vazio', ()=>{

        cadastro_usuario_page.campoNome(informacaoUsuario.valido.nome)
        cadastro_usuario_page.clicarCadastrar()
        cadastro_usuario_page.validarMensagemErro('O campo e-mail deve ser prenchido corretamente')

    })

    it('Campo email inválido', ()=>{

        cadastro_usuario_page.campoNome(informacaoUsuario.valido.nome)
        cadastro_usuario_page.campoEmail(informacaoUsuario.invalido.email)
        cadastro_usuario_page.clicarCadastrar()
        cadastro_usuario_page.validarMensagemErro('O campo e-mail deve ser prenchido corretamente')

    })

     it('Campo Senha vazio', ()=>{

        cadastro_usuario_page.campoNome(informacaoUsuario.valido.nome)
        cadastro_usuario_page.campoEmail(informacaoUsuario.valido.email)
        cadastro_usuario_page.clicarCadastrar()
        cadastro_usuario_page.validarMensagemErro('O campo senha deve ter pelo menos 6 dígitos')




    })

     it('Campo Senha inválido', ()=>{

        cadastro_usuario_page.campoNome(informacaoUsuario.valido.nome)
        cadastro_usuario_page.campoEmail(informacaoUsuario.valido.email)
        cadastro_usuario_page.clicarCadastrar()
        cadastro_usuario_page.validarMensagemErro('O campo senha deve ter pelo menos 6 dígitos')
        cadastro_usuario_page.campoSenha(informacaoUsuario.invalido.senha)

    })

    
    it('Cadastro com sucesso', ()=>{
        
        cadastro_usuario_page.campoNome(informacaoUsuario.valido.nome)
        cadastro_usuario_page.campoEmail(informacaoUsuario.valido.email)
        cadastro_usuario_page.campoSenha(informacaoUsuario.valido.senha)
        cadastro_usuario_page.clicarCadastrar()
        cadastro_usuario_page.validacaoCadastro(informacaoUsuario.valido.nome)



    })


    

})