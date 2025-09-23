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
  
  try {
    const response = await fetch("http://localhost:3000/usuarios", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cpf, nome, nascimento, celular, email, senha }),
    });
  
    const result = await response.json();
    alert(result.message);
  } catch (err) {
    console.error("Erro na requisição:", err);
  }
}