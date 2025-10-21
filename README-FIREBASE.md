# Configuração Firebase - BM Estética Automotiva

## 🔥 Passos para Configurar o Firebase

### 1. Console do Firebase
Acesse: https://console.firebase.google.com/project/bmnecocar

### 2. Configurar Autenticação Google

1. No menu lateral, clique em **"Authentication"** (Autenticação)
2. Clique na aba **"Sign-in method"** (Método de login)
3. Clique em **"Google"** e ative
4. Em **"Authorized domains"** (Domínios autorizados), adicione:
   - `localhost`
   - Seu domínio de produção quando fizer deploy

### 3. Configurar Firestore Database

1. No menu lateral, clique em **"Firestore Database"**
2. Se ainda não criou, clique em **"Create database"**
3. Escolha **"Start in production mode"**
4. Escolha a localização: **"southamerica-east1"** (São Paulo)
5. Clique em **"Habilitar"**

### 4. Configurar Regras do Firestore

1. No Firestore, clique na aba **"Regras"** (Rules)
2. Cole o seguinte código e clique em **"Publicar"**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Coleção de clientes
    match /cliente/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Coleção de agendamentos
    match /agendamento/{agendamentoId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (request.auth.uid == resource.data.cliente_uid || 
         request.auth.token.email == 'luancr71996@gmail.com');
    }
    
    // Coleção de serviços
    match /servicos/{servicoId} {
      allow read: if true; // Qualquer um pode ler serviços
      allow write: if request.auth != null && 
        request.auth.token.email == 'luancr71996@gmail.com';
    }
    
    // Coleção de cupons
    match /cupons/{cupomId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        request.auth.token.email == 'luancr71996@gmail.com';
    }
  }
}
```

### 5. Criar Coleções Iniciais

Você pode criar dados iniciais no Firestore:

#### Coleção: `servicos`

Clique em **"Iniciar coleção"** e crie com nome `servicos`. Adicione documentos:

**Documento 1:**
```json
{
  "nome": "Polimento Comercial",
  "categoria": "estetica",
  "descricao": "Polimento básico para revitalizar o brilho da pintura do seu veículo",
  "preco_base": 500,
  "duracao_estimada": 4,
  "ativo": true,
  "destaque": false
}
```

**Documento 2:**
```json
{
  "nome": "Polimento Técnico",
  "categoria": "estetica",
  "descricao": "Polimento profissional avançado com remoção de imperfeições e acabamento premium",
  "preco_base": 1200,
  "duracao_estimada": 8,
  "ativo": true,
  "destaque": true
}
```

**Documento 3:**
```json
{
  "nome": "Vitrificação",
  "categoria": "protecao",
  "descricao": "Proteção cerâmica de alta performance para sua pintura com durabilidade superior",
  "preco_base": 1200,
  "duracao_estimada": 6,
  "ativo": true,
  "destaque": true
}
```

**Documento 4:**
```json
{
  "nome": "Cristalização / Proteção",
  "categoria": "protecao",
  "descricao": "Proteção de pintura com durabilidade de até 8 meses. Modelos disponíveis de 1 a 3 anos",
  "preco_base": 250,
  "duracao_estimada": 3,
  "ativo": true,
  "destaque": false,
  "detalhes": "Duração de até 8 meses. Temos modelos de proteção de 1 ano até 3 anos."
}
```

**Documento 5:**
```json
{
  "nome": "Enceramento Profissional",
  "categoria": "estetica",
  "descricao": "Aplicação profissional de cera premium para brilho intenso e proteção",
  "preco_base": 250,
  "duracao_estimada": 2,
  "ativo": true,
  "destaque": false
}
```

### 6. Testar a Aplicação

1. Acesse `http://localhost:5173`
2. Clique em **"Faça Login"**
3. Escolha sua conta Google
4. Se tudo estiver configurado corretamente, você será logado!

### 7. Verificar Admin

- Se você fizer login com `luancr71996@gmail.com`, terá acesso ao painel admin
- Outras contas terão acesso apenas como clientes

## ⚠️ Problemas Comuns

### Erro: "Missing or insufficient permissions"
- **Solução**: Verifique se as regras do Firestore estão configuradas corretamente (passo 4)

### Erro: "Cross-Origin-Opener-Policy"
- **Solução**: Isso é normal, é apenas um aviso do popup do Google

### Erro: "Unauthorized domain"
- **Solução**: Adicione `localhost` nos domínios autorizados no Authentication (passo 2)

## 📊 Estrutura do Firestore

```
firestore
├── cliente
│   └── {uid}
│       ├── email
│       ├── full_name
│       ├── foto_perfil
│       ├── isAdmin
│       ├── pontos_fidelidade
│       ├── desconto_disponivel
│       ├── telefone
│       ├── endereco
│       ├── cidade
│       ├── estado
│       ├── codigo_indicacao
│       ├── lgpd_consentimento
│       └── created_at
├── agendamento
│   └── {id}
│       ├── cliente_uid
│       ├── cliente_email
│       ├── cliente_nome
│       ├── servicos_ids
│       ├── servicos
│       ├── veiculo_modelo
│       ├── veiculo_placa
│       ├── veiculo_cor
│       ├── data
│       ├── data_formatada
│       ├── horario
│       ├── observacoes
│       ├── valor_total
│       ├── desconto_aplicado
│       ├── valor_final
│       ├── status
│       ├── created_at
│       └── updated_at
├── servicos
│   └── {id}
│       ├── nome
│       ├── categoria
│       ├── descricao
│       ├── preco_base
│       ├── duracao_estimada
│       ├── ativo
│       ├── destaque
│       └── detalhes
└── cupons
    └── {id}
        ├── codigo
        ├── desconto
        ├── tipo
        ├── ativo
        └── created_at
```

## 🚀 Próximos Passos

Após configurar o Firebase:
1. Teste o login
2. Crie alguns agendamentos
3. Acesse o painel admin (com luancr71996@gmail.com)
4. Gerencie clientes e cupons

---

**Desenvolvido por Cursor AI** 🤖

