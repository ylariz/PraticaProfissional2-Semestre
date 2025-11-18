const { mssql, stringSQL } = require('../Config/db');



async function inserirCestoCheio(cestoData) {
    const { codUsuario, frequencia, total } = cestoData;
    const pool = await mssql.connect(stringSQL);

    // Verifica se o usuário existe
    const userExists = await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .query(`SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE ID_CLIENTE = @codUsuario`);
    if (userExists.recordset[0].total === 0) {
        throw new Error(`Usuário ${codUsuario} não existe`);
    }
    // Verifica se o cesto já existe para o usuário
    const cestoExists = await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .query(`SELECT COUNT(*) AS total FROM DAROCA.CESTO WHERE COD_USUARIO = @codUsuario`);
    if (cestoExists.recordset[0].total > 0) {
        throw new Error('Usuário já possui um cesto');
    }
    // Insere o cesto
    await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .input('frequencia', mssql.VarChar, frequencia)
        .input('total', mssql.Float, total)
        .query(`
            INSERT INTO DAROCA.CESTO (COD_USUARIO, FREQUENCIA, TOTAL)
            VALUES (@codUsuario, @frequencia, @total)
        `);
    return { message: 'Cesto cadastrado com sucesso!' };




}

async function inserirCestoVazio(codUsuario, frequencia) {
    if (!codUsuario) {
        throw new Error('codUsuario é obrigatório');
    }
    if(!frequencia){
        frequencia = 'SEMANAL';
    }

    const pool = await mssql.connect(stringSQL);

    try {
        const isNumeric = typeof codUsuario === 'number' || (/^\d+$/.test(String(codUsuario)));
        let userCheckQuery, userParamName, userParamType, userParamValue;

        if (isNumeric && String(codUsuario).length <= 10) {
            // trata como ID inteiro (INT)
            userCheckQuery = `SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE ID_CLIENTE = @codUsuario`;
            userParamName = 'codUsuario';
            userParamType = mssql.Int;
            userParamValue = parseInt(codUsuario, 10);
        } else if (isNumeric && String(codUsuario).length <= 19) {
            // trata como BIGINT (se ID for muito grande)
            userCheckQuery = `SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE ID_CLIENTE = @codUsuario`;
            userParamName = 'codUsuario';
            userParamType = mssql.BigInt;
            userParamValue = String(codUsuario); // mssql.BigInt aceita string
        } else {
            // trata como CPF (string)
            userCheckQuery = `SELECT COUNT(*) AS total FROM DAROCA.USUARIO WHERE CPF = @cpf`;
            userParamName = 'cpf';
            userParamType = mssql.VarChar;
            userParamValue = String(codUsuario);
        }

        const userExistsReq = pool.request().input(userParamName, userParamType, userParamValue);
        const userExists = await userExistsReq.query(userCheckQuery);

        if (userExists.recordset[0].total === 0) {
            throw new Error(`Usuário ${codUsuario} não existe`);
        }

        // Ajusta query de existência do cesto usando o mesmo tipo/coluna
        let cestoExistsQuery, cestoReq;
        if (userParamName === 'codUsuario') {
            cestoExistsQuery = `SELECT COUNT(*) AS total FROM DAROCA.CESTO WHERE COD_USUARIO = @codUsuario`;
            cestoReq = pool.request().input('codUsuario', userParamType, userParamValue);
        } else {
            cestoExistsQuery = `SELECT COUNT(*) AS total FROM DAROCA.CESTO c JOIN DAROCA.USUARIO u ON c.COD_USUARIO = u.ID_CLIENTE WHERE u.CPF = @cpf`;
            cestoReq = pool.request().input('cpf', userParamType, userParamValue);
        }

        const cestoExists = await cestoReq.query(cestoExistsQuery);

        if (cestoExists.recordset[0].total > 0) {
            throw new Error('Usuário já possui um cesto');
        }

        // Inserção: se estamos usando CPF, precisamos obter o ID_CLIENTE para inserir COD_USUARIO corretamente
        let codUsuarioParaInserir = userParamValue;
        if (userParamName === 'cpf') {
            const sel = await pool.request().input('cpf', mssql.VarChar, userParamValue)
                .query('SELECT ID_CLIENTE FROM DAROCA.USUARIO WHERE CPF = @cpf');
            if (!sel.recordset[0]) throw new Error('Não foi possível obter ID do usuário pelo CPF');
            codUsuarioParaInserir = sel.recordset[0].ID_CLIENTE;
        }

        // Insere o cesto usando o ID numérico
        const result = await pool.request()
            .input('codUsuario', mssql.Int, parseInt(codUsuarioParaInserir, 10))
            .input('frequencia', mssql.VarChar, frequencia)
            .query(`
                INSERT INTO DAROCA.CESTO (COD_USUARIO, FREQUENCIA, TOTAL)
                VALUES (@codUsuario, @frequencia, 0.0)
            `);

        const userId = result.recordset.insertId;
        linkarUsuario(userId,codUsuario);
        return { message: 'Cesto instanciado com sucesso!' };
    } catch (error) {
        throw error;
    } finally {
        await pool.close();
    }
}




async function linkarUsuario(codCesto, codUsuario) {
    if(codCesto === undefined || codCesto === null){
        throw new Error('codCesto é obrigatório');
    }
    if(codUsuario === undefined || codUsuario === null){
        throw new Error('codUsuario é obrigatório');
    }
    const pool = await mssql.connect(stringSQL);

    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .input('codUsuario', mssql.Int, codUsuario)
        .query(`UPDATE DAROCA.USUARIO SET COD_CESTO = @codCesto WHERE @codUsuario = ID_CLIENTE`);

    if(result.rowsAffected[0] === 0){
        throw new Error('Nenhum usuário foi atualizado. Verifique os códigos fornecidos.');
    }
    return { message: 'Cesto vinculado ao usuário com sucesso!' };
}





async function listarCestos() {
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request().query("SELECT * FROM DAROCA.CESTO");
    return result.recordset;
}

async function buscarPorCod(codUsuario) {
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('codUsuario', mssql.Int, codUsuario)
        .query("SELECT * FROM DAROCA.CESTO WHERE COD_USUARIO = @codUsuario");

    return result.recordset[0];
}

async function buscar(codCesto) {
    const pool = await mssql.connect(stringSQL);
    console.log('Executando query para codCesto:', codCesto);
    
    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .query("SELECT * FROM DAROCA.CESTO WHERE COD_CESTO = @codCesto");
    
    console.log('Resultado da query:', result.recordset);
    return result.recordset[0];
}

async function excluirCesto(codCesto) {
    if (!codCesto && codCesto !== 0) throw new Error('codCesto é obrigatório');
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .query("DELETE FROM DAROCA.CESTO WHERE COD_CESTO = @codCesto");

    return result.rowsAffected[0]; // número de linhas afetadas
}

async function atualizarCesto(codCesto, dadosAtualizados) {
    const { frequencia, total } = dadosAtualizados;
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .input('frequencia', mssql.VarChar, frequencia)
        .input('total', mssql.Float, total)
        .query(`
            UPDATE DAROCA.CESTO
            SET FREQUENCIA = @frequencia,
                TOTAL = @total
            WHERE COD_CESTO = @codCesto
        `);
    return result.rowsAffected[0];
}



async function produtosNoCesto(codCesto) {
    const pool = await mssql.connect(stringSQL);
    const result = await pool.request()
        .input('codCesto', mssql.Int, codCesto)
        .query(`
            SELECT * FROM DAROCA.PRODUTO_NO_CESTO WHERE COD_CESTO = @codCesto;
        `);
    return result.recordset;
}


module.exports = {
    inserirCestoVazio,
    inserirCestoCheio,
    listarCestos,
    buscarPorCod,
    buscar,
    excluirCesto,
    atualizarCesto,
    produtosNoCesto
};