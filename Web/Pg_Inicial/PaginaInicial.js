// JS reescrito por completo, mais limpo, organizado e funcional

//=========================================================
// 1. VALIDAÇÃO DO TOKEN
//=========================================================

const token = localStorage.getItem('token');

if (!token) {
    alert("Por favor, faça login para acessar o site.");
}

//=========================================================
// 2. CARREGAR USUÁRIO
//=========================================================

async function carregarUsuario() {
    try {
        const response = await fetch(`http://localhost:1211/usuarios/token/${token}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) throw new Error("Falha ao buscar dados do usuário");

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

//=========================================================
// 3. INICIALIZAR PÁGINA (NAV + FOOTER)
//=========================================================

async function initPage() {
    const user = await carregarUsuario();

    const nome = user?.NOME || "Convidado";
    const navBar = document.getElementById("fetchNavBar");
    const footer = document.getElementById("footer");

    // NAVBAR
    fetch("../components/nav-bar.html")
        .then(resp => resp.text())
        .then(html => {
            navBar.innerHTML = html;

            const userName = document.getElementById("username");
            if (userName) userName.innerText = nome;

            const search = navBar.querySelector('.searchInputContainer');
            if (search) search.remove();
        });

    navBar.style.position = "sticky";
    navBar.style.top = "0";
    navBar.style.zIndex = "1000";

    // FOOTER
    fetch("../components/footer.html")
        .then(resp => resp.text())
        .then(html => {
            footer.innerHTML = html;
        });
}

await initPage();

//=========================================================
// 4. POP-UP DE COMPRA
//=========================================================

let quantidade = 1;

function adicionar(produtoIndex) {
    quantidade = Math.min(quantidade + 1, 300);
    document.getElementById('qtdnum').innerText = quantidade;
    incrementarValor(produtoIndex);
}

function substrair(produtoIndex) {
    quantidade = Math.max(quantidade - 1, 1);
    document.getElementById('qtdnum').innerText = quantidade;
    incrementarValor(produtoIndex);
}

function voltar() {
    quantidade = 1;
    const pop = document.getElementById('produtoPop');
    if (pop) pop.remove();
}

function incrementarValor(produtoIndex) {
    const produto = produtosJSON[produtoIndex];
    produto.quantidade = quantidade;
    document.getElementById('produtoValor').innerText = `R$${produto.valor * quantidade}`;
}

//=========================================================
// 5. ABRIR POPUP DE PRODUTO
//=========================================================

const produtosLoja = JSON.parse(localStorage.getItem('produtos'));

function addCarrinho(produtoId) {
    const divComprar = document.getElementById('comprar');

    // produtoIndex é o índice no array produtosJSON
    const produtoIndex = produtosJSON.findIndex(p => p.id === produtoId);
    if (produtoIndex === -1) return alert("Produto não encontrado.");

    const produto = produtosJSON[produtoIndex];
    // garante que haja uma propriedade quantidade no objeto do produto
    produto.quantidade = produto.quantidade || 1;
    quantidade = produto.quantidade; // variável global usada pelos botões

    divComprar.innerHTML = `
        <div class='produtoPop' id="produtoPop">
            <img src="${produto.imagem}">
            <h1 id="produtoNome">${produto.nome}</h1>
            <h1 id="produtoValor">R$ ${produto.valor * produto.quantidade}</h1>

            <div class="qtdProduto">
                <button class='qtdbotao' id='btn-subtrair'>-</button>
                <h1 id='qtdnum'>${produto.quantidade}</h1>
                <button class='qtdbotao' id='btn-adicionar'>+</button>
            </div>

            <div id="Voltar">
                <button id='btn-voltar'>Voltar</button>
                <button id='btn-add-cesto'>Adicionar ao Cesto</button>
            </div>
        </div>
    `;

    // agora o popup já está no DOM — adiciona listeners seguros
    const btnSub = document.getElementById('btn-subtrair');
    const btnAdd = document.getElementById('btn-adicionar');
    const btnVoltar = document.getElementById('btn-voltar');
    const btnAddCesto = document.getElementById('btn-add-cesto');

    btnSub.addEventListener('click', () => {
        // decrementa e atualiza DOM e estado
        produto.quantidade = Math.max((produto.quantidade || 1) - 1, 1);
        quantidade = produto.quantidade;
        document.getElementById('qtdnum').innerText = produto.quantidade;
        document.getElementById('produtoValor').innerText = `R$ ${produto.valor * produto.quantidade}`;
    });

    btnAdd.addEventListener('click', () => {
        // incrementa e atualiza DOM e estado
        produto.quantidade = Math.min((produto.quantidade || 1) + 1, 300);
        quantidade = produto.quantidade;
        document.getElementById('qtdnum').innerText = produto.quantidade;
        document.getElementById('produtoValor').innerText = `R$ ${produto.valor * produto.quantidade}`;
    });

    btnVoltar.addEventListener('click', () => {
        // remove popup e reseta variável global
        produto.quantidade = produto.quantidade || 1;
        quantidade = 1;
        const pop = document.getElementById('produtoPop');
        if (pop) pop.remove();
    });

    // listener DO BOTÃO — aqui pegamos a quantidade atual do objeto produto
    btnAddCesto.addEventListener('click', () => {
        const qtdAtual = produto.quantidade || 1;
        sandToCarrinho(produtoIndex, qtdAtual);
    });
}
//=========================================================
// 6. RENDERIZAR PRODUTOS
//=========================================================

function renderizaProdutos(lista) {
    const container = document.getElementById('container-produto');
    container.innerHTML = "";

    lista.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("cardprodutos");
        card.id = `${produto.id}_prod`;

        card.innerHTML = `
            <div class="card_produto">
                <img src="${produto.imagem}">
                <div class="info-produto">
                    <h3>${produto.nome}</h3>
                    <p>${produto.descricao}</p>
                </div>
                <div class="preco-container">R$ ${produto.valor}.00</div>
            </div>
        `;

        card.querySelector('.card_produto')
            .addEventListener("click", () => addCarrinho(produto.id));

        container.appendChild(card);
    });
}

//=========================================================
// 7. CARREGAR PRODUTOS DO LOCALSTORAGE OU API
//=========================================================

let produtosJSON = JSON.parse(localStorage.getItem("produtos")) || [];

if (produtosJSON.length > 0) renderizaProdutos(produtosJSON);
else await getProdutos();

//=========================================================
// 8. CATEGORIAS
//=========================================================

let categoriasJSON = JSON.parse(localStorage.getItem("categorias")) || [];

if (categoriasJSON.length > 0) renderizaCategorias(categoriasJSON);
else await getCategorias();

function filtroCategoria(id) {
    const filtrados = produtosJSON.filter(p => p.categoria === id);
    renderizaProdutos(filtrados);
}

async function getCategorias() {
    try {
        const resp = await fetch("http://localhost:1211/categorias");
        const data = await resp.json();

        categoriasJSON = data.map(c => ({
            cod: parseInt(c.COD_CATEGORIA),
            categoria: c.NOME_CATEGORIA
        }));

        localStorage.setItem("categorias", JSON.stringify(categoriasJSON));
        renderizaCategorias(categoriasJSON);

    } catch (e) {
        console.error("Erro ao buscar categorias:", e);
    }
}

function renderizaCategorias(lista) {
    const div = document.getElementById("divCategorias");

    let html = `<div class="opcao" onclick="getProdutos()">Todos</div>`;

    lista.forEach(c => {
        html += `<div class="opcao" onclick="filtroCategoria(${c.cod})">${c.categoria}</div>`;
    });

    div.innerHTML = html;
}

//=========================================================
// 9. ENVIAR PRODUTO PARA O CARRINHO
//=========================================================

async function sandToCarrinho(produtoIndex, quantidadeEscolhida) {
    const produto = produtosJSON[produtoIndex];
    const idCesto = localStorage.getItem("id_cesto");

    if (!idCesto) return alert("Erro: nenhum cesto encontrado.");

    // Se a função for chamada sem parametro de quantidade, tenta obter do produto/DOM
    if (typeof quantidadeEscolhida === 'undefined' || quantidadeEscolhida === null) {
        quantidadeEscolhida = produto.quantidade || parseInt(document.getElementById('qtdnum')?.innerText || "1", 10);
    }

    // força values numericos
    quantidadeEscolhida = parseInt(quantidadeEscolhida, 10) || 1;
    const subtotal = Number(produto.valor) * quantidadeEscolhida;

    try {
        const res = await fetch(`http://localhost:1211/cestos/${idCesto}/produtos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                codProduto: produto.id,
                quantidade: quantidadeEscolhida,
                subtotal
            })
        });

        if (!res.ok) {
            const erro = await res.json().catch(() => ({}));
            throw new Error(erro.message || 'Erro ao adicionar produto no servidor');
        }

        // atualiza total do cesto (mesma lógica sua)
        const totalResp = await fetch(`http://localhost:1211/cestos/${idCesto}`);
        const dadosCesto = await totalResp.json();
        const novoTotal = (dadosCesto.TOTAL || 0) + subtotal;

        await fetch(`http://localhost:1211/cestos/${idCesto}/total`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ total: novoTotal })
        });

        alert("Produto adicionado ao cesto!");
        // fecha o popup
        const pop = document.getElementById('produtoPop');
        if (pop) pop.remove();
        quantidade = 1;
        produto.quantidade = 1;

    } catch (e) {
        console.error(e);
        alert("Erro ao adicionar ao cesto: " + (e.message || e));
    }
}
//=========================================================
// 10. PESQUISA
//=========================================================

function pesquisaProdutos(termo) {
    termo = termo.toLowerCase();

    const filtrados = produtosJSON.filter(p =>
        p.nome.toLowerCase().includes(termo) ||
        p.descricao.toLowerCase().includes(termo)
    );

    renderizaProdutos(filtrados);
}

function configurarBarraPesquisa() {
    const input = document.getElementById('searchInput');
    if (!input) return;

    input.addEventListener('keyup', e => pesquisaProdutos(e.target.value));
}

//=========================================================
// 11. AUTH + LOGOUT
//=========================================================

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/web/Pg_login/loginPage.html';
}

//=========================================================
// 12. EXPORTAR PARA O WINDOW (PARA HTML)
//=========================================================

window.adicionar = adicionar;
window.substrair = substrair;
window.voltar = voltar;
window.incrementarValor = incrementarValor;
window.addCarrinho = addCarrinho;
window.sandToCarrinho = sandToCarrinho;
window.filtroCategoria = filtroCategoria;
window.logout = logout;
// Envie aqui o conteúdo atual do seu arquivo .js para eu reescrever completamente.
// Assim que você colar o código, substituirei tudo por uma versão nova, limpa e funcional.
