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
  
  
    // try {
    //   const response = await fetch("http://localhost:1211/usuarios", {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({ cpf, nome, nascimento, celular, email, senha }),
    //   });
    
    //   const result = await response.json();
    //   alert(result.message);
    // } catch (err) {
    //   console.error("Erro na requisição:", err);
    // }
  
}
