# 🔍 DEBUG - Agendamento não aparece no Perfil

## ⚠️ Problema
- Cliente faz agendamento ✅
- Salva no Firestore ✅
- Mas NÃO aparece em "Meu Perfil" > "Agendamentos" ❌

---

## 🛠️ O que foi feito

### 1. Removido orderBy que causa erro de índice
**Antes:**
```javascript
query(
  collection(db, 'agendamento'), 
  where('cliente_uid', '==', userId),
  orderBy('created_at', 'desc')  // ❌ Precisa de índice composto
);
```

**Depois:**
```javascript
query(
  collection(db, 'agendamento'), 
  where('cliente_uid', '==', userId)
  // Ordenação feita manualmente em memória ✅
);
```

### 2. Adicionados Logs Detalhados
Agora o sistema mostra no console:
- ✅ Quantos agendamentos foram encontrados
- ✅ Dados de cada agendamento
- ✅ Para qual lista foi adicionado (Agendamentos ou Histórico)
- ✅ Possíveis erros

---

## 🧪 TESTE AGORA

### Passo 1: Abrir Console do Navegador

1. Acesse: `http://localhost:5174`
2. Pressione **F12** (abre DevTools)
3. Clique na aba **Console**
4. **Deixe o console aberto!**

### Passo 2: Fazer Login

1. Faça login como cliente
2. **IMPORTANTE:** Veja no console qual é o **UID** do usuário
   - Procure por: `🔍 Perfil: Buscando dados para usuário: XXXXXX`
   - Anote esse UID!

### Passo 3: Ir ao Perfil

1. Clique em "Meu Perfil"
2. **OLHE O CONSOLE!**
3. Você verá mensagens como:

```
🔍 Perfil: Buscando dados para usuário: abc123xyz
✅ Perfil: Dados do cliente carregados
🔍 Perfil: Buscando agendamentos...
✅ Encontrados 1 agendamentos para o usuário abc123xyz
📋 Perfil: Resultado da busca: { success: true, data: [...] }
✅ Perfil: 1 agendamentos encontrados
📅 Agendamento 1: {
  id: "agend123",
  data: "2025-10-25T14:00:00.000Z",
  data_formatada: "25/10/2025",
  horario: "14:00",
  status: "pendente",
  veiculo: "Honda Civic 2020"
}
  ➡️ Adicionado aos agendamentos (status: pendente)
📊 Total: 1 agendamentos ativos, 0 no histórico
```

### Passo 4: Analisar os Logs

#### ✅ Cenário 1: Encontrou agendamentos
Se você vê:
```
✅ Encontrados 1 agendamentos para o usuário abc123xyz
```

**Mas ainda não aparece na tela:**
- O problema é na renderização (UI)
- Me mande um print dos logs
- Me mande um print da tela

#### ❌ Cenário 2: NÃO encontrou agendamentos
Se você vê:
```
✅ Encontrados 0 agendamentos para o usuário abc123xyz
```

**O problema é:**
- O `cliente_uid` salvo no agendamento está diferente
- Vamos verificar no Firestore

#### 🔥 Cenário 3: Erro no Firestore
Se você vê:
```
❌ Erro ao buscar agendamentos do usuário: ...
```

**O problema é:**
- Erro de permissão no Firestore
- Erro de índice
- Me mande a mensagem de erro completa

---

## 🔍 Verificar no Firestore

### Passo 1: Abrir Firestore
1. Vá em: https://console.firebase.google.com/
2. Selecione seu projeto
3. Clique em "Firestore Database"

### Passo 2: Ver Agendamentos
1. Clique na collection `agendamento`
2. Veja o último agendamento criado
3. **VERIFIQUE:**

```
✅ Campos que DEVEM existir:
   - cliente_uid: "abc123xyz"      ← DEVE SER IGUAL ao UID do usuário
   - cliente_email: "email@test.com"
   - cliente_nome: "Nome Cliente"
   - data: "2025-10-25T14:00:00.000Z"
   - data_formatada: "25/10/2025"
   - horario: "14:00"
   - status: "pendente"
   - veiculo_modelo: "Honda Civic"
   - servicos: [...]
   - valor_total: 150
   - created_at: Timestamp
```

### Passo 3: Comparar UIDs
**IMPORTANTE:**

No console você viu:
```
🔍 Perfil: Buscando dados para usuário: abc123xyz
```

No Firestore você vê:
```
cliente_uid: "abc123xyz"  ← DEVE SER IGUAL!
```

**Se forem DIFERENTES:**
- Esse é o problema!
- O agendamento está sendo salvo com UID errado
- Vou corrigir

**Se forem IGUAIS:**
- O problema é outro
- Me mande os logs do console

---

## 📸 Me envie:

1. **Print do Console** completo (com todos os logs)
2. **Print da tela** do Perfil (aba Agendamentos)
3. **Print do Firestore** mostrando:
   - O agendamento criado
   - O campo `cliente_uid`
4. **Responda:**
   - Quantos agendamentos foram encontrados? (veja no console)
   - O UID no console é igual ao cliente_uid no Firestore?

---

## 🎯 Possíveis Causas

### 1. UID Diferente (Mais Comum)
**Problema:** 
- Agendamento salvo com um UID
- Usuário logado tem outro UID

**Solução:**
- Verificar de onde vem o UID no formulário
- Garantir que usa `user.uid` correto

### 2. Erro de Índice Firestore
**Problema:**
- Firestore precisa de índice para `where + orderBy`

**Solução:**
- ✅ JÁ CORRIGIDO! Removi o orderBy

### 3. Permissões Firestore
**Problema:**
- Usuário não tem permissão para ler seus agendamentos

**Solução:**
- Verificar rules do Firestore

### 4. Campo cliente_uid não existe
**Problema:**
- Agendamento foi salvo sem o campo `cliente_uid`

**Solução:**
- Verificar formulário de agendamento

---

## 🔧 Próximos Passos

1. **FAÇA O TESTE** descrito acima
2. **OLHE O CONSOLE** (F12)
3. **ME ENVIE:**
   - Logs do console
   - Print da tela
   - Print do Firestore
4. Com essas informações, vou identificar o problema exato!

---

## 💡 Dica Rápida

No console, procure por estas linhas importantes:

```javascript
// Quantos agendamentos encontrou?
"✅ Encontrados X agendamentos para o usuário..."

// Qual o UID do usuário?
"🔍 Perfil: Buscando dados para usuário: XXXXX"

// Os agendamentos foram processados?
"📊 Total: X agendamentos ativos, X no histórico"
```

Se `X = 0`, o problema é que não está encontrando no Firestore.
Se `X > 0`, o problema é na renderização da tela.

---

**🔍 Vamos descobrir juntos o que está acontecendo!**


