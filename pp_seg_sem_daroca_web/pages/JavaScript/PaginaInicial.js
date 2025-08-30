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
    var produto = produtosJSON[i]; //LEMBRAR --- Usando o  var produto = produtosJSON[i] eu não preciso digitar no for  <h3>${produto[i].nome}</h3> Apenas o nome em que está no CONST
    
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


document.querySelector('.produtos').innerHTML = resultado;
