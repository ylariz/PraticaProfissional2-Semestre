async function carregarPedidos() {
    const token = localStorage.getItem('token');
    const container = document.getElementById('lista-pedidos');
    
 
    if (!token) {
        container.innerHTML = `
            <div class="erro">
                <h3>VocE precisa estar logado</h3>
                <p>Redirecionando para login...</p>
            </div>
        `;
        setTimeout(() => {
            window.location.href = '../Pg_login/loginPage.html';
        }, 2000);
        return;
    }
    
    try {
        console.log(" Fazendo requisiCAO para buscar pedidos...");
        
        const response = await fetch('http://localhost:1211/pedido/historico', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log("📨 Resposta recebida. Status:", response.status);
        
        if (response.status === 401 || response.status === 403) {
            container.innerHTML = `
                <div class="erro">
                    <h3>Sessão expirada</h3>
                    <p>Faça login novamente.</p>
                </div>
            `;
            setTimeout(() => {
                window.location.href = '../Pg_login/loginPage.html';
            }, 2000);
            return;
        }
        
        if (!response.ok) {
            throw new Error(`Erro ${response.status}`);
        }
        
        const pedidos = await response.json();
        console.log("Pedidos recebidos:", pedidos);
        
        exibirPedidos(pedidos);
        
    } catch (error) {
        console.error(' Erro:', error);
        container.innerHTML = `
            <div class="erro">
                <h3> Erro ao carregar pedidos</h3>
                <p>${error.message}</p>
                <p>Tente fazer login novamente.</p>
            </div>
        `;
    }
}

function exibirPedidos(pedidos) {
    const container = document.getElementById('lista-pedidos');
    
    if (pedidos.length === 0) {
        container.innerHTML = `
            <div class="vazio">
                <h2>📭 Você ainda não tem produtos no cesto</h2>
                <p>Adicione produtos ao seu cesto e eles aparecerão aqui!</p>
            </div>
        `;
        return;
    }
    
    // Agrupa por COD_CESTO
    const cestos = {};
    pedidos.forEach(item => {
        if (!cestos[item.COD_CESTO]) {
            cestos[item.COD_CESTO] = {
                cod: item.COD_CESTO,
                total: item.TOTAL || 0,
                frequencia: item.FREQUENCIA || 'N/A',
                produtos: []
            };
        }
        cestos[item.COD_CESTO].produtos.push(item);
    });
    
    // Cria HTML para cada cesto
    container.innerHTML = Object.values(cestos).map(cesto => {
        return `
            <div class="card-pedido">
                <h3>🛒 Cesto #${cesto.cod}</h3>
                <p><strong>Frequência:</strong> ${cesto.frequencia}</p>
                <p><strong>Produtos no cesto:</strong> ${cesto.produtos.length}</p>
                <p><strong>Valor total:</strong> R$ ${Number(cesto.total).toFixed(2)}</p>
                
                <details>
                    <summary>Ver produtos (${cesto.produtos.length} itens)</summary>
                    <ul>
                        ${cesto.produtos.map(p => `
                            <li>
                                <strong> Produto #${p.COD_PRODUTO}</strong><br>
                                Quantidade: ${p.QUANTIDADE}<br>
                                Subtotal: R$ ${Number(p.SUBTOTAL || 0).toFixed(2)}<br>
                                Status: <span class="status-${p.status}">${p.status || 'Pendente'}</span>
                            </li>
                        `).join('')}
                    </ul>
                </details>
            </div>
        `;
    }).join('');
}

function exibirPedidos(pedidos) {
    const container = document.getElementById('lista-pedidos');
    container.innerHTML = ``; 

    if (pedidos.length === 0) {
        container.innerHTML = `<div class="vazio"><p>Você ainda não tem pedidos concluídos.</p></div>`;
        return;
    }
    
    //  Agrupar os produtos por Pedido (Cesto)
    const cestos = {};
    pedidos.forEach(item => {
        if (!cestos[item.COD_CESTO]) {
            cestos[item.COD_CESTO] = {
                cod: item.COD_CESTO,
                total: 0,
                itens: []
            };
        }
        cestos[item.COD_CESTO].itens.push(item);
        cestos[item.COD_CESTO].total += item.SUBTOTAL;
    });


    const listaHtml = Object.values(cestos).map(cesto => {
        const qtdItensTotal = cesto.itens.reduce((acc, i) => acc + i.QUANTIDADE, 0);
        
      
        const htmlProdutos = cesto.itens.map(prod => `
            <div class="item-lista">
                <div style="display:flex; align-items:center; gap: 10px;">
                    <img src="${prod.IMAGEM_URL}" style="width: 30px; height: 30px; object-fit: cover; border-radius: 4px;">
                    <span><strong>${prod.QUANTIDADE}x</strong> ${prod.NOME}</span>
                </div>
                <span>R$ ${prod.SUBTOTAL.toFixed(2)}</span>
            </div>
        `).join('');

        return `
            <div class="pedido-card">
                <div class="pedido-info">
                    <div class="pedido-titulo">
                        <span style="color: #2ecc71">●</span> 
                        Pedido #${cesto.cod} 
                    </div>
                    <div class="pedido-data">${qtdItensTotal} itens • Total: R$ ${cesto.total.toFixed(2)}</div>
                </div>

                <button class="btn-detalhes" onclick="toggleDetalhes(${cesto.cod}, this)">▼</button>

                <div id="detalhes-${cesto.cod}" class="detalhes-pedido">
                    <div style="margin-bottom: 10px; font-weight: bold; color: #013C31; border-bottom: 1px solid #ccc; padding-bottom: 5px;">
                        Itens comprados:
                    </div>
                    ${htmlProdutos}
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = listaHtml;
}

// Função para abrir e fechar (animação)
window.toggleDetalhes = function(id, btn) {
    const div = document.getElementById(`detalhes-${id}`);
    if (div.style.display === "block") {
        div.style.display = "none";
        btn.style.transform = "rotate(0deg)";
    } else {
        div.style.display = "block";
        btn.style.transform = "rotate(180deg)";
    }
}

window.addEventListener('DOMContentLoaded', carregarPedidos);