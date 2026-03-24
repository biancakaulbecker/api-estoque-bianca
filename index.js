const express = require('express');
const app = express();
const produtosRoutes = require('./routes/produtos');

// Middleware para permitir que o Express entenda JSON no corpo (body) das requisições [cite: 11]
app.use(express.json());

// Definindo que todas as rotas de produtos começarão com /produtos [cite: 9]
app.use('/produtos', produtosRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});