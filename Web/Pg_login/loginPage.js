// const { response } = require("express");

const backbtn = document.getElementById('backbtn');

fetch('../components/backbtn.html')
  .then(resp => resp.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });


const footer = document.getElementById("footer");
fetch('../components/footer.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });

//com autenticação JWT

async function login() {
  event.preventDefault();

  const email = document.getElementById("emailInput").value.trim();
  const senha = document.getElementById("passwordInput").value.trim();

    try {
        const response = await fetch('http://localhost:1211/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, senha })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message);
        }

        // Guarda o token
        localStorage.setItem('token', data.token);

        try{
          clienteID = getCliente(data.token);
          localStorage.setItem('id_cliente', data.id_cliente);

        }catch(error){
          console.error("Erro ao obter ID do cliente:", error);
          localStorage.setItem('id_cliente', "0000");
        }

        window.location.href = "../Pg_Inicial/initialPage.html";


    } catch (error) {
        alert('Erro no login: ' + error.message);
    }
}



async function getCliente(token) {

    const result = await fetch(`http://localhost:1211/usuarios/${token}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    user = result.json();
    return user.id_cliente;
}
