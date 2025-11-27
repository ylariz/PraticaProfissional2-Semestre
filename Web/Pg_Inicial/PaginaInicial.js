//=========================================================
// 1. VARIÁVEIS GLOBAIS E INICIALIZAÇÃO SEGURA
//=========================================================

let produtosJSON = [];
let categoriasJSON = [];

// Espera o HTML carregar completamente antes de rodar o script
document.addEventListener("DOMContentLoaded", async () => {
    await verificarLogin();
    await initPage(); // Carrega Navbar e Footer
    await carregarDadosIniciais(); // Carrega Produtos
});

//=========================================================
// 2. VALIDAÇÃO E LOGIN
//=========================================================

async function verificarLogin() {
    const token = localStorage.getItem('token');
    if (!token) {
        // Apenas avisa, não bloqueia a navegação na Home (opcional)
        // alert("Por favor, faça login para acessar todas as funcionalidades.");
    }
}

async function carregarUsuario() {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
        const response = await fetch(`http://localhost:1211/usuarios/token/${token}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) throw new Error("Falha ao buscar usuário");

        const user = await response.json();

        // Atualiza LocalStorage
        localStorage.setItem('nome_usuario', user.NOME);
        localStorage.setItem('id_cliente', user.ID_CLIENTE);
        localStorage.setItem('id_cesto', user.COD_CESTO);

        return user;
    } catch (error) {
        console.error("Erro ao carregar usuário:", error);
        return null;
    }
}

//=========================================================
// 3. CARREGAMENTO DA PÁGINA (NAVBAR + FOOTER)
//=========================================================

async function initPage() {
    const user = await carregarUsuario();
    const nome = "Bem-Vindo(a)" + user?.NOME || "Convidado";
    
    const navBar = document.getElementById("fetchNavBar");
    const footer = document.getElementById("footer");

    // --- CARREGA NAVBAR ---
    if (navBar) {
        fetch("../components/nav-bar.html")
            .then(resp => resp.text())
            .then(html => {
                navBar.innerHTML = html;
                navBar.style.position = "sticky";
                navBar.style.top = "0";
                navBar.style.zIndex = "1000";

                const userName = document.getElementById("username");
                if (userName) userName.innerText = nome;

                // --- AQUI ESTÁ O SEGREDO DO FUNCIONAMENTO ---
                // Só configuramos os botões DEPOIS que o HTML da navbar existe
                
                // 1. Liga a Pesquisa
                configurarBarraPesquisa();

                // 2. Liga o Boneco
                configurarBoneco();
            });
    }

    // --- CARREGA FOOTER ---
    if (footer) {
        fetch("../components/footer.html")
            .then(resp => resp.text())
            .then(html => {
                footer.innerHTML = html;
            });
    }
}

// Função separada para ligar o boneco
function configurarBoneco() {
    // Tenta achar o ícone por ID ou Classe
    const boneco = document.getElementById('userIcon') || document.querySelector('.fa-user');
    
    if (boneco) {
        boneco.style.cursor = "pointer";
        // Remove listeners antigos para evitar duplicação
        boneco.removeEventListener('click', clicarBoneco);
        boneco.addEventListener('click', clicarBoneco);
        console.log("Boneco conectado!");
    } else {
        console.warn("Ícone do usuário não encontrado na Navbar.");
    }
}

async function carregarDadosIniciais() {
    // Carrega Produtos do LocalStorage ou API
    const produtosLocal = JSON.parse(localStorage.getItem("produtos"));
    if (produtosLocal && produtosLocal.length > 0) {
        produtosJSON = produtosLocal;
        renderizaProdutos(produtosJSON);
    } else {
        await getProdutos(); 
    }

    // Carrega Categorias
    const categoriasLocal = JSON.parse(localStorage.getItem("categorias"));
    if (categoriasLocal && categoriasLocal.length > 0) {
        categoriasJSON = categoriasLocal;
        renderizaCategorias(categoriasJSON);
    } else {
        await getCategorias();
    }
}

//=========================================================
// 4. LÓGICA DO POPUP (CONSERTADA E UNIFICADA)
//=========================================================

function addCarrinho(produtoId) {
    const divComprar = document.getElementById('comprar');
    if (!divComprar) return;

    // Encontra o produto
    const produtoIndex = produtosJSON.findIndex(p => p.id === produtoId);
    if (produtoIndex === -1) return alert("Produto não encontrado.");
    
    const produto = produtosJSON[produtoIndex];
    let qtdAtual = 1; // Variável local para controlar a quantidade

    // Gera o HTML do Popup
    divComprar.innerHTML = `
        <div class='produtoPop' id="produtoPop">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <h1 id="produtoNome">${produto.nome}</h1>
            <h1 id="produtoValor">R$ ${(produto.valor * qtdAtual).toFixed(2)}</h1>

            <div class="qtdProduto">
                <button class='qtdbotao' id='btn-subtrair'>-</button>
                <h1 id='qtdnum'>${qtdAtual}</h1>
                <button class='qtdbotao' id='btn-adicionar'>+</button>
            </div>

            <div id="Voltar">
                <button id='btn-voltar'>Voltar</button>
                <button id='btn-add-cesto'>Adicionar ao Cesto</button>
            </div>
        </div>
    `;

    // Garante visibilidade
    divComprar.style.display = 'flex'; 

    // --- CONFIGURA OS BOTÕES DO POPUP ---

    // Botão Menos
    document.getElementById('btn-subtrair').addEventListener('click', () => {
        if (qtdAtual > 1) {
            qtdAtual--;
            atualizarPopup(produto, qtdAtual);
        }
    });

    // Botão Mais
    document.getElementById('btn-adicionar').addEventListener('click', () => {
        if (qtdAtual < 300) {
            qtdAtual++;
            atualizarPopup(produto, qtdAtual);
        }
    });

    // Botão Voltar
    document.getElementById('btn-voltar').addEventListener('click', () => {
        divComprar.innerHTML = ''; 
        divComprar.style.display = 'none';
    });

    // Botão Adicionar ao Cesto
    document.getElementById('btn-add-cesto').addEventListener('click', () => {
        sandToCarrinho(produtoIndex, qtdAtual);
        divComprar.innerHTML = ''; 
        divComprar.style.display = 'none';
    });
}

function atualizarPopup(produto, novaQtd) {
    document.getElementById('qtdnum').innerText = novaQtd;
    document.getElementById('produtoValor').innerText = `R$ ${(produto.valor * novaQtd).toFixed(2)}`;
}

//=========================================================
// 5. RENDERIZAR PRODUTOS
//=========================================================

function renderizaProdutos(lista) {
    const container = document.getElementById('container-produto');
    if (!container) return;

    container.innerHTML = "";

    lista.forEach((produto) => {
        const card = document.createElement("div");
        card.classList.add("cardprodutos");
        card.id = `${produto.id}_prod`;

        card.innerHTML = `
            <div class="card_produto">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <div class="info-produto">
                    <h3>${produto.nome}</h3>
                    <p>${produto.descricao}</p>
                </div>
                <div class="preco-container">R$ ${Number(produto.valor).toFixed(2)}</div>
            </div>
        `;

        // Adiciona evento de clique no card para abrir o popup
        card.querySelector('.card_produto').addEventListener("click", () => {
            addCarrinho(produto.id);
        });

        container.appendChild(card);
    });
}

async function getProdutos() {
    // Simulação ou chamada real
    /* try {
        const resp = await fetch("http://localhost:1211/produtos");
        const data = await resp.json();
        produtosJSON = data; 
        localStorage.setItem("produtos", JSON.stringify(produtosJSON));
        renderizaProdutos(produtosJSON);
    } catch (e) { console.error(e); }
    */
    console.log("getProdutos chamado");
}

//=========================================================
// 6. CATEGORIAS
//=========================================================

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
        console.error("Erro categorias:", e);
    }
}

function renderizaCategorias(lista) {
    const div = document.getElementById("divCategorias");
    if (!div) return;

    // Cria botão 'Todos'
    let html = `<div class="opcao" id="btn-cat-todos">Todos</div>`;
    
    // Cria botões das categorias
    lista.forEach(c => {
        html += `<div class="opcao" id="btn-cat-${c.cod}">${c.categoria}</div>`;
    });

    div.innerHTML = html;

    // Adiciona eventos
    document.getElementById('btn-cat-todos').addEventListener('click', () => renderizaProdutos(produtosJSON));
    
    lista.forEach(c => {
        document.getElementById(`btn-cat-${c.cod}`).addEventListener('click', () => filtroCategoria(c.cod));
    });
}

function filtroCategoria(id) {
    const filtrados = produtosJSON.filter(p => p.categoria === id);
    renderizaProdutos(filtrados);
}

//=========================================================
// 7. CARRINHO (ENVIAR DADOS)
//=========================================================

async function sandToCarrinho(produtoIndex, quantidadeEscolhida) {
    const produto = produtosJSON[produtoIndex];
    const idCesto = localStorage.getItem("id_cesto");

    if (!idCesto) {
        alert("Você precisa estar logado para comprar.");
        window.location.href = '../Pg_login/loginPage.html';
        return;
    }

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
            throw new Error(erro.message || 'Erro ao adicionar produto.');
        }

        // Atualiza Total Visual
        await atualizarTotalCesto(idCesto, subtotal);
        alert(`Adicionado: ${quantidadeEscolhida}x ${produto.nome}`);

    } catch (e) {
        console.error(e);
        alert("Erro: " + e.message);
    }
}

async function atualizarTotalCesto(idCesto, valorAdicional) {
    try {
        const totalResp = await fetch(`http://localhost:1211/cestos/${idCesto}`);
        const dadosCesto = await totalResp.json();
        const novoTotal = (dadosCesto.TOTAL || 0) + valorAdicional;

        await fetch(`http://localhost:1211/cestos/${idCesto}/total`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ total: novoTotal })
        });
    } catch (e) {
        console.error("Erro ao atualizar total:", e);
    }
}

//=========================================================
// 8. PESQUISA
//=========================================================

function configurarBarraPesquisa() {
    const input = document.getElementById('searchInput');
    if (!input) {
        console.warn("Input de pesquisa não encontrado (verifique ID 'searchInput' no HTML).");
        return;
    }

    input.addEventListener('keyup', (e) => {
        const termo = e.target.value.toLowerCase();
        const filtrados = produtosJSON.filter(p =>
            p.nome.toLowerCase().includes(termo) ||
            p.descricao.toLowerCase().includes(termo)
        );
        renderizaProdutos(filtrados);
    });
    console.log("Pesquisa conectada!");
}

//=========================================================
// 9. MENU USUÁRIO
//=========================================================

function clicarBoneco() {
    const token = localStorage.getItem('token');
    const idCliente = localStorage.getItem('id_cliente');
    const menu = document.getElementById('menuUsuario');

    if (!token || !idCliente) {
        window.location.href = '../Pg_registo/registerPage.html';
        return;
    }

    if (menu) {
        if (menu.style.display === 'block') {
            menu.style.display = 'none';
        } else {
            menu.style.display = 'block';
        }
    } else {
        console.error("Menu 'menuUsuario' não encontrado no HTML.");
    }
}

function logout() {
    if(confirm("Deseja fazer logout?")){
        localStorage.removeItem('token');
        localStorage.removeItem('nome_usuario');
        localStorage.removeItem('id_cliente');
        localStorage.removeItem('id_cesto');
        window.location.href = '../Pg_login/loginPage.html';
    }
}

// Exporta Logout para funcionar no HTML (onclick="logout()")
window.logout = logout;