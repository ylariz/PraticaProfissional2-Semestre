// const { response } = require("express");

const backbtn = document.getElementById('backbtn');

fetch('./components/backbtn.html')
  .then(resp => resp.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });


const footer = document.getElementById("footer");
fetch('./components/footer.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });



async function getUser(event) {
  event.preventDefault();
  const email = document.getElementById("emailInput").value.trim();
  const senha = document.getElementById("passwordInput").value.trim();

  // sessão de autenticação




  // se a senha e o email coincidirem com os dados do usuário com o mesmo email
  // logar
  //se não
  // mensagem de erro


  //     try {
  //       const response = await fetch(`http://localhost:1211/usuarios/${email}`)

  //       .then(resposta => resposta.json())
  //       .then(data =>{
  //         // if(response.senha)
  //         console.log("Entrou")
  //         window.location.href = "http://localhost:5502/pp_seg_sem_daroca_web/pages/initialPage.html";
  //       })
  //     }catch{

  //     }
  // }

  try {
    const respostaFetch = await fetch(`http://localhost:1211/usuarios/${email}`);

    if (!respostaFetch.ok) {
      alert('Usuário não encontrado!');
      return;
    }

    const data = await respostaFetch.json();

    if (data.senha === senha) {
      console.log("Entrou");
      window.location.href = "/pp_seg_sem_daroca_web/pages/initialPage.html";
    } else {
      alert('Senha incorreta!');
    }

  } catch (error) {
    console.error("Erro no login:", error);
    alert("Erro ao tentar fazer login.");
  }
}



//com autenticação JWT

async function login(event) {

  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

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

        console.log('Token JWT recebido:', data.token);
        
        // Redireciona
        window.location.href = "/pp_seg_sem_daroca_web/pages/initialPage.html";
    } catch (error) {
        alert('Erro no login: ' + error.message);
    }
}