const pedidoModel = require('../Models/pedido');

async function adicionarNovoProdutoAoCesto(req,res){
    const { codProd,codCesto,quantidade,valUnit } = req.body;

    if(!codProd) {
        return res.status(400).json({ error: 'O campo de identificação do cesto é obrigatório.' });
    }
    if(!codCesto) {
        return res.status(400).json({ error: 'O campo de identificação do produto é obrigatório.' });
    }
    if(!quantidade) {
        return res.status(400).json({ error: 'O campo de quantidade de itens é obrigatório.' });
    }
    if(!valUnit) {
        return res.status(400).json({ error: 'O campo de precificação da unidade é obrigatório.' });
    }

    
    try{
        const pedidoData = {cod_prod:codProd,cod_cesto:codCesto,quantidade:quantidade,val_unit:valUnit};
        const resultado = pedidoModel.adicionar(pedidoData);
        res.status(200).json(resultado);
    }catch (error) {
        console.error('Erro ao inserir item no cesto:', error);
        return res.status(500).json({ message: 'Erro ao inserir item no cesto', error: error.message || error });
    }

}

async function removerProdutoDoCesto(req,res){
    const {codCesto, codProduto} = req.body;

    if(!codCesto || !codProduto){
        return res.status(400).json( { error: 'necessita de identificadores' } )
    }

    if(Number.isNaN(codCesto) || Number.isNaN(codProduto)) { res.status(500).json('não é um identificador válido') }

    try{
        const resultado = pedidoModel.remover(codCesto,codProduto);
        res.status(200).json(resultado);

    }catch (error){
        console.log("não foi possível remover o item:", error)
        res.status(500).json({message: "não foi possível remover o item do cesdo", error: error.message || error })
    }
}


async function atualizarQtdProduto(req, res){
    const { codCesto,codProduto } = req.body;
    if(!codCesto || !codProduto){
        return res.status(400).json( { error: 'necessita de identificadores' } )
    }

    if(Number.isNaN(codCesto) || Number.isNaN(codProduto)) { res.status(500).json('não é um identificador válido') }

    try{
        const result = pedidoModel.atualizar(codCesto,codProduto);
        res.status(200).json({message:'pedido atualizado',result});
    }catch (error){
        console.log("não foi possível atualizar os dados do pedido", error);
        res.status(500).json({message:"não foi possível atualizar os dados do pedido", error: error.message || error});
    }
}


async function buscarProdutos(req, res) {
  const { codCesto } = req.params;

  if (!codCesto) {
    return res.status(400).json({
      error: 'Não é possível buscar dados sem um identificador de cesto'
    });
  }

  try {
    const result = await pedidoModel.buscarprodutos(codCesto);

    console.log(result);
    return res.status(200).json(result.recordset);

  } catch (error) {
    console.error("Não foi possível encontrar os produtos desse cesto:", error);
    return res.status(500).json({
      message: "Erro ao buscar produtos no cesto",
      error: error.message || error
    });
  }
}

//
async function buscarPedidos(req, res){
    try{
        console.log("Usuario autenticado:", req.usuario);
        if (!req.usuario || !req.usuario.id) {
            return res.status(401).json({ message: "ID do usuário não encontrado no token." });
        }
        const id_usuario=req.usuario.id;
        
        console.log("Buscando pedidos do usuario:", id_usuario);
        const pedidos = await pedidoModel.buscaPedidoUsuario(id_usuario);



        if(pedidos.message){
            console.log("erro no model:", pedidos.message);
            return res.status(400).json(pedidos);


        }

        console.log("pedidos encontrados:", pedidos.length);
        return res.status(200).json(pedidos);

    } catch (err) {
        console.error("erro no controller", err);
        return res.status(500).json({
            mensagem: "erro ao buscar pedidos"
        });
    }

}


module.exports = {
    adicionarNovoProdutoAoCesto,
    removerProdutoDoCesto,
    atualizarQtdProduto,
    buscarProdutos,
    buscarPedidos
};