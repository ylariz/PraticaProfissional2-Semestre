const backbtn = document.getElementById('backbtn');

fetch('./components/backbtn.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });

const footer = document.getElementById('footer');

fetch('./components/footer.html')
  .then(response => response.text())
  .then(html => {
    footer.innerHTML = html;
  });

async function send() {
    const cpf = document.getElementById("cpf").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const nascimento = document.getElementById("dataNascimento").value;
    const celular = document.getElementById("celular").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("ConfirmarSenha").value;

    if (!cpf || !nome || !nascimento || !celular || !email || !senha || !confirmarSenha) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem!");
        document.getElementById('ConfirmarSenha').value = '';
        document.getElementById('ConfirmarSenha').style.border = '2px solid red';
        return;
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

        const result = await response.json().catch(() => ({})); // evita crash se resposta vazia/HTML
        if (!response.ok) {
            console.error('Resposta /usuarios:', response.status, result);
            throw new Error(result.message || 'Erro ao cadastrar usuário');
        }

        // extrai id do usuário retornado pelo servidor (ajuste o campo conforme seu backend)
        const userId = result.codUsuario || result.id || result.cod_usuario;
        if (!userId) {
            console.warn('ID do usuário não retornado. Resultado:', result);
            // opcional: abortar ou usar cpf como fallback
            // throw new Error('ID do usuário não recebido do servidor');
        }

        const codUsuario = userId || await fetch(`http://localhost:1211/usuarios/id/${cpf}`)
            .then(res => res.json())
            .then(data => data[0]?.ID_CLIENTE);
        const cestoResponse = await fetch(`http://localhost:1211/cestos/${codUsuario}`, {
            method: "POST",
        });

        const cestoResult = await cestoResponse.json().catch(() => ({}));
        if (!cestoResponse.ok) {
            console.error('Resposta /cestos:', cestoResponse.status, cestoResult);
            throw new Error(cestoResult.message || 'Erro ao criar cesto');
        }

        alert("Cadastro realizado com sucesso!");
        window.location.href = "http://localhost:5502/pp_seg_sem_daroca_web/pages/initialPage.html";

    } catch (err) {
        console.error("Erro na requisição:", err);
        alert("Erro ao registrar: " + (err.message || err));
    }
}