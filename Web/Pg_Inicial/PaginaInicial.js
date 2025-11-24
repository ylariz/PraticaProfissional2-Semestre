//const { VarChar, SmallInt } = require("mssql");

const token = localStorage.getItem('token');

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
        alert("Erro ao carregar informações do usuário. Por favor, faça login.");
        window.location.href = "../Pg_login/login.html";
    }
}
await carregarUsuario();



const idUser = localStorage.getItem("id_user") || "-1";
const nome = localStorage.getItem('nome_usuario');




const navBar = document.getElementById("fetchNavBar");

fetch("../components/nav-bar.html")
    .then(resp => {
        return resp.text();
    })
    .then(arq => {
        navBar.innerHTML = arq;
        configurarBarraPesquisa();
        const userName = document.getElementById("username");
        if(nome){
            userName.innerText = nome;
        }else{
            userName.innerText = "Convidado";
        }
    });

navBar.style.position = "sticky";
navBar.style.top = "0";
navBar.style.zIndex = "1000";




const footer = document.getElementById("footer");
fetch('../components/footer.html')
    .then(response => response.text())
    .then(html => {
        document.body.insertAdjacentHTML('beforeend', html);
    });


const divCategorias = document.getElementById("categorias");


let produtosJSON = localStorage.getItem("produtos") || []; // os produtos em formato JSON vão estar armazenados AQUI!
let categoriasJSON = localStorage.getItem("categorias") || []; // as categorias para filtragem dos produtos vão estar armazenadas AQUI!

if(produtosJSON.length > 0){
    produtosJSON = JSON.parse(produtosJSON);
    document.getElementById('container-produto').innerHTML = renderizaProdutos(produtosJSON);
}else{
    getProdutos();
}

if(categoriasJSON.length > 0){
    categoriasJSON = JSON.parse(categoriasJSON);
    renderizaCategorias(categoriasJSON);
}else{
    getCategorias();
}



async function getProdutos() {
    const url = "http://localhost:1211/produtos"; // rota para a requisição de get * produtos

    await fetch(url) // armazena a resposta do get produtos em uma variável
        .then(resposta => resposta.json())
        .then(data => {
            console.log("dados recebidos com sucesso", data);

            produtosJSON = data.map(p => ({ //  mapa com os campos resgatados dos produtos {chave | valor}
                id: parseInt(p.COD_PRODUTO),
                nome: p.NOME,
                descricao: p.DESCRICAO,
                imagem: p.IMAGEM_URL,
                valor: parseFloat(p.VALOR),
                categoria: parseInt(p.CATEGORIA)
            }));
            localStorage.setItem("produtos", JSON.stringify(produtosJSON));
            document.getElementById('container-produto').innerHTML = renderizaProdutos(produtosJSON);
        }).catch(erro => console.error("Erro ao buscar produtos:", erro));

}

function renderizaProdutos(lista) { // imprime na tela inicial os produtos
    let htmlProdutos = "";


    for (let i = 0; i < lista.length; i++) {
        const produto = lista[i]; //LEMBRAR --- Usando o  var produto = produtosJSON[i] eu não preciso digitar no for  
        //for (let i = 0; i < produtosJSON.length; i++) {
        // const produto = produtosJSON[i];
        let grow = (i % 3 === 0 && i !== 0) ? 1 : 0;

        let resultado = `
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
        htmlProdutos += resultado;



    }
    return htmlProdutos;
}


function filtroCategoria(categoriaId) {
    const filtrados = produtosJSON.filter(p => p.categoria === categoriaId);
    document.getElementById('container-produto').innerHTML = renderizaProdutos(filtrados);

}


async function getCategorias() {
    const categoriasUrl = "http://localhost:1211/categorias";


    await fetch(categoriasUrl)
        .then(resposta => resposta.json())
        .then(data => {
            console.log("Dados recebidos com sucesso:", data);

            categoriasJSON = data.map(c => ({
                cod: parseInt(c.COD_CATEGORIA),
                categoria: c.NOME_CATEGORIA
            }));

            localStorage.setItem("categorias", JSON.stringify(categoriasJSON));
            renderizaCategorias(categoriasJSON);

            var menuItem = document.querySelectorAll('.opcao')
            function selecionar() {
                menuItem.forEach((item) =>
                    item.classList.remove('ativo')
                )
                this.classList.add('ativo')
            }

            menuItem.forEach((item) =>
                item.addEventListener('click', selecionar)
            )



        })
        .catch(erro => console.error("Erro ao buscar categorias:", erro));

}


function renderizaCategorias(lista) {
    let resultado = `<div class="opcao" data-categoria="todos" onclick="getProdutos()">
        Todos
      </div>`;

    for (let i = 0; i < lista.length; i++) {
        const categoria = lista[i];

        resultado += `
      <div class="opcao" data-categoria="${categoria.categoria}" onclick="filtroCategoria(${categoria.cod})">
        ${categoria.categoria}
      </div>
    `;

    }
    
    divCategorias.innerHTML = resultado;
}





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
    if (quantidade < 300) {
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
    document.getElementById('produtoValor').innerText = "R$" + produto.valor * quantidade;

}


//document.querySelector('.produtos').innerHTML = resultado;




let produtosCarrinho = JSON.parse(localStorage.getItem("produtosCarrinho")) || [];

function sandToCarrinho(produtoIndex) {
    const produto = produtosJSON[produtoIndex];

    // Verifica se já existe no carrinho
    const existente = produtosCarrinho.find(item => item.id === produto.id);
    if (existente) {
        if (existente.quantidade < 1) {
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



function pesquisaProdutos(termoPesquisa) {
    const termo = termoPesquisa.toLowerCase();

    const filtrados = produtosJSON.filter(p =>
        p.nome.toLowerCase().includes(termo) ||
        p.descricao.toLowerCase().includes(termo)
    );

    document.getElementById('container-produto').innerHTML = renderizaProdutos(filtrados);
}

function configurarBarraPesquisa() {

    const inputPesquisa = document.getElementById('searchInput');

    if (inputPesquisa) {
        inputPesquisa.addEventListener('keyup', (evento) => {
            pesquisaProdutos(evento.target.value);
        });
    } else {
        console.warn("Elemento de pesquisa (ID 'searchInput') não encontrado. Verifique o ID no nav-bar.html");
    }
}






// Função para verificar autenticação

function verificaAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/web/Pg_login/loginPage.html';
    }
}

// verificaAuth();


// função de logout
function logout() {
    localStorage.removeItem('token');
    window.location.href = '/web/Pg_login/loginPage.html';
}