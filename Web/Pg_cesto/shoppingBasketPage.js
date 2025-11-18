//------------------------------------------------------
// NAVBAR E FOOTER
//------------------------------------------------------



// import {carregarUsuario} from '../components/carregarUser.js';


// carregarUsuario();

const navBar = document.getElementById("nav-bar");
const footer = document.getElementById("footer");

// Carrega o HTML da navbar
fetch("../components/nav-bar.html")
  .then(resp => resp.text())
  .then(arq => {
    navBar.innerHTML = arq;

    // Remove o campo de busca, se existir
    const searchInput = navBar.querySelector('.searchInputContainer');
    if (searchInput) searchInput.remove();

    // Remove o ícone de cesta existente, se houver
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

// Navbar fixa
navBar.style.position = "sticky";
navBar.style.top = "0";
navBar.style.zIndex = "1000";

// Carrega o footer
fetch("../components/footer.html")
  .then(resp => resp.text())
  .then(arq => {
    footer.innerHTML = arq;
  });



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
            const id_usuario = user.ID_CLIENTE;

            localStorage.setItem('id_cesto', id_cesto);
            localStorage.setItem('id_cliente', id_usuario);
            localStorage.setItem('nome_usuario', nome);

            console.log(nome, id_cesto);
            return user;

        }catch(error){
          console.error("Erro ao processar dados do usuário:", error);
        }
    } catch (error) {
        console.error("Erro ao carregar usuário:", error);
        contentPage.innerHTML = `<p style="color:black">Erro ao carregar informações do usuário.</p>`;
        contentPage.innerHTML +=`
          <button class="logBtn" onclick="window.location.href='../Pg_login/loginPage.html'">Ir para a página de login</button>
        `
    }
}


async function loadPage(){
  const user = await carregarUsuario();
  const nome = user.NOME;
  const id_cesto = user.COD_CESTO;
  const id_usuario = user.ID_CLIENTE;
  
  if(id_cesto === null || id_cesto === undefined){
    contentPage.innerHTML = `
      <div id="formulario" class="formulario">
          <h2>Criação de Cesto de Compras</h2>
          <form id="createCestoForm" >
              <label for="frequencia">Frequência de entrega:</label><br>
              <input type="radio" id="semanal" name="frequencia" value="semanal" required>
              <label for="semanal">Semanal</label><br>
              <input type="radio" id="quinzenal" name="frequencia" value="quinzenal">
              <label for="quinzenal">Quinzenal</label><br>
              <input type="radio" id="mensal" name="frequencia" value="mensal">
              <label for="mensal">Mensal</label><br><br>

              <label for="endereco">Endereço de entrega:</label><br>
              <input type="text" id="endereco" name="endereco" placeholder="Digite o endereço completo" required><br><br>

              <button onclick="criaCesto(event)" >Criar Cesto</button>
          </form>

          <div id="message"></div>
      </div>
    `;
    
  }else{
    contentPage.innerHTML = `
        <h1 class="contentOfPageTitle" id="bodyTitle">${nome}</h1>
        <h1 class="contentOfPageTitle" id="bodyTitle">Cesto de Compras #${id_cesto}</h1>
        <img src="../imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
    `;
  }

  // if(id_cesto === null || id_cesto === undefined){
  //   if(id_usuario !== null && id_usuario !== undefined){
  //     console.log("Usuario não reconhecido!");
  //   }else{
  //       fetch('../components/createCesto.html')
  //       .then(resp => resp.text()).then(arq => {
  //           contentPage.innerHTML = arq;
  //       })
  //   }
  //   console.log("Cesto de compras não encontrado para este usuário.");

  // }else{
  //   console.log(nome, id_cesto);
  //   contentPage.innerHTML = `
  //       <h1 class="contentOfPageTitle" id="bodyTitle">${nome}</h1>
  //       <h1 class="contentOfPageTitle" id="bodyTitle">${id_cesto}</h1>
  //       <img src="../imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
  //   `;

  // }

}
loadPage();


async function criaCesto(event) {
    event.preventDefault
    alert("criando cesto")

    // const formDiv = document.getElementById('formulario');
    // const userId = localStorage.getItem('id_cliente');

    // if(!userId) {
    //     if(!localStorage.getItem('token')){
    //         console.log('Por favor, faça login para criar um cesto.');
    //     }else{
    //         console.log('ID do usuário não encontrado. Por favor, faça login novamente.');
    //     }
        
    //     formDiv.innerHTML =`
    //         <button class="logBtn" onclick="window.location.href='../Pg_login/loginPage.html'">Ir para a página de login</button>
    //         `
    //     return;
    // }

    // const frequencia = document.querySelector('input[name="frequencia"]:checked').value;
    // const endereco = document.getElementById('endereco').value;

    // // Exemplo de requisição à API
    // const response = await fetch('http://localhost:1211/cestos/vazio', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ userId, frequencia })
    // });

    // const data = await response.json();
    // const messageDiv = document.getElementById('message');

    // if (response.ok) {
    //     document.getElementById('')
    // } else {

    //     messageDiv.textContent = 'Erro ao criar cesto: ' + (data.message || 'Tente novamente.');
    //     messageDiv.style.color = 'red';
    // }
}