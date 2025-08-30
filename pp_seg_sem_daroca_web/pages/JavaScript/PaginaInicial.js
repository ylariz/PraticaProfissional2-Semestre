const produtosJSON = [
    {
        "id": "1",
        "nome": "banana", "imagem": "banana.jpg", "valor": 7, "descricao": "Banana nanica", "categoria": 1
    },
    {
        "id": "2",
        "nome": "maca", "imagem": "maca.jpg", "valor": 7, "descricao": "Maçã fuji", "categoria": 1
    },
    {
        "id": "3",
        "nome": "alface", "imagem": "alface.jpg", "valor": 7, "descricao": "Alface crespa", "categoria": 3
    },
    {
        "id": "4",
        "nome": "agriao", "imagem": "agriao.jpg", "valor": 7, "descricao": "Agrião", "categoria": 3
    },
    {
        "id": "5",
        "nome": "alface", "imagem": "alface.jpg", "valor": 7, "descricao": "Alface lisa", "categoria": 3
    }
];

let resultado = "";

for(var i=0; i < produtosJSON.length; i++){
    var produto = produtosJSON[i];
    
    resultado += `
        <div class="cardProdutos">
            <img src="${produto.imagem}" alt="${produto.nome}">
            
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

// AQUI FORA DO LOOP, FINALMENTE COLOCAMOS o HTML no contêiner
document.querySelector('.produtos').innerHTML = resultado;
