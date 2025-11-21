const contatoModel = require('../Models/contato');

async function enviarMensagem(req, res) {
    const { id, username, email, MENSAGEM } = req.body;
    try {
        await contatoModel.salvarMensagem({ id, username, email, MENSAGEM });
        return res.status(201).json({ mensagem: "Mensagem enviada com sucesso!" });
    } catch (err) {
        console.error("Erro no Controller de Contato:", err);
        return res.status(500).json({ mensagem: "Erro interno do servidor ao enviar mensagem." });
    }
}

module.exports = {
    enviarMensagem
};