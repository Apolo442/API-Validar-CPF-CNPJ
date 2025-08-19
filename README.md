# 📄 Validador CPF & CNPJ — Com Banco de Dados

API simples em Node.js usando Fastify para validação de documentos brasileiros (CPF e CNPJ), com persistência opcional em banco de dados PostgreSQL.

---

## Instalação rápida

```bash
npm init -y
npm i fastify
npm i -D nodemon
```

### Adicione ao package.json
```bash
"type": "module",
"scripts": {
  "dev": "nodemon --watch src --exec node src/index.js"
}
```
### Endpoints disponíveis
- POST /validate/cpf<br>
Valida CPF enviado no corpo da requisição.
- POST /validate/cnpj<br>
Valida CNPJ enviado no corpo da requisição.

### Lógica de validação
- Remove caracteres não numéricos
- Verifica tamanho e repetição de números
- Calcula dígitos verificadores
- Retorna valid, normalized e issues
