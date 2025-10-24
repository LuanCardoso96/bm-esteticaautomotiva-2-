# 🔧 Correção do Redirect URI do Google Login

## ✅ Problema Identificado e Corrigido

**Problema:** O `redirect_uri` do Google estava indo para `https://bmnecocar.firebaseapp.com/__/auth/handler` em vez de `https://bmnecocar.com/__/auth/handler`, causando problemas de cross-site no mobile.

**Solução Aplicada:** Alterado o `authDomain` no Firebase config para usar seu domínio personalizado.

## 📝 Mudanças Implementadas

### 1. Firebase Config Atualizado
```javascript
// src/firebase/config.js
const firebaseConfig = {
  // ... outras configurações
  authDomain: "bmnecocar.com", // ✅ CORRIGIDO
  // ... resto da config
};
```

### 2. Configurações Já Corretas (Verificadas)
- ✅ `firebase.json` com SPA rewrite configurado
- ✅ Auth com persistência completa para mobile/PWA
- ✅ Fallback de persistência implementado

## 🚀 Próximos Passos Obrigatórios

### 1. Conectar Domínio no Firebase Hosting
1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Vá em **Hosting** → **Conectar domínio**
3. Adicione `bmnecocar.com` (ou `www.bmnecocar.com`)
4. Configure os registros DNS sugeridos

### 2. Deploy da Aplicação
```bash
firebase deploy
```

### 3. Verificação do Redirect URI
Após o deploy, teste o login no mobile e verifique se a URL do Google mostra:
```
redirect_uri=https://bmnecocar.com/__/auth/handler
```

## 🔍 Como Testar a Correção

### 1. Teste no Mobile
1. Acesse `https://bmnecocar.com` no celular
2. Tente fazer login com Google
3. Observe a URL de redirecionamento do Google
4. Verifique se volta para o app com sucesso

### 2. Console Logs Esperados
```javascript
✅ Redirect OK: usuario@gmail.com
🔗 Auth State: Logado: usuario@gmail.com
```

### 3. Se Ainda Não Funcionar
- Verifique se o domínio está conectado no Firebase Hosting
- Confirme se os registros DNS estão corretos
- Teste temporariamente com `bmnecocar.web.app` (Caminho B)

## ⚠️ Importante

- **NÃO** teste com `bmnecocar.firebaseapp.com` - isso vai quebrar novamente
- O endpoint `/__/auth/handler` só existe em domínios servidos pelo Firebase Hosting
- Certifique-se de que `bmnecocar.com` está conectado ao Firebase Hosting

## 🎯 Resultado Esperado

Com essa correção:
- ✅ O handler roda no mesmo domínio do app
- ✅ O storage não é bloqueado no mobile
- ✅ O `getRedirectResult` traz o usuário normalmente
- ✅ Login funciona em iOS e Android

---

**Status:** ✅ Configuração corrigida - Aguardando deploy e conexão do domínio
