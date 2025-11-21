const navBar = document.getElementById("fetchNavBar");

fetch("../components/nav-bar.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        navBar.innerHTML = arq;

    })

navBar.style.position = "sticky";
navBar.style.top = "0";
navBar.style.zIndex = "1000";

const footer = document.getElementById("footer");
fetch("../components/footer.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        footer.innerHTML = arq;
    });



// Função para verificar autenticação

function verificaAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/web/Pg_login/loginPage.html';
    }
}


async function enviarMensagem(event) {
    
    event.preventDefault(); 

   
    const username = document.getElementById('nome').value.trim(); 
    const email = document.getElementById('email').value.trim();         
    const mensagem = document.getElementById('mensagem').value.trim();  
    
   
    const idCliente = localStorage.getItem('id_cliente'); 
    const token = localStorage.getItem('token'); 
    
    
    if (!username || !email || !mensagem) {
        alert("Por favor, preencha todos os campos.");
        return;
    }
    
    
    if (!idCliente || !token || idCliente === "0000") {
        alert("Você precisa estar logado para enviar uma mensagem de contato.");
       return;
    }


    const dadosParaAPI = {
        id: idCliente,      
        username: username,
        email: email,
        MENSAGEM: mensagem,
     
    };

  
    try {
        const response = await fetch('http://localhost:1211/contato/mensagem', { 
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(dadosParaAPI)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Falha ao enviar a mensagem.');
        }

        alert("Mensagem enviada com sucesso! Em breve nossa equipe entrará em contato.");
        
        document.getElementById('nome').value = '';
        document.getElementById('email').value = '';
        document.getElementById('mensagem').value = '';

    } catch (error) {
        console.error("Erro no envio:", error);
        alert("Não foi possível enviar a mensagem. Tente novamente mais tarde.");
    }
}

// verificaAuth();
