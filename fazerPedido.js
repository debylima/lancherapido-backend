const { Cardapio, Pedido } = require('./database');

async function processarNovoPedido(nomeCliente, nomeLanche) {
    try {
        // 1. Busca o preço do lanche no cardápio
        const lancheEncontrado = await Cardapio.findOne({ nome: nomeLanche });

        if (!lancheEncontrado) {
            console.log("❌ Lanche não encontrado no cardápio!");
            return;
        }

        // 2. Cria o pedido com os dados reais do banco
        const novoPedido = new Pedido({
            cliente: nomeCliente,
            itens: [lancheEncontrado.nome],
            total: lancheEncontrado.preco
        });

        // 3. Salva no banco de dados
        await novoPedido.save();
        
        console.log(`✅ Pedido de ${nomeCliente} salvo com sucesso!`);
        console.log(`💰 Valor Total: R$ ${lancheEncontrado.preco}`);
        
    } catch (error) {
        console.error("Erro ao processar pedido:", error);
    }
}

// SIMULAÇÃO: O cliente "João" pediu um "X-Burguer"
// (Certifique-se que o nome do lanche é igual ao que você salvou no Compass)
processarNovoPedido("João Silva", "X-Burguer");