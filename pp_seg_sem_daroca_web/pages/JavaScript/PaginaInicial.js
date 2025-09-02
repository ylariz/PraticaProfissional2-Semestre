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





for (var i = 0; i < produtosJSON.length; i++) {
    var produto = produtosJSON[i]; //LEMBRAR --- Usando o  var produto = produtosJSON[i] eu não preciso digitar no for  <h3>${produto[i].nome}</h3> Apenas o nome em que está no CONST

    resultado += `
          <div class="cardprodutos">
      
            <img src="imagens/${produto.imagem}">
            
            <div class="info-produto">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
            </div>
            
            <div class="preco-container">
                R$ ${produto.valor}.00
            </div>

            <div id="botao">
                <button>Comprar</button>
            </div>

        </div>
    `;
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


document.querySelector('.menuCategoria').innerHTML = categorias;