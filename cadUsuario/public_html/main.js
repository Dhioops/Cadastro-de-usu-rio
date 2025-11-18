$(document).ready(function(){
    $("#cep").blur(function(){
        let cep = $(this).val().replace(/\D/g,'');
        if(cep.length === 8){
            $.getJSON(`https://viacep.com.br/ws/${cep}/json/`, function(data){
                if(!("erro" in data)){
                    $("#rua").val(data.logradouro);
                    $("#bairro").val(data.bairro);
                    $("#cidade").val(data.localidade);
                    $("#estado").val(data.uf);
                }
            });
        }
    });
});
