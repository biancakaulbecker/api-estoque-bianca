const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/produtos.json');

// Função para ler o arquivo JSON [cite: 29]
function lerProdutos() {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

// Função para salvar no arquivo JSON [cite: 29, 30]
function salvarProdutos(produtos) {
  fs.writeFileSync(filePath, JSON.stringify(produtos, null, 2));
}

router.get('/', (req, res) => {
    const produtos = lerProdutos();
    res.json(produtos);
  });

router.post('/', (req, res) => {
    const produtos = lerProdutos();
    const { nome, preco, descricao, quantidade, categoria } = req.body;
  
    // Validações obrigatórias [cite: 17, 19]
    if (!nome || preco == null) {
      return res.status(400).json({ erro: "Nome e preço são obrigatórios" });
    }
    if (preco <= 0 || quantidade < 0) {
      return res.status(400).json({ erro: "Valores inválidos para preço ou quantidade" });
    }
  
    const novoId = produtos.length > 0 ? produtos[produtos.length - 1].id + 1 : 1; [cite = 11, 18]
    const novoProduto = { id: novoId, nome, preco, descricao, quantidade, categoria };
  
    produtos.push(novoProduto);
    salvarProdutos(produtos);
    res.status(201).json(novoProduto);
  });

router.put('/:id', (req, res) => {
    const produtos = lerProdutos();
    const id = parseInt(req.params.id);
    const index = produtos.findIndex(p => p.id === id);
  
    if (index === -1) {
      return res.status(404).json({ erro: "Produto não encontrado" }); [cite = 13, 15]
    }
  
    produtos[index] = { ...produtos[index], ...req.body };
    salvarProdutos(produtos);
    res.json(produtos[index]);
  });

router.delete('/:id', (req, res) => {
    let produtos = lerProdutos();
    const id = parseInt(req.params.id);
    const existe = produtos.find(p => p.id === id);
  
    if (!existe) {
      return res.status(404).json({ erro: "Produto não encontrado" }); [cite = 16]
    }
  
    produtos = produtos.filter(p => p.id !== id);
    salvarProdutos(produtos);
    res.json({ mensagem: "Produto removido com sucesso" });
  });
  
  module.exports = router;

  