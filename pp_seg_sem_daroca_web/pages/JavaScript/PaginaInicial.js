
/*
const produtosJSON = JSON.parse( localStorage.getItem("produtosJSON")) || [
    { "id": "1",  "nome": "Banana",          "imagem": "../imagens/produtos/banana.jpg",       "valor": 7,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "2",  "nome": "Maçã Fuji",       "imagem": "../imagens/produtos/maca.jpg",         "valor": 7,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "3",  "nome": "Alface Crespa",   "imagem": "../imagens/produtos/alface.jpg",       "valor": 5,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "4",  "nome": "Agrião",          "imagem": "../imagens/produtos/agriao.jpg",       "valor": 4,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "5",  "nome": "Alface Lisa",     "imagem": "../imagens/produtos/alfacecrespa.jpg", "valor": 5,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "6",  "nome": "Laranja Pera",    "imagem": "../imagens/produtos/laranja.jpg",      "valor": 6,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "7",  "nome": "Morango",         "imagem": "../imagens/produtos/morango.jpg",      "valor": 10, "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "8",  "nome": "Uva Thompson",    "imagem": "../imagens/produtos/uva.jpg",          "valor": 12, "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "9",  "nome": "Pera Williams",   "imagem": "../imagens/produtos/pera.jpg",         "valor": 8,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "10", "nome": "Abacaxi Pérola",  "imagem": "../imagens/produtos/abacaxi.jpg",      "valor": 9,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "11", "nome": "Cenoura",         "imagem": "../imagens/produtos/cenoura.jpg",      "valor": 6,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "12", "nome": "Beterraba",       "imagem": "../imagens/produtos/beterraba.jpg",    "valor": 6,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "13", "nome": "Tomate Italiano", "imagem": "../imagens/produtos/tomate.jpg",       "valor": 7,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "14", "nome": "Cebola Roxa",     "imagem": "../imagens/produtos/cebola.jpg",       "valor": 5,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "15", "nome": "Batata Doce",     "imagem": "../imagens/produtos/batatadoce.jpg",   "valor": 7,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "16", "nome": "Melancia",        "imagem": "../imagens/produtos/melancia.jpg",     "valor": 15, "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "17", "nome": "Mamão Papaya",    "imagem": "../imagens/produtos/mamao.jpg",        "valor": 9,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "18", "nome": "Kiwi",            "imagem": "../imagens/produtos/kiwi.jpg",         "valor": 14, "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 },
    { "id": "19", "nome": "Couve",           "imagem": "../imagens/produtos/couve.jpg",        "valor": 5,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "20", "nome": "Espinafre",       "imagem": "../imagens/produtos/espinafre.jpg",    "valor": 6,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "21", "nome": "Brócolis Ninja",  "imagem": "../imagens/produtos/brocolis.jpg",     "valor": 11, "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "22", "nome": "Repolho Roxo",    "imagem": "../imagens/produtos/repolho.jpg",      "valor": 7,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3 },
    { "id": "23", "nome": "Pepino Japonês",  "imagem": "../imagens/produtos/pepino.jpg",       "valor": 6,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "24", "nome": "Abobrinha",       "imagem": "../imagens/produtos/abobrinha.jpg",    "valor": 6,  "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 2 },
    { "id": "25", "nome": "Abacate",         "imagem": "../imagens/produtos/abacate.jpg",      "valor": 12, "quantidade": 1, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1 }
];
*/
let produtosJSON = [];
let resultado = "";
 let categorias = "";
 let quantidades = 1;
const url = "http://localhost:1211/produtos";
  fetch(url)
  .then(resposta => resposta.json())
  .then(data => {
      console.log("dados recebidos com sucesso", data);

        produtosJSON = data.map(p => ({
    id: parseInt(p.COD_PRODUTO) ,
    nome: p.NOME,
    descricao: p.DESCRICAO,
    imagem: p.IMAGEM_URL,
    valor: parseFloat(p.VALOR),
    categoria: parseInt(p.CATEGORIA)
}));
      renderizaProdutos(produtosJSON); 
       
                    
                    return produtosJSON;
  })


function renderizaProdutos(lista){

    
    let resultado = "";
    for (let i = 0; i < lista.length; i++) {
    const produto = lista[i]; //LEMBRAR --- Usando o  var produto = produtosJSON[i] eu não preciso digitar no for  
    //for (let i = 0; i < produtosJSON.length; i++) {
    // const produto = produtosJSON[i];
    let grow = (i % 3 === 0 && i !== 0) ? 1 : 0;

    resultado += `
        <div onclick='addCarrinho(${produto.id});' class="cardprodutos" id='${produto.id}produtoteste' style='flex-grow: ${grow}'>
            <img src="${produto.imagem}">
            <div class="info-produto">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
            </div>
            <div class="preco-container">
                R$ ${produto.valor}.00
            </div>
        </div>
    `;
       
}
document.getElementById('container-produto').innerHTML = resultado;

}
renderizaProdutos(produtosJSON)
function filtroCategoria(categoriaId){
    const filtrados = produtosJSON.filter(p => p.categoria === categoriaId);
   renderizaProdutos(filtrados);
}


var menuItem = document.querySelectorAll('.opcao')
function selecionar(){
    menuItem.forEach((item)=>
    item.classList.remove('ativo')
    )
    this.classList.add('ativo')
}

menuItem.forEach((item)=>
    item.addEventListener('click', selecionar)
)




let quantidade = 1;
function addCarrinho(produtoId) {
    
    const produtoIndex = produtosJSON.findIndex(p => p.id === produtoId); //pra achar a posicao correta do produto na array origina
    const produto = produtosJSON.find(p => p.id === produtoId);
    quantidade = 1;

    document.getElementById('comprar').innerHTML =
        `<div class='produtoPop' id="produtoPop">
            <img src="${produto.imagem}">
            <h1 id="produtoNome">${produto.nome}</h1>
            <h1 id="produtoValor">R$ ${produto.valor}</h1>
            <div class="qtdProduto">
                <button onclick="substrair(${produtoIndex});"  class='qtdbotao' id='vermelho'>-</button> 
                <h1 id='qtdnum'>${quantidade}</h1>
                <button onclick="adicionar(${produtoIndex});" class='qtdbotao' id='verde'>+</i></button>
            </div>
            <div id="Voltar">

            <button onclick="voltar();" id='btn-voltar'>Voltar</button>
            <button onclick="sandToCarrinho(${produtoIndex}, ${quantidade});" id='addCarrinho'>Adicionar ao Cesto</button>
        </div>
        </div>
        `;
       
}

function adicionar(produtoIndex) {
    if(quantidade < 300){
        quantidade += 1;
    }
    document.getElementById('qtdnum').innerText = quantidade;
    incrementarValor(produtoIndex);
}

function substrair(produtoIndex) {
    if (quantidade > 1) {
        quantidade -= 1;
    }
    document.getElementById('qtdnum').innerText = quantidade;
    incrementarValor(produtoIndex);
}

function voltar() {
    quantidade = 1;
    document.getElementById('produtoPop').remove();
}

function incrementarValor(produtoIndex) {
    const produto = produtosJSON[produtoIndex];
    produto.quantidade = quantidade;
    document.getElementById('produtoValor').innerText = "R$" +produto.valor * quantidade;

}


//document.querySelector('.produtos').innerHTML = resultado;




let produtosCarrinho = JSON.parse(localStorage.getItem("produtosCarrinho")) || [];

function sandToCarrinho(produtoIndex) {
    const produto = produtosJSON[produtoIndex];

    // Verifica se já existe no carrinho
    const existente = produtosCarrinho.find(item => item.id === produto.id);
    if (existente) {
        if(existente.quantidade<1){
            alert("nenhum produto adicionado");
            quantidade = 1;
            voltar();
            return;
        }
    } else {
        const produtoNoCarrinho = {
            ...produto,
            quantidade: quantidade            
        };
        produtosCarrinho.push(produtoNoCarrinho);
    }

    localStorage.setItem("produtosCarrinho", JSON.stringify(produtosCarrinho));
    voltar();
    quantidade = 1;
}


const navBar = document.getElementById("fetchNavBar");

fetch("./components/nav-bar.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        navBar.innerHTML = arq;

    });

navBar.style.position = "sticky";
navBar.style.top = "0";
navBar.style.zIndex = "1000";

const footer = document.getElementById("footer");
fetch('./components/footer.html')
  .then(response => response.text())
  .then(html => {
    document.body.insertAdjacentHTML('beforeend', html);
  });

// const menuCategoria = [
//     {

//         "nome": "Legumes",
//         "imagem2": "batata.png"
//     },

//     {

//         "nome": "Frutas",
//         "imagem2": "abacatee.png"
//     },

//     {

//         "nome": "Ortaliças",
//         "imagem2": "cenoura.png"
//     }

// ];



// for (var i = 0; i < menuCategoria.length; i++) {
//     var produto2 = menuCategoria[i];

//     categorias += `<div class="cardsCategorias">
//         <h1>${produto2.nome}</h1>
//         <p></p>
//         <img src="imagens/${produto2.imagem2}">      
//         </div>`
// }

//BOTA UTILIZAR DPS
// <div id="botao">
//     <button>Comprar</button>
// </div>
// document.querySelector('.menuCategoria').innerHTML = categorias;

