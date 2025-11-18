$(document).ready(function(){
    $("#formCadastro").submit(function(e){
        e.preventDefault();

        let nome = $("#nome").val().trim();
        let sobrenome = $("#sobrenome").val().trim();
        let email = $("#email").val().trim();
        let senha = $("#senha").val().trim();
        let cep = $("#cep").val().trim();
        let rua = $("#rua").val().trim();
        let bairro = $("#bairro").val().trim();
        let cidade = $("#cidade").val().trim();
        let estado = $("#estado").val().trim();
        let numero = $("#numero").val().trim();
        let complemento = $("#complemento").val().trim();

        // Validação básica
        if(!nome || !sobrenome || !email || !senha || !cep || !rua || !bairro || !cidade || !estado || !numero){
            alert("Preencha todos os campos obrigatórios!");
            return false;
        }

        // Validação do email
        let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!regexEmail.test(email)){
            alert("Email inválido!");
            return false;
        }

        alert("Cadastro realizado com sucesso!");
        this.reset();
    });
});
