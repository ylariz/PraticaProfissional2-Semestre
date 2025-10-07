const { response } = require("express");

const backbtn = document.getElementById('backbtn');

fetch ('./components/backbtn.html')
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



 async function getUser(){
  const email = document.getElementById("emailInput").value.trim();
  const senha = document.getElementById("passwordInput").value;

  // se a senha e o email coincidirem com os dados do usuário com o mesmo email
  // logar
  //se não
  // mensagem de erro
  
  
    try {
      const response = await fetch(`http://localhost:1211/usuarios/${email}`)
      .then(resposta => resposta.json())
      .then(data =>{
        // if(response.senha)
        console.log("Entrou")
        window.location.href = "http://localhost:5502/pp_seg_sem_daroca_web/pages/initialPage.html";
      })
    }catch{
      
    }
}
