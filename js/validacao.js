//capturando os elementos HTML

//captura o formulário pelo ID

const formulario = document.getElementById("formCadastro");

//captura os campos
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const empresa = document.getElementById("empresa");
const segmento = document.getElementById("segmento");
const mensagem = document.getElementById("mensagem");
const autorizacao = document.getElementById("autorizacao");

//capturar o elemento que apresenta o resultado
const mensagemResultado = document.getElementById("mensagemResultado");

//funções para mostrar os erros
function mostrarErro(campo, elementoErro, mensagem){
    //adiciona uma classe CSS ao campo
    campo.classList.add("campo-invalido");
    
    //exibir a mensagem de erro
    elementoErro.textContent = mensagem
};
//função para limpar erros
function limparErro(campo, elementoErro){
    //adiciona classe CSS ao campo
    campo.classList.remove("campo-invalido");

    elementoErro.textContent = "";
};

//função principal de validação
function validarFormulario(){
    //indicar inicialmente que o formulario esta valido
    let formularioValido = true


    //limpar mensagens anterior
    mensagemResultado.textContent = "";

    //validar nome
    const valorNome = nome.value.trim()

    if(valorNome.length < 3 || valorNome.split(/\s+/).length < 2){
        mostrarErro(
            nome,
            document.getElementById("erroNome"),
            "Informe seu nome e sobrenome."
        );
        formularioValido = false;
    }else{
        limparErro(
            nome,
            document.getElementById("erroNome")
        );
    }
    //validar email
    const valorEmail = email.value.trim();

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!formatoEmail.test(valorEmail)){
        mostrarErro(
            email,
            document.getElementById("erroEmail"),
            "informe um e-mail valido. "
        );
        formularioValido = false;
    }else{
        limparErro(
            email,
            document.getElementById("erroEmail")
        );
    }
    //validação telefone
    const valorTelefone = telefone.value.replace(/\D/g, "");

    if (valorTelefone.length !== "" && valorTelefone.length !== 10 && valorTelefone.length !== 11){

        mostrarErro(
            telefone,
            document.getElementById("erroTelefone"),
            "informe um telefone com DDD valido."
        );
        formularioValido = false;
        
    }else{
        limparErro(
            telefone,
            document.getElementById("erroTelefone")
        );
    }
    //validar empresa
    if(empresa.value.trim() === ""){
        mostrarErro(
            empresa,
            document.getElementById ("erroEmpresa"),
            "informe o nome da empresa."
        );
        formularioValido = false;
    } else{
        limparErro(
            empresa,
            document.getElementById("erroEmpresa")
        );
    }
    //validar segmento
    if(segmento.value === ""){
        mostrarErro(
            segmento,
            document.getElementById("erroSegmento"),
            "Selecione o segmento da empresa."
        );
        formularioValido = false
    }else{
        limparErro(
            segmento,
            document.getElementById("erroSegmento")
        );
    }
    //validar autorização
    if(!autorizacao.checked){
        mostrarErro(
            autorizacao,
            document.getElementById("erroAutorizacao"),
            "É necessario autorizar o contato."
        );
        formularioValido = false
    }else{
        limparErro(
            autorizacao,
            document.getElementById("erroAutorizacao")
        )
    }
    //resultado da validação
    if(formularioValido){
        mensagemResultado.textContent = "Cadastro validado com sucesso";

        mensagemResultado.className = "mensagem-sucesso";
    }else{
        mensagemResultado.textContent = "Verifique os campos destacados e tente novamente.";

        mensagemResultado.className = "mensagem-falha";
    }
    return formularioValido;

    
}

//evento de envio do formulário

formulario.addEventListener("submit", function(event){
    //impedir o evio automático
    event.preventDefault();

    //executar a validação
    const valido = validarFormulario();

    if(valido){
        //ainda não eviamos os dados
        console.log("dados validados com sucesso!")
    }
});