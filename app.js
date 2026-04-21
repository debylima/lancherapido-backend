const { Cardapio, Pedido } = require('./database');
const mongoose = require('mongoose');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function menu() {
    console.log(`
    === SISTEMA LANCHE RÁPIDO ===
    1. Ver Cardápio
    2. Novo Pedido
    3. Ver Pedidos (Relatório)
    4. Atualizar Status de Pedido
    5. Sair
    `);

    rl.question('Escolha uma opção: ', async (opcao) => {
        switch (opcao) {
            case '1':
                const lanches = await Cardapio.find();
                console.table(lanches.map(l => ({ Nome: l.nome, Preço: l.preco, Disponível: l.disponivel ? '✅' : '❌' })));
                menu();
                break;

            case '2':
                rl.question('Nome do Cliente: ', (cliente) => {
                    rl.question('Nome do Lanche: ', async (lancheNome) => {
                        const lanche = await Cardapio.findOne({ nome: lancheNome, disponivel: true });
                        if (lanche) {
                            await new Pedido({ cliente, itens: [lanche.nome], total: lanche.preco }).save();
                            console.log('✅ Pedido realizado!');
                        } else {
                            console.log('❌ Lanche não encontrado ou indisponível.');
                        }
                        menu();
                    });
                });
                break;

            case '3':
                const pedidos = await Pedido.find();
                console.table(pedidos.map(p => ({ Cliente: p.cliente, Total: p.total, Status: p.status })));
                menu();
                break;

            case '4':
                rl.question('Nome do Cliente: ', (cliente) => {
                    rl.question('Novo Status (Ex: Pronto): ', async (status) => {
                        await Pedido.findOneAndUpdate({ cliente }, { status });
                        console.log('✅ Status atualizado!');
                        menu();
                    });
                });
                break;

            case '5':
                console.log('Encerrando sistema...');
                mongoose.connection.close();
                rl.close();
                break;

            default:
                console.log('Opção inválida.');
                menu();
        }
    });
}

menu();