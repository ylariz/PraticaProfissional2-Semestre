//removi a funcao require pois ela nao estava sendo utilizada e estava bugando o código
const backbtn = document.getElementById('backbtn');

fetch('../components/backbtn.html')
    .then(response => response.text())
    .then(html => {
        document.body.insertAdjacentHTML('beforeend', html);
    });

const footer = document.getElementById('footer');

fetch('../components/footer.html')
    .then(response => response.text())
    .then(html => {
        footer.innerHTML = html;
    });

async function send() {
    const cpf = document.getElementById("cpf").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const nascimento = document.getElementById("dataNascimento").value.trim();
    const celular = document.getElementById("celular").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const confirmarSenha = document.getElementById("ConfirmarSenha").value.trim();

    if (!cpf || !nome || !nascimento || !celular || !email || !senha || !confirmarSenha) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem!");
        document.getElementById('ConfirmarSenha').value = '';
        document.getElementById('ConfirmarSenha').style.border = '2px solid red';
        return;
    } else {
        document.getElementById('ConfirmarSenha').style.border = '';
    }

    try {
        // Cadastro do usuário
        const response = await fetch("http://localhost:1211/usuarios", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            //credentials include tava dando erro no cors entao teve que tirar
            body: JSON.stringify({ cpf, nome, nascimento, celular, email, senha }),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || 'Erro ao cadastrar usuário');
        }
        localStorage.setItem('id_cliente', result.id_cliente);
        //Murilo voce tinha feito tudo certo porem tinha esuqecido de chamar a funcao linkarCesto() 
        console.log("Usuário criado. Criando cesto...");
        await linkarCesto();

        alert("Cadastro e Cesto criados com sucesso!");
        window.location.href = "../Pg_Inicial/initialPage.html";
    } catch (err) {
        console.error("ERRO:", err);
        alert("Erro ao registrar: " + (err.message || err));
    }
}

async function linkarCesto() {
    try {
        const idCliente = localStorage.getItem('id_cliente');

        // Criar cesto usando o ID do usuário
        const cestoResponse = await fetch(`http://localhost:1211/cestos/${idCliente}`, {
            method: "POST",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!cestoResponse.ok) {
            const cestoError = await cestoResponse.json();
            console.error('Erro ao criar cesto:', cestoError.message);
        } else {
            console.log("Cesto criado com sucesso!");
        }

    } catch (err) {
        console.error("ERRO CESTO:", err);
    }
}