const produtosJSON = [
    {
        "id": "1",
        "nome": "Banana", "imagem": "banana.png", "valor": 7, "descricao": "Banana nanica", "categoria": 1
    },
    {
        "id": "2",
        "nome": "Maça Fuji", "imagem": "macaFuji.jpeg", "valor": 7, "descricao": "Maçã fuji", "categoria": 1
    },
    {
        "id": "3",
        "nome": "Alface Crespa", "imagem": "alfaceCrespa.jpeg", "valor": 7, "descricao": "Alface crespa", "categoria": 3
    },
    {
        "id": "4",
        "nome": "Agriao", "imagem": "agriao.jpg", "valor": 7, "descricao": "Agrião", "categoria": 3
    },
    {
        "id": "5",
        "nome": "Alface", "imagem": "alfaceLisa.jpg", "valor": 7, "descricao": "Alface lisa", "categoria": 3
    }
];

let resultado = "";

for (var i = 0; i < produtosJSON.length; i++) {
    var produto = produtosJSON[i]; //LEMBRAR --- Usando o  var produto = produtosJSON[i] eu não preciso digitar no for  <h3>${produto[i].nome}</h3> Apenas o nome em que está no CONST

    resultado += `
        <div class="cardprodutos">
            <img src="imagens/${produto.imagem}">
            
            <div class="info-produto">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
            </div>
            
            <div class="price-container">
                R$ ${produto.valor}.00
            </div>
        </div>
    `;
}


document.querySelector('.produtos').innerHTML = resultado;
