const { cesto } = require("../../Controllers/usuarioController");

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
    }else{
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
            credentials: 'include',
            body: JSON.stringify({ cpf, nome, nascimento, celular, email, senha }),
        });

        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.message || 'Erro ao cadastrar usuário');
        }else{
            localStorage.setItem('id_cliente', result.id_cliente);
        }
        
        alert("Cadastro realizado com sucesso!");
        window.location.href = "../Pg_Inicial/initialPage.html";

    } catch (err) {
        console.error("ERRO:", err);
        alert("Erro ao registrar: " + (err.message || err));
    }
}


async function linkarCesto(){
    try{

    // Criar cesto usando o ID do usuário como parâmetro na URL
        const cestoResponse = await fetch(`http://localhost:1211/cestos/${localStorage.getItem('id_cliente')}`, {
            method: "POST",
            headers: {
                "Accept": "application/json"
            }
        });


        if (!cestoResponse.ok) {
            const cestoError = await cestoResponse.json();
            throw new Error(cestoError.message || 'Erro ao criar cesto');
        }

        alert("Cadastro realizado com sucesso!");
    }catch(err){
        console.error("ERRO:", err);
        alert("Erro ao criar cesto: " + (err.message || err));
    }
}