//------------------------------------------------------
// NAVBAR E FOOTER
//------------------------------------------------------



// import {carregarUsuario} from '../components/carregarUser.js';


const token = localStorage.getItem('token');
const contentPage = document.getElementById('contentPage');

if (!token) {
  alert("Por favor, faça login para acessar o cesto de compras.");
  window.location.href = "../Pg_login/login.html";
}

async function carregarUsuario() {
  try {
    const response = await fetch(`http://localhost:1211/usuarios/token/${token}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error();

    const user = await response.json();

    localStorage.setItem('nome_usuario', user.NOME);
    localStorage.setItem('id_cesto', user.COD_CESTO);
    localStorage.setItem('id_cliente', user.ID_CLIENTE);

    return user;

  } catch (error) {
    contentPage.innerHTML = `
      <p style="color:black">Erro ao carregar informações do usuário.</p>
      <button class="logBtn" onclick="window.location.href='../Pg_login/loginPage.html'">
        Ir para a página de login
      </button>
    `;
  }
}

async function initPage() {
  const user = await carregarUsuario();

  const navBar = document.getElementById("nav-bar");
  const footer = document.getElementById("footer");

  // NAVBAR
  fetch("../components/nav-bar.html")
    .then(resp => resp.text())
    .then(html => {
      navBar.innerHTML = html;

      const nome = user.NOME;
      const userName = document.getElementById("username");

      userName.innerText = nome || "Convidado";

      const searchInput = navBar.querySelector('.searchInputContainer');
      if (searchInput) searchInput.remove();

      const basketIcon = navBar.querySelector('#basketIcon');
      if (basketIcon) basketIcon.remove();

      // Adiciona o total de itens da cesta no topo
      navBar.innerHTML += `
        <div class="totalBasketContainer" style="
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          cursor: pointer;
          position: relative;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
          background-color: #013C31;
          z-index: 1000;
          width: 300px;
          padding: 10px 20px;
          border-radius: 2px;
          box-shadow: rgba(0, 0, 0, 0.25) 0px 14px 28px,
                      rgba(0, 0, 0, 0.22) 0px 10px 10px;
        ">
          <i class="fa-solid fa-basket-shopping headIcons" id="basketIcon" onclick="window.location.href='./shoppingBasketPage.html'"></i>
          <span class="totalItems" id="totalItems">R$ 0.00</span>
        </div>
      `;
    });

  navBar.style.position = "sticky";
  navBar.style.top = "0";
  navBar.style.zIndex = "1000";

  // FOOTER
  fetch("../components/footer.html")
    .then(resp => resp.text())
    .then(html => {
      footer.innerHTML = html;
    });
}

initPage();




async function loadPage(){
  const user = await carregarUsuario();
  const nome = user.NOME;
  const id_cesto = user.COD_CESTO;
  const id_usuario = user.ID_CLIENTE;
  
  if(id_cesto === null || id_cesto === undefined){
    contentPage.innerHTML = `
      <div id="formulario" class="formulario">
          <h2>Criação de Cesto de Compras</h2>
          <form id="createCestoForm"">
              <label for="frequencia">Frequência de entrega:</label><br>
              <input type="radio" id="semanal" name="frequencia" value="semanal" required>
              <label for="semanal">Semanal</label><br>
              <input type="radio" id="quinzenal" name="frequencia" value="quinzenal">
              <label for="quinzenal">Quinzenal</label><br>
              <input type="radio" id="mensal" name="frequencia" value="mensal">
              <label for="mensal">Mensal</label><br><br>

              <label for="endereco">Endereço de entrega:</label><br>
              <input type="text" id="endereco" name="endereco" placeholder="Digite o endereço completo" required><br><br>

              <button type="submit">Criar Cesto</button>
          </form>

          <div id="message"></div>
      </div>
    `;

    const form = document.getElementById("createCestoForm");
    form.addEventListener("submit", criaCesto);
    
  }else{
    contentPage.innerHTML = `
        <h1 class="contentOfPageTitle" id="bodyTitle">${nome}</h1>
        <h1 class="contentOfPageTitle" id="bodyTitle">Cesto de Compras #${id_cesto}</h1>
        <img src="../imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
    `;
  }

}
loadPage();




async function criaCesto(event) {
  event.preventDefault();

  const userId = localStorage.getItem("id_cliente");
  const nome = localStorage.getItem("nome_usuario");

  if (!userId) {
    alert("Erro: usuário não identificado. Faça login novamente.");
    window.location.href = "../Pg_login/loginPage.html";
    return;
  }

  // PEGAR VALORES DO FORM
  const frequenciaInput = document.querySelector('input[name="frequencia"]:checked');
  const enderecoInput = document.getElementById("endereco");

  if (!frequenciaInput) {
    alert("Selecione uma frequência.");
    return;
  }

  const frequencia = frequenciaInput.value.toUpperCase();
  const endereco = enderecoInput.value.trim();

  if (!endereco) {
    alert("Digite o endereço completo.");
    return;
  }

  // GUARDAR NO LOCALSTORAGE
  localStorage.setItem("frequencia_cesto", frequencia);
  localStorage.setItem("endereco_cesto", endereco);

  // ENVIAR PARA A API
  try {
    const response = await fetch("http://localhost:1211/cestos/vazio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        codUsuario: parseInt(userId, 10),
        frequencia: frequencia
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Erro desconhecido.");
    }

    // API retorna COD_CESTO
    const codCesto = data.COD_CESTO;

    // ATUALIZAR LOCALSTORAGE
    localStorage.setItem("id_cesto", codCesto);

    // ATUALIZAR A TELA
    contentPage.innerHTML = `
      <h1 class="contentOfPageTitle" id="bodyTitle">${nome}</h1>
      <h1 class="contentOfPageTitle" id="bodyTitle">Cesto de Compras #${codCesto}</h1>
      <img src="../imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
    `;

  } catch (error) {
    const messageDiv = document.getElementById("message");
    messageDiv.textContent = "Erro ao criar o cesto: " + error.message;
    messageDiv.style.color = "red";
  }
}
  
//   const formDiv = document.getElementById('formulario');
//   const userId = localStorage.getItem('id_cliente');

//   if(!userId) {
//       if(!localStorage.getItem('token')){
//           console.log('Por favor, faça login para criar um cesto.');
//           alert('Por favor, faça login para criar um cesto.');
//       }else{
//           console.log('ID do usuário não encontrado. Por favor, faça login novamente.');
//           alert('ID do usuário não encontrado. Por favor, faça login novamente.');
//       }
      
//       formDiv.innerHTML =`
//           <button class="logBtn" id="logBtn">Ir para a página de login</button>
//           `;
//       const logBtn = document.getElementById('logBtn');
//       logBtn.addEventListener('click', () => {
//           window.location.href = '../Pg_login/login.html';
//       });
//       return;
//   }

//   const frequencia = document.querySelector('input[name="frequencia"]:checked').value;
//   // checar se no primeiro registro do usuario ja existe um endereço
//   const endereco = document.getElementById('endereco').value;


//   localStorage.setItem ('frequencia_cesto', frequencia);
//   localStorage.setItem ('endereco_cesto', endereco);

  
//   const response = await fetch('http://localhost:1211/cestos/vazio', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ userId, frequencia })
//   });

//   const data = await response.json();
//   const messageDiv = document.getElementById('message');

//   if (response.ok) {
//       contentPage.innerHTML = `
//         <h1 class="contentOfPageTitle" id="bodyTitle">${nome}</h1>
//         <h1 class="contentOfPageTitle" id="bodyTitle">Cesto de Compras #${data.COD_CESTO}</h1>
//         <img src="../imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
//       `;
//   } else {
//     if(data.error === 'Usuário já possui um cesto') {
//       messageDiv.textContent = 'Você já possui um cesto de compras.';
//     }else{
//       messageDiv.textContent = 'Erro ao criar cesto: ' + (data.message || 'Tente novamente.');
//       messageDiv.style.color = 'red';

//     }
//   }    
// }