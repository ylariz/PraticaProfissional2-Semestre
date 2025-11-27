const { mssql } = require('../Config/db');


async function adicionar (pedidoData) {
    const { cod_prod,
    cod_cesto,
    quantidade,
    val_unit } = pedidoData;

    if(!cod_prod){
        return { message: 'identificador do produto não fornecido' }
    }
    if(!cod_cesto){
        return { message: 'identificador do cesto não fornecido' }
    }
    if(!quantidade){
        return { message: 'quantidade de produtos não fornecida' }
    }
    if(!val_unit){
        return { message: 'valor unitário não fornecido' }
    }

    const pool = await mssql.connect();

    const pedidoExsite = await pool.request()
        .input('codCesto', mssql.Int, cod_cesto)
        .input('codProduto', mssql.Int, cod_prod)
        .query(`SELECT COUNT(*) AS total FROM DAROCA.PRODUTO_NO_CESTO WHERE COD_PRODUTO = @codProduto AND COD_CESTO = @codCesto`);

    if (pedidoExsite.recordset[0].total > 0) {
        atualizar(cod_cesto, cod_prod)
    }

    const query = `INSERT INTO DAROCA.PRODUTO_NO_CESTO VALUES (@codProd, @codCesto, @qtd, @valUnit)`;

    await pool.request()
        .input('codProd', mssql.Int, cod_prod)
        .input('codCesto', mssql.Int, cod_cesto)
        .input('qtd', mssql.Int, quantidade)
        .input('valUnit', mssql.Float, val_unit)
        .query(query);
    return { message: 'Cesto cadastrado com sucesso!' };
}




async function remover(codCesto,codProduto){

    if(!codCesto){
        return { message : 'identificador do cesto não fornecido' }
    }
    if(!codProduto){
        return { message : 'identificador do produto não fornecido' }
    }

    const pool = mssql.connect();

    const query = `DELETE * FROM DAROCA.PRODUTO_NO_CESTO WHERE COD_CESTO = @codCesto AND COD_PRODUTO = @codProduto`;

    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .input('codProduto', mssql.Int, codProduto)
        .query(query);
    
    if(result.rowsAffected>0){
        return { message : 'produto removido do cesto' }
    }

    return { message : 'erro ao remover produto do cesto' }
}


async function atualizar(codCesto, codProduto){
    if(!codCesto) { return { message : 'identificador do cesto não fornecido' }}
    if(!codProduto) { return { message : 'identificador do produto não fornecido' }}

    const pool = mssql.connect();

    const qtd = await pool.request()
            .input('codCesto', mssql.Int, codCesto)
            .input('codProd', mssql.Int, codProduto)
            .query(`SELECT QUANTIDADE FROM DAROCA.PRODUTO_NO_CESTO WHERE COD_CESTO = @codCesto AND COD_PRODUTDO = @codProd`);

        const novaQtd = qtd.recordset[0].QUANTIDADE + quantidade;

        const query = `UPDATE DAROCA.PRODUTO_NO_CESTO SET QUANTIDADE = @novaQtd WHERE COD_PRODUTO = @codProd AND COD_CESTO = @codCesto`;
        await pool.request()
            .input('novaQtd', mssql.Int, novaQtd)
            .input('codProd', mssql.Int, codProduto)
            .input('codCesto', mssql.Int, codCesto)
            .query(query)

        if(query.rowsAffected>0){
            return { message : 'Quantidade de produtos atualizada' }
        }else{
            return { message : 'Não foi possível atualizar os dados do pedido' }
        }
}


async function buscarprodutos(codCesto){
    if(!codCesto){return{message:'identificador do cesto ausente'}}
    if(Number.isNaN(codCesto)){return{message:'identificador inválido'}}

    const pool = await mssql.connect();

    try{
        const pedidosNoCesto = await pool.request()
            .input('codCesto', mssql.Int, codCesto)
            .query(`SELECT * FROM DAROCA.PRODUTO_NO_CESTO WHERE COD_CESTO = @codCesto`);
        
        return pedidosNoCesto;

    }catch(error){return {message:'erro ao buscar lisda de produtos no cesto', errorMessage: error.message || "mensagem de erro ausente", error: error}}
}

async function buscaPedidoUsuario (COD_CLIENTE){
    if (!COD_CLIENTE) return { message: 'ID do usuário não fornecido'};

    console.log("Buscando histórico para ID:", COD_CLIENTE);

    const pool = await mssql.connect();

    try{
        
        const query = `
        SELECT
            pc.SUBTOTAL,
            pc.[status],
            pc.QUANTIDADE,
            pc.COD_CESTO,
            c.COD_USUARIO,
            p.NOME,
            p.IMAGEM_URL
        FROM DAROCA.PRODUTO_NO_CESTO pc
        INNER JOIN DAROCA.CESTO c ON pc.COD_CESTO = c.COD_CESTO
        INNER JOIN DAROCA.PRODUTO p ON pc.COD_PRODUTO = p.COD_PRODUTO
        WHERE c.COD_USUARIO = @id_usuario
        AND pc.[status] = 'Concluido'
        ORDER BY c.COD_CESTO DESC
        `; 
        
        const result = await pool.request()
            .input('id_usuario', mssql.Int, COD_CLIENTE) 
            .query(query);

        return result.recordset;

    } catch(error){
        console.error('Erro SQL:', error);
        return { message: 'Erro ao buscar', error: error.message };
    }
}
    
   
        



module.exports = {adicionar,remover,atualizar,buscarprodutos, buscaPedidoUsuario} ;