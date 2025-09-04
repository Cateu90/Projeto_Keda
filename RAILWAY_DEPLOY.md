# 🚀 Deploy no Railway

## 📋 Pré-requisitos
1. Conta no [Railway](https://railway.app)
2. Git configurado
3. Projeto no GitHub

## 🔧 Passos para Deploy

### 1. Preparar o Repositório
```bash
git add .
git commit -m "Preparar para deploy no Railway"
git push origin main
```

### 2. Conectar ao Railway
1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub
3. Clique em "New Project"
4. Selecione "Deploy from GitHub repo"
5. Escolha seu repositório

### 3. Configurar Banco de Dados
1. No dashboard do Railway, clique em "New"
2. Selecione "Database" → "MySQL"
3. Railway criará automaticamente as variáveis:
   - `DATABASE_URL` (já configurada no código)
4. **IMPORTANTE:** Certifique-se de que o MySQL está ativo antes do deploy

### 4. Configurar Variáveis de Ambiente
No dashboard do projeto, vá em "Variables" e adicione:
```
PORT=8000
```

### 5. Deploy Automático
- O Railway detectará automaticamente o `Procfile`
- Fará o build usando `requirements.txt`
- Iniciará o servidor com `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### 6. Inicialização Automática
O script `startup.py` será executado automaticamente no deploy e criará:
- ✅ Todas as tabelas do banco
- ✅ Usuário administrador `kedamaster` / `keda@123`

**Se houver problemas, execute manualmente:**
```bash
railway run python startup.py
```

## 🔑 Credenciais de Acesso
- **URL:** `https://seu-projeto.railway.app`
- **Admin:** `kedamaster` / `keda@123`

## 📱 Atualizar React Native
No arquivo `projeto-keda-mobile/App.js`, altere a URL:
```javascript
source={{ uri: 'https://seu-projeto.railway.app' }}
```

## 🛠️ Comandos Úteis
```bash
# Ver logs
railway logs

# Conectar ao banco
railway connect mysql

# Executar comandos Python
railway run python create_tables.py
```

## 🔍 Troubleshooting

### Erro: "Can't connect to MySQL server on 'localhost'"
**Causa:** O Railway não está usando a `DATABASE_URL` corretamente.

**Solução:**
1. Verifique se o MySQL está ativo no Railway
2. Confirme se a variável `DATABASE_URL` está definida
3. Verifique os logs: `railway logs`
4. Execute manualmente: `railway run python startup.py`

### Outros Problemas:
- **Erro de importação:** Verifique se está executando como módulo
- **Erro de porta:** Railway define automaticamente a variável `PORT`
- **Erro de build:** Verifique se todas as dependências estão no `requirements.txt`
