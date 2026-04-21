const { Pedido } = require('./database');

async function atualizarStatusPedido(nomeDoCliente, novoStatus) {
    try {
        // Busca o pedido mais recente desse cliente e atualiza
        const pedidoAtualizado = await Pedido.findOneAndUpdate(
            { cliente: nomeDoCliente }, 
            { status: novoStatus },
            { new: true } // Para retornar o pedido já com a mudança
        ).sort({ data: -1 }); // Garante que pega o último pedido feito por ele

        if (!pedidoAtualizado) {
            console.log("❌ Pedido não encontrado!");
            return;
        }

        console.log(`✅ Status de ${nomeDoCliente} atualizado para: ${novoStatus}`);
        console.log(`Detalhes: ${pedidoAtualizado.itens} - Total: R$ ${pedidoAtualizado.total}`);

    } catch (error) {
        console.error("Erro ao atualizar status:", error);
    }
}

// SIMULAÇÃO: O lanche do João ficou pronto!
atualizarStatusPedido("João Silva", "Em Preparo");