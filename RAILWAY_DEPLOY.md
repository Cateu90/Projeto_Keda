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

### 4. Configurar Variáveis de Ambiente
No dashboard do projeto, vá em "Variables" e adicione:
```
PORT=8000
```

### 5. Deploy Automático
- O Railway detectará automaticamente o `Procfile`
- Fará o build usando `requirements.txt`
- Iniciará o servidor com `uvicorn app.main:app --host 0.0.0.0 --port $PORT`

### 6. Criar Tabelas e Usuário Admin
Após o deploy, execute no terminal do Railway:
```bash
python create_tables.py
python create_admin.py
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
- **Erro de importação:** Verifique se está executando como módulo
- **Erro de banco:** Confirme se o MySQL está ativo no Railway
- **Erro de porta:** Railway define automaticamente a variável `PORT`
