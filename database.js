const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/LancheRapidoDB')
  .then(() => console.log('✅ Conectado ao Banco da Lancheria!'))
  .catch(err => console.error('❌ Erro:', err));

// Esquema do Item do Cardápio (para busca)
const Cardapio = mongoose.model('Cardapio', new mongoose.Schema({
    nome: String,
    preco: Number
}), 'cardapio');

// Esquema do Pedido (para salvar a venda)
const Pedido = mongoose.model('Pedido', new mongoose.Schema({
    cliente: String,
    itens: [String],
    total: Number,
    status: { type: String, default: 'Pendente' },
    data: { type: Date, default: Date.now }
}), 'pedidos');

// Exportamos os dois para usar no app
module.exports = { Cardapio, Pedido };