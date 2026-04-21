const { Pedido } = require('./database');
const mongoose = require('mongoose');

async function gerarRelatorioFinanceiro() {
    try {
        // 1. Busca todos os pedidos do banco
        const todosOsPedidos = await Pedido.find({});

        if (todosOsPedidos.length === 0) {
            console.log("📝 Nenhum pedido encontrado no sistema.");
            return;
        }

        // 2. Calcula o total faturado usando a função reduce (muito comum em ADS!)
        const faturamentoTotal = todosOsPedidos.reduce((soma, pedido) => soma + pedido.total, 0);

        console.log("=== RELATÓRIO DA LANCHERIA ===");
        console.table(todosOsPedidos.map(p => ({
            Cliente: p.cliente,
            Lanche: p.itens.join(', '),
            Total: `R$ ${p.total}`,
            Status: p.status
        })));

        console.log(`\n💰 FATURAMENTO TOTAL: R$ ${faturamentoTotal.toFixed(2)}`);
        console.log("==============================");

    } catch (error) {
        console.error("Erro ao gerar relatório:", error);
    } finally {
        // Fecha a conexão para não travar o terminal!
        mongoose.connection.close();
    }
}

gerarRelatorioFinanceiro();