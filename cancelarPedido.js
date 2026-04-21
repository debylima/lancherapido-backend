const { Pedido } = require('./database');
const mongoose = require('mongoose');

async function cancelarPedido(nomeDoCliente) {
    try {
        // O comando findOneAndDelete busca e remove o primeiro que encontrar com esse nome
        const pedidoRemovido = await Pedido.findOneAndDelete({ cliente: nomeDoCliente });

        if (!pedidoRemovido) {
            console.log(`⚠️ Nenhum pedido encontrado para o nome: ${nomeDoCliente}`);
            return;
        }

        console.log(`✅ Pedido de "${nomeDoCliente}" foi CANCELADO e removido do banco.`);
        console.log(`Detalhes do lanche removido: ${pedidoRemovido.itens}`);

    } catch (error) {
        console.error("Erro ao cancelar pedido:", error);
    } finally {
        // Fecha a conexão para liberar o seu terminal
        mongoose.connection.close();
    }
}

// SIMULAÇÃO: Vamos cancelar o pedido do "João Silva"
cancelarPedido("João Silva");