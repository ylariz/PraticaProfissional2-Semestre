let navBar = document.getElementById("nav-bar");

fetch("./components/nav-bar.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        navBar.innerHTML = arq;

        // Remove o campo de busca
        const searchInput = document.querySelector('.searchInputContainer');
        if (searchInput) {
            searchInput.remove();
        }
        
        // Remove o ícone de cesta (exemplo: se tiver um id basketIcon)
        const basketIcon = document.getElementById('basketIcon');
        if (basketIcon) {
            basketIcon.remove();
        }
        
        navBar.innerHTML += `
            <div class="totalBasketContaier" style="
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
                cursor: pointer;

                position:relative;
                top:0;
                left: 50%;
                transform: translate(-50%, -50%);
                
                background-color: #013C31;
                z-index: 1000;
                width: 300px;
                padding: 10px 20px;
                border-radius: 2px;

                box-shadow: rgba(0, 0, 0, 0.25) 0px 14px 28px, rgba(0, 0, 0, 0.22) 0px 10px 10px;
            ">
                <i class="fa-solid fa-basket-shopping headIcons" id="basketIcon" onclick="window.location.href='./shoppingBasketPage.html'"></i>
                <span class="totalItems" id="totalItems">R$000.00</span>
            </div>
        `;

        document.getElementById("totalItems").innerText = `R$ ${carrinho.reduce((total, produto) => total + (produto.valor * produto.quantidade), 0).toFixed(2)}`;
    });

navBar.style.position = "sticky";
navBar.style.top = "0";
navBar.style.zIndex = "1000";


const footer = document.getElementById("footer");
fetch("./components/footer.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        footer.innerHTML = arq;
    });


let carrinho = JSON.parse(localStorage.getItem("produtosCarrinho")) || [];

if(carrinho.length === 0){
    document.querySelector('.contentOfPage').innerHTML = `
    <h1 class="contentOfPageTitle" id="bodyContentOfPageTextTitle">Seu Cesto está vazio</h1>
    <img src="./imagens/cestoVazio.png" alt="Cesto Vazio" class="body_contentOfPage_image_emptyBasketImage">
    `;
}else{
    let corpo = "";
    for(let i = 0; i < carrinho.length; i++){
        let produto = carrinho[i];
        corpo += `
            <div class="productline">
                
                <img src="${produto.imagem}" alt="Imagem do Produto" class="productImage">
                
                <div class="productDetails">
                    <div class="productDescription">
                        <h2 class="productName">${produto.nome}</h2>
                        <p class="productDescription">${produto.descricao}</p>
                        
                    </div>
                    <p class="productDescription">${produto.quantidade}</p>
                    <p class="productPrice">R$ ${produto.valor*produto.quantidade}</p>
                </div>
                <div class="productActions">
                    <button class="removeButton" onclick="removeFromCart(${i})">
                        <i class="fa-solid fa-trash" style="color: #dc2345;"></i>
                    </button>
                </div>
            </div>
        `;
    }
    document.querySelector('.contentOfPage').innerHTML = corpo;
}

function removeFromCart(index) {
    carrinho.splice(index, 1);
    localStorage.setItem("produtosCarrinho", JSON.stringify(carrinho));
    location.reload();
}







// Função para verificar autenticação

function verificaAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/pp_seg_sem_daroca_web/pages/loginPage.html';
    }
}

verificaAuth();