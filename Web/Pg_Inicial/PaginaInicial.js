const token = localStorage.getItem('token');

if (!token) {
    alert("Por favor, faça login para acessar o site.");
}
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
            throw new Error("Falha ao buscar dados do usuário");
        }

        const user = await response.json();

        localStorage.setItem('nome_usuario', user.NOME);
        localStorage.setItem('id_cliente', user.ID_CLIENTE);
        localStorage.setItem('id_cesto', user.COD_CESTO);

        return user;

    } catch (error) {
        console.error("Erro ao carregar usuário:", error);
        alert("Erro ao carregar informações. Faça login novamente.");

    }
}

async function initPage() {
    const user = await carregarUsuario();
    const nome = "Bem vindo(a) " + (user?.NOME || user?.username || "Convidado"); // Eu coloquei a mensagem de bem vindo + o nome do usuario 
    const navBar = document.getElementById("fetchNavBar");
    const footer = document.getElementById("footer");

    //chamando a navBar pelo fetch
    fetch("../components/nav-bar.html")
        .then(resp => resp.text())
        .then(html => {
            navBar.innerHTML = html; //coloquei o fetch dentro da funcao ao inves de deixar fora pois nao tava dando pra puxar os onlick do components

            const userName = document.getElementById("username");
            if (userName) userName.innerText = nome; //mantive isso que tava no final do codigio (nao fui eu que fiz só coloquei dentro da funcao)
            const search = navBar.querySelector('.searchInputContainer');
            if (search) search.remove();
        });


    navBar.style.position = "sticky";
    navBar.style.top = "0";
    navBar.style.zIndex = "1000";


    //chamei o rodapé antes de fazer a funcao (antes estava no final)
    fetch("../components/footer.html")
        .then(resp => resp.text())
        .then(html => {
            footer.innerHTML = html;
        });
}


await initPage(); //  manti esse await initPage(), quando faz o carregamento completo da navBar, dai sim vai pras funcoes do submenu


function clicarBoneco() {
    const token = localStorage.getItem('token'); //pega o token
    const idCliente = localStorage.getItem('id_cliente'); //pega o id do usuario
    const menu = document.getElementById('menuUsuario'); //pega o menu que vai aparecer abaixo do icone

    //tirei aquilo que mesmo logado quando clicava no boneco pedia pra cadastrar ou logar de novo, agora se o usuario nao ta cadastrado ou ta com id invalido, daí sim manda pra pagina de registrar
    if (!token || !idCliente || idCliente === "0000") {
        window.location.href = '../Pg_registo/registerPage.html';
    }
    else {
        //abre e fecha o menu quando clicar no boneco de novo (nao esta fechando quando clica na pagina)
        if (menu.style.display === 'block') {
            menu.style.display = 'none';
        } else {
            menu.style.display = 'block';
        }
    }
}

function sairDaConta() {
    //Da um alerta na tela ao clicar na opcao de sair, perguntando se ele quer mesmo sair, qunado ele clica em sim, o token é removido
    if (confirm("Deseja sair da conta?")) {
        localStorage.removeItem('token');
        localStorage.removeItem('id_cliente');

        // Manda pra tela inicial se ele clicou em sim na opcao do alerta
        window.location.href = '../Pg_Inicial/initialPage.html';
    }
}
window.clicarBoneco = clicarBoneco; // o window chama a funcao do botao no final as duas funcoes
window.sairDaConta = sairDaConta;   // o window chama a funcao do botao no final as duas funcoes


//resto do codigo está do jeito que está, mexi apenas na funcao initPage()
let produtosJSON = localStorage.getItem("produtos") || [];
let categoriasJSON = localStorage.getItem("categorias") || [];

if (produtosJSON.length > 0) {
    produtosJSON = JSON.parse(produtosJSON);
    document.getElementById('container-produto').innerHTML = renderizaProdutos(produtosJSON);
} else {
    getProdutos();
}

if (categoriasJSON.length > 0) {
    categoriasJSON = JSON.parse(categoriasJSON);
    renderizaCategorias(categoriasJSON);
} else {
    await getCategorias();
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
        <div class="cardprodutos" id='${produto.id}produtoteste' style='flex-grow: ${grow}'>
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
    document.getElementById(produto.id + "produtoteste").addEventListener('click', () => addCarrinho(produto.id));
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
    let resultado = `
      <div class="opcao" onclick="getProdutos()">Todos</div>
    `;

    for (let categoria of lista) {
        resultado += `
          <div class="opcao" onclick="filtroCategoria(${categoria.cod})">
            ${categoria.categoria}
          </div>
        `;
    }

    document.getElementById("divCategorias").innerHTML = resultado;
}



let quantidade = 1;

function addCarrinho(produtoId) {

    const produtoIndex = produtosJSON.findIndex(p => p.id === produtoId);
    const produto = produtosJSON[produtoId - 1]; // ou produtosJSON.find(...)

    quantidade = 1;

    // Monta o popup corretamente
    document.getElementById('comprar').innerHTML = `
        <div class='produtoPop' id="produtoPop">
            <img src="${produto.imagem}">
            <h1 id="produtoNome">${produto.nome}</h1>
            <h1 id="produtoValor">R$ ${produto.valor}</h1>

            <div class="qtdProduto">
                <button class='qtdbotao' id='vermelho'>-</button> 
                <h1 id='qtdnum'>${quantidade}</h1>
                <button class='qtdbotao' id='verde'>+</button>
            </div>

            <div id="Voltar">
                <button id='btn-voltar'>Voltar</button>
                <button id='addCarrinho'>Adicionar ao Cesto</button>
            </div>
        </div>
    `;

    // EVENTOS CORRETOS (função só executa quando clicado)
    document.getElementById('addCarrinho')
        .addEventListener('click', () => sandToCarrinho(produtoIndex, quantidade));

    document.getElementById('vermelho')
        .addEventListener('click', () => substrair(produtoIndex));

    document.getElementById('verde')
        .addEventListener('click', () => adicionar(produtoIndex));

    document.getElementById('btn-voltar')
        .addEventListener('click', () => voltar());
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

async function sandToCarrinho(produtoIndex, quantidadeEscolhida) {
    const produto = produtosJSON[produtoIndex];
    const idCesto = localStorage.getItem("id_cesto");

    if (!idCesto) {
        alert("Erro: nenhum cesto encontrado. Crie um cesto primeiro.");
        return;
    }

    // Cálculo do subtotal
    const subtotal = produto.valor * quantidadeEscolhida;

    try {
        // 1) ADICIONAR PRODUTO NA TABELA RELACIONAL PRODUTO_NO_CESTO
        const response = await fetch(`http://localhost:1211/cestos/${idCesto}/produtos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                codProduto: produto.id,
                quantidade: quantidadeEscolhida,
                subtotal: subtotal
            }),
        });

        if (!response.ok) {
            const erro = await response.json();
            throw new Error(erro.message || "Erro ao adicionar produto ao cesto.");
        }

        // 2) PEGAR TOTAL ATUAL DO CESTO
        const totalResponse = await fetch(`http://localhost:1211/cestos/${idCesto}`);
        const dadosCesto = await totalResponse.json();

        const totalAtual = dadosCesto.TOTAL || 0;
        const novoTotal = totalAtual + subtotal;

        // 3) ATUALIZAR TOTAL DO CESTO NA TABELA CESTO
        const updateResponse = await fetch(`http://localhost:1211/cestos/${idCesto}/total`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ total: novoTotal }),
        });

        if (!updateResponse.ok) {
            const erro = await updateResponse.json();
            throw new Error(erro.message || "Erro ao atualizar o total do cesto.");
        }

        alert("Produto adicionado ao cesto!");
        voltar(); // Fecha o pop-up

    } catch (error) {
        const msg = document.getElementById("message");
        msg.textContent = error.message;
        msg.style.color = "red";
    }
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