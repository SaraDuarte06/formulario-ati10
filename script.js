document.addEventListener("DOMContentLoaded", function () {

    const CHAVE_STORAGE = "Flor de liz";
    const CAMPOS = ["nome", "email"];

    const obterPessoas = () => JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];
    const salvarPessoas = (dados) => localStorage.setItem(CHAVE_STORAGE, JSON.stringify(dados));
    const mostrarMensagem(texto, tipo){
        mensagem.textContent =texto;
    }
    formulario.addEventListener("submit", function (e) {
        e.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    const nome = document.getElementById("email").value.trim();
    const nome = document.getElementById("senha").value();
    const nome = document.getElementById("confirmar-senha").value();
    
        formulario.reset();
    if(nome ===""||email ===""||senha""||confirmar ===""){
        mostrarMensagem("Prencha todos os campos")
        return;
    }
    if (senha.length <8){
        mostrarMensagem("sua senha tem que ter pelo menos 8 (oito) digitos")
        return;
    }
    if(senha !==confitmar){
        mostrarMensagem("as senhas não são iguais");
        return
    }
    const pessoas = obterPessoas();
        pessoas.push({nome, email, senha});
        salvarPessoas(pessoas);
        mostrarMensagem("cadastro realizado com sucesso")

    });

});