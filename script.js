alert("bem-vindo a Flor de Liz!")
function cadastro(){

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmar = document.getElementById("confirmarsenha").value;
    

    if(nome ==""||email ==""||senha == ""||confirmar ===""){
        alert("Prencha todos os campos")
        return;
    }
    if (senha.length <8){
        alert("sua senha tem que ter pelo menos 8 (oito) digitos")
        return;     
    }
    if(senha !== confirmar){
        alert("as senhas não são iguais")
        return;
    }else{
            try{

                const dados = JSON.parse(localStorage.getItem('cadastro_floricultura')) || [];
                dados.push([{'nome':nome, 'email':email, 'senha':senha}])
                localStorage.setItem('cadastro_floricultura', JSON.stringify(dados));
                
                //Limpar campos
                document.getElementById("nome").value = "";
                document.getElementById("email").value = "";
                document.getElementById("senha").value = "";
                document.getElementById("confirmarsenha").value = "";
    
                alert("Cadastro realizado com sucesso!")
            }catch(error){
                alert("nao foi possivelcadastrar");
                console.log(error);
            }

    }

}