const token = localStorage.getItem('token');

if(!token){
  alert("Por favor, faça login para acessar o cesto de compras.");
  window.location.href = "../Pg_login/login.html";
}else{
  console.log("Token encontrado:", token);
}

const contentPage = document.getElementById('contentPage');

async function carregarUsuario() {
    try {
        const response = await fetch(`http://localhost:1211/usuarios/token/${token}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }

        try{
            const  user = await response.json(); // aqui você transforma a resposta em objeto JS
    
            const nome = user.NOME;
            const id_cesto = user.COD_CESTO;

            console.log(nome, id_cesto);
            return user;

        }catch(error){
          console.error("Erro ao processar dados do usuário:", error);
        }
    } catch (error) {
        console.error("Erro ao carregar usuário:", error);
        contentPage.innerHTML = `<p style="color:black">Erro ao carregar informações do usuário.</p>`;
    }
}

export { carregarUsuario };