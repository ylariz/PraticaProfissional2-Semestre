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



 async function send(){
  const cpf = document.getElementById("cpf").value.trim();
  const nome = document.getElementById("nome").value.trim();
  const nascimento = document.getElementById("dataNascimento").value;
  const celular = document.getElementById("celular").value.trim();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;
  const confirmarSenha = document.getElementById("ConfirmarSenha").value;

  if(senha==confirmarSenha){
    try {
      const response = await fetch("http://localhost:1211/usuarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ cpf, nome, nascimento, celular, email, senha }),
      });
    
      const result = await response.json();
      // alert(result.message);

      const cestoResponse = await fetch("http://localhost:1211/cesto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ codUsuario: cpf, frequencia: "Semanal", total: 0.0 }),
      });

      const cestoResult = await cestoResponse.json();
      

      window.location.href = "http://localhost:5502/pp_seg_sem_daroca_web/pages/initialPage.html";

    } catch (err) {
      console.error("Erro na requisição:", err);
    }
  }else{
    document.getElementById('ConfirmarSenha').innerText = '';
    document.getElementById('ConfirmarSenha').style.border = '1px solid --color-error';

  }
  
}