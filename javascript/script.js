
const btnCadastrar = document.getElementById("btnCadastrar");

btnCadastrar.addEventListener("click", function() {
    const nome =document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const dados = {};

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexSenha = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    if (!regexEmail.test(email) || (!regexSenha.test(senha))) {
        alert("Email ou senha inválidos. A senha deve conter pelo menos 8 caracteres, incluindo letras e números.");
        
    }
    else {
        dados.nome = nome;
        dados.email = email;
        dados.senha = senha;
    }
    localStorage.setItem("dados", JSON.stringify(dados));

});


const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", function() {
    const emailLogin = document.getElementById("email-login").value;
    const senhaLogin = document.getElementById("senha-login").value;
    const dadosArmazenados = JSON.parse(localStorage.getItem("dados"));

    if(emailLogin === dadosArmazenados.email && senhaLogin === dadosArmazenados.senha) {
        alert("Login bem-sucedido!");
    }
    else {
        alert("Email ou senha incorretos. Tente novamente.");
    }
});

/*Funcionalidade do dialog do login*/

const modal = document.getElementById("modalLogin");

const btnLogin = document.getElementById("btnLogin");

const fechar = document.getElementById("fechar");

btnLogin.addEventListener("click", () => {
    modal.showModal();
});

fechar.addEventListener("click", () => {
    modal.close();
});

