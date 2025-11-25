
document.addEventListener('DOMContentLoaded', function () { //domcontentloader serve para executar o codigo sem precisar esperar elementos carregarem, e pra evitar erro no codigo

    const formAtualizar = document.querySelector('#formAtualizar');
    formAtualizar.addEventListener("submit", function (event) {  //ouvinte de elemento que procura por um clique no elemento 
        event.preventDefault() //impedir o envio de formulario (atualizar a pagina automaticamente)

        //gravar dados
        const nome = document.querySelector('#nome').value.trim();
        const data = document.querySelector('#dataNas').value.trim();
        const endereco = document.querySelector('#endereco').value.trim();
        const telefone = document.querySelector('#telefone').value.trim();
        const frequencia = document.querySelector('#frequencia').value

        const dados = {
            nome: nome,
            dataNasc: data,
            endereco: endereco,
            telefone: telefone,
            frequencia: frequencia
        };
        console.table(dados);

        // AQUI FICARIA AS VALIDACOES MAS NNN SEI SE SERIA NECESARIO, TIPO "IF(NAME=="" ) {} " PARA VERIFICAR SE TODOS OS CAMPOS ESTAO PREENCHIDOS, ACREDITO QUE NAO SEJA NECESSARIO, E SE A PESSOA QUISER ALTERAR SO UM CAMPO? AI TERIA QUE DIGITAR TODOS OS OUTROS CAMPOS? mas se quiser deixar todos os campos obrigatorios pra ser mais simples o codigo tudo bem

        //fetch

        function pegarUsuario() {
            fetch(`http://localhost:1211/usuarios`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nome, data, endereco, telefone, frequencia }),
            })

        };

    })

})
