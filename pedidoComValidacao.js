const { Cardapio, Pedido } = require('./database');
const mongoose = require('mongoose');

async function fazerPedidoValidado(nomeCliente, nomeLanche) {
    try {
        // 1. Busca o lanche e verifica se ele existe E se está disponível
        const lanche = await Cardapio.findOne({ nome: nomeLanche });

        if (!lanche) {
            console.log("❌ Erro: Esse lanche não existe no cardápio.");
            return;
        }

        if (lanche.disponivel === false) {
            console.log(`🚫 Ops! O "${nomeLanche}" está temporariamente indisponível.`);
            return;
        }

        // 2. Se passou na validação, cria o pedido
        const novoPedido = new Pedido({
            cliente: nomeCliente,
            itens: [lanche.nome],
            total: lanche.preco
        });

        await novoPedido.save();
        console.log(`✅ Pedido de ${nomeCliente} realizado! (Lanche estava disponível)`);

    } catch (error) {
        console.error("Erro no processamento:", error);
    } finally {
        mongoose.connection.close();
    }
}

// TESTE: Tente pedir algo que você sabe que está no banco
fazerPedidoValidado("Ana Souza", "X-Burguer");