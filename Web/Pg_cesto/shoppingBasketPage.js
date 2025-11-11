//------------------------------------------------------
// NAVBAR E FOOTER
//------------------------------------------------------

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




fetch("http://localhost:1211/usuario/")












//------------------------------------------------------
// AUTENTICAÇÃO
//------------------------------------------------------

function verificaAuth() {
  const token = localStorage.getItem('token');
  if (!token) {
    window.location.href = '/web/Pg_login/loginPage.html';
    return false;
  }
  return true;
}

if (verificaAuth()) {
  carregarUsuario();
}


//------------------------------------------------------
// CARREGAR USUÁRIO E CESTO
//------------------------------------------------------

async function carregarUsuario() {
  const token = localStorage.getItem('token');

  try {
    const resposta = await fetch('http://localhost:1211/auth/me', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!resposta.ok) {
      console.log('Falha ao carregar dados do usuário.');
      
      return;
    }

    const data = await resposta.json();
    console.log("Usuário carregado:", data);

    
    
    
    // Ajustar conforme o retorno real da API
    const usuario = data.usuario || data.user || data;
    if (!usuario || !usuario._id) {
      console.error("Formato de usuário inválido:", usuario);
      return;
    }


    // PEGANDO O CESTO DO CLIENTE  
    
    const res = await fetch('http://localhost:1211/usuario/cesto',{
      method: 'GET',
      body: {"codUsuario":usuario._id}
    });

    const idcesto = await res.json();

    if(idcesto==null){
      await fetch(`http://localhost:1211/cestos/vazio/${usuario._id}`, {
        method: 'POST',
      });

      const novoCesto = await fetch(`http://localhost:1211/cestos/usuario/${usuario._id}`,{
        method: 'GET'
      })

      const codCesto = novoCesto[0].COD_CESTO;

      await fetch('http://localhost:1211/usuario/cesto',{
        method: 'PATCH',
        body: {
          "idUsuario":usuario._id,
          "codCesto":codCesto
        }
      });
    }

    // 🟢 Salva nome do usuário no localStorage
    localStorage.setItem("usuarioNome", usuario.nome || "Usuário");
    
    // await getCesto(usuario);

  } catch (erro) {
    console.error('Erro ao carregar dados do usuário:', erro);
  }
}

carregarUsuario();

const title = document.getElementById("bodyContentOfPageTextTitle");

const nome = localStorage.getItem("usuarioNome")

title.innerText = nome+"---"

















async function getCesto(usuario) {
  try {
    const token = localStorage.getItem('token');
    const resposta = await fetch(`http://localhost:1211/cestos/usuario/${usuario._id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!resposta.ok) {
      console.log('Falha ao carregar cesto do usuário.');
      return;
    }

    const cestoData = await resposta.json();
    console.log('Cesto do usuário:', cestoData);

    const produtos = await produtosNoCesto(cestoData.COD_CESTO);

    console.log('Produtos no cesto:', produtos);

    // Salvar no localStorage
    const cesto = {
      codCesto: cestoData.COD_CESTO,
      produtos: produtos
    };
    localStorage.setItem("cesto", JSON.stringify(cesto));

    atualizarTotalCesto(produtos);

    // Se estiver na página do carrinho
    if (document.querySelector('.contentOfPage')) {
      carregarCesto(produtos);
    }

  } catch (erro) {
    console.error('Erro ao carregar cesto do usuário:', erro);
  }
}


//------------------------------------------------------
// PRODUTOS NO CESTO
//------------------------------------------------------

async function produtosNoCesto(codCesto) {
  const token = localStorage.getItem('token');
  try {
    const resposta = await fetch(`http://localhost:1211/cestos/${codCesto}/produtos`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!resposta.ok) {
      console.log('Falha ao carregar produtos do cesto.');
      return [];
    }

    return await resposta.json();

  } catch (erro) {
    console.error('Erro ao carregar produtos do cesto:', erro);
    return [];
  }
}


//------------------------------------------------------
// ATUALIZAR VALOR TOTAL DO CESTO
//------------------------------------------------------

function atualizarTotalCesto(produtos) {
  const total = produtos.reduce((soma, p) => soma + (p.valor * p.quantidade), 0);
  const totalElement = document.getElementById("totalItems");
  if (totalElement) {
    totalElement.innerText = `R$ ${total.toFixed(2)}`;
  }
}


//------------------------------------------------------
// RENDERIZAR CONTEÚDO DO CESTO
//------------------------------------------------------

function carregarCesto(produtos) {
  const content = document.querySelector('.contentOfPage');
  const nomeUsuario = localStorage.getItem("usuarioNome") || "Usuário";

  if (!produtos || produtos.length === 0) {
    content.innerHTML = `
      <h1 class="contentOfPageTitle">Olá, ${nomeUsuario}! 🧺</h1>
      <h2 class="contentOfPageSubtitle">Seu cesto está vazio.</h2>
      <img src="./imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
    `;
    return;
  }

  let html = produtos.map((produto, i) => `
    <div class="productline">
      <img src="${produto.imagem}" alt="Imagem do Produto" class="productImage">
      <div class="productDetails">
        <div class="productDescription">
          <h2 class="productName">${produto.nome}</h2>
          <p class="productDescription">${produto.descricao}</p>
        </div>
        <p class="productDescription">Qtd: ${produto.quantidade}</p>
        <p class="productPrice">R$ ${(produto.valor * produto.quantidade).toFixed(2)}</p>
      </div>
      <div class="productActions">
        <button class="removeButton" onclick="removeFromCart(${i})">
          <i class="fa-solid fa-trash" style="color: #dc2345;"></i>
        </button>
      </div>
    </div>
  `).join('');

  content.innerHTML = html;
}


//------------------------------------------------------
// REMOVER PRODUTO DO CARRINHO
//------------------------------------------------------

function removeFromCart(index) {
  const cesto = JSON.parse(localStorage.getItem("cesto")) || { produtos: [] };
  cesto.produtos.splice(index, 1);
  localStorage.setItem("cesto", JSON.stringify(cesto));
  carregarCesto(cesto.produtos);
  atualizarTotalCesto(cesto.produtos);
}


