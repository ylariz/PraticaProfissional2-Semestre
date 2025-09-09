const menuCategoria = [
    {

        "nome": "Legumes",
        "imagem2": "batata.png"
    },

    {

        "nome": "Frutas",
        "imagem2": "abacatee.png"
    },

    {

        "nome": "Ortaliças",
        "imagem2": "cenoura.png"
    }

];

const produtosJSON = [
    {
        "id": "1",
        "nome": "Banana", "imagem": "banana.jpg", "valor": 7, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1
    },
    {
        "id": "2",
        "nome": "Maça Fuji", "imagem": "maca.jpg", "valor": 7, "descricao": "Acrescentar uma descrição para o produto", "categoria": 1
    },
    {
        "id": "3",
        "nome": "Alface Crespa", "imagem": "alface.png", "valor": 7, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3
    },
    {
        "id": "4",
        "nome": "Agrião", "imagem": "agriao.png", "valor": 7, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3
    },
    {
        "id": "5",
        "nome": "Alface", "imagem": "alfacecrespa.png", "valor": 7, "descricao": "Acrescentar uma descrição para o produto", "categoria": 3
    }
];

let resultado = "";
let categorias = "";

for (let i = 0; i < produtosJSON.length; i++) {
    const produto = produtosJSON[i]; //LEMBRAR --- Usando o  var produto = produtosJSON[i] eu não preciso digitar no for  

    resultado += `
        <div onclick='addCarrinho(${i});' class="cardprodutos" id='${i}produtoteste'>
            <img src="imagens/${produto.imagem}">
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

let quantidade = 0;
function addCarrinho(produtoIndex) {
    const produto = produtosJSON[produtoIndex];

    document.getElementById('comprar').innerHTML =
        `<div class='produtoPop' id="produtoPop">
        <img src="imagens/${produto.imagem}">
        <h1>${produto.nome}</h1>
        <h1 id="produtoValor">R$ ${produto.valor}</h1>
        <div class="qtdProduto">
       <button onclick="substrair(${produtoIndex});"  class='qtdbotao' id='vermelho'>-</button> 
        <h1 id='qtdnum'>${quantidade}</h1>
        <button onclick="adicionar(${produtoIndex});" class='qtdbotao'>+</i></button>
        </div>
        <div id="Voltar">

        <button onclick="voltar();" id='btn-voltar'>Voltar</button>
        <button onclick="addCarrinho(${produtoIndex});" id='addCarrinho'> Adicionar ao Cesto</button>
    </div>
    </div>
    `;
}

function adicionar(produtoIndex) {
    quantidade += 1;
    document.getElementById('qtdnum').innerText = quantidade;
    incrementarValor(produtoIndex);
}

function substrair(produtoIndex) {
    if (quantidade > 0) {
        quantidade -= 1;
    }
    document.getElementById('qtdnum').innerText = quantidade;
    incrementarValor(produtoIndex);
}

function voltar() {
    document.getElementById('produtoPop').remove();
}

function incrementarValor(produtoIndex) {
    const produto = produtosJSON[produtoIndex];
    document.getElementById('produtoValor').innerText = "R$" +produto.valor * quantidade;

}


document.querySelector('.produtos').innerHTML = resultado;

for (var i = 0; i < menuCategoria.length; i++) {
    var produto2 = menuCategoria[i];

    categorias += `<div class="cardsCategorias">
        <h1>${produto2.nome}</h1>
        <p></p>
        <img src="imagens/${produto2.imagem2}">      
        </div>`
}

//BOTA UTILIZAR DPS
// <div id="botao">
//     <button>Comprar</button>
// </div>
document.querySelector('.menuCategoria').innerHTML = categorias;



const navBar = document.getElementById("navBar");
fetch("./components/nav-bar.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        navBar.innerHTML = arq;

    })