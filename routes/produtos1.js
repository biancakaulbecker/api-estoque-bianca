const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// Caminho para o arquivo de dados
const filePath = path.join(__dirname, '../data/produtos.json');

// Função para ler o arquivo JSON [cite: 59, 100]
function lerProdutos() {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

// Função para salvar no arquivo JSON [cite: 59, 100]
function salvarProdutos(produtos) {
  fs.writeFileSync(filePath, JSON.stringify(produtos, null, 2));
}

// GET /produtos - Listar todos [cite: 25]
router.get('/', (req, res) => {
  const produtos = lerProdutos();
  res.json(produtos);
});

// POST /produtos - Cadastrar novo [cite: 25, 31]
router.post('/', (req, res) => {
  const produtos = lerProdutos();
  const { nome, preco, descricao, quantidade, categoria } = req.body;

  // Validações obrigatórias [cite: 46, 48, 49]
  if (!nome || preco == null) {
    return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
  }
  if (preco <= 0 || quantidade < 0) {
    return res.status(400).json({ erro: "Valores inválidos para preço ou quantidade" });
  }

  // Gerar ID automaticamente [cite: 31, 51]
  const novoId = produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1;
  
  const novoProduto = { id: novoId, nome, preco, descricao, quantidade, categoria };

  produtos.push(novoProduto);
  salvarProdutos(produtos);
  res.status(201).json(novoProduto);
});

// PUT /produtos/:id - Atualizar [cite: 25, 33]
router.put('/:id', (req, res) => {
  const produtos = lerProdutos();
  const id = parseInt(req.params.id);
  const index = produtos.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Produto não encontrado" }); // [cite: 53]
  }

  produtos[index] = { ...produtos[index], ...req.body };
  salvarProdutos(produtos);
  res.json(produtos[index]);
});

// DELETE /produtos/:id - Remover [cite: 25, 40]
router.delete('/:id', (req, res) => {
  let produtos = lerProdutos();
  const id = parseInt(req.params.id);
  const existe = produtos.find(p => p.id === id);

  if (!existe) {
    return res.status(404).json({ erro: "Produto não encontrado" }); // [cite: 53]
  }

  produtos = produtos.filter(p => p.id !== id);
  salvarProdutos(produtos);
  res.json({ mensagem: "Produto removido com sucesso" });
});

module.exports = router;