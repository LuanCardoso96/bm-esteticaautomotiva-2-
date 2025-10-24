# 🔧 CONFIGURAÇÃO DO FIREBASE PARA GOOGLE LOGIN

## 🚨 **PROBLEMA IDENTIFICADO**

O Google Login não funciona porque os **domínios autorizados** não estão configurados corretamente no Firebase Console.

## 📋 **CONFIGURAÇÃO NECESSÁRIA**

### **1. Acesse o Firebase Console**
1. Vá para: https://console.firebase.google.com/
2. Selecione seu projeto: **bmnecocar**

### **2. Configure Authentication**
1. **Clique em "Authentication"** no menu lateral
2. **Clique na aba "Sign-in method"**
3. **Clique em "Google"** (deve estar habilitado)

### **3. Configure Domínios Autorizados**
1. **Clique em "Authorized domains"**
2. **Adicione os seguintes domínios:**

#### **Domínios para Adicionar:**
```
localhost
127.0.0.1
[SEU_DOMINIO_DE_PRODUCAO]
```

#### **Exemplo de domínios comuns:**
```
localhost
127.0.0.1
bmnecocar.web.app
bmnecocar.firebaseapp.com
[seu-dominio.com]
[seu-dominio.netlify.app]
[seu-dominio.vercel.app]
```

### **4. Configure OAuth Redirect URIs**
1. **Vá para Google Cloud Console**: https://console.cloud.google.com/
2. **Selecione o projeto**: bmnecocar
3. **Vá para "APIs & Services" > "Credentials"**
4. **Clique no OAuth 2.0 Client ID**
5. **Adicione as URIs de redirecionamento:**

#### **URIs para Adicionar:**
```
http://localhost:5173/__/auth/handler
https://[SEU_DOMINIO]/__/auth/handler
https://bmnecocar.web.app/__/auth/handler
https://bmnecocar.firebaseapp.com/__/auth/handler
```

---

## 🔍 **COMO IDENTIFICAR SEU DOMÍNIO**

### **Para Desenvolvimento Local:**
```
localhost
127.0.0.1
```

### **Para Produção:**
Verifique onde você está hospedando:
- **Firebase Hosting**: `bmnecocar.web.app`
- **Netlify**: `[seu-projeto].netlify.app`
- **Vercel**: `[seu-projeto].vercel.app`
- **Domínio próprio**: `[seu-dominio].com`

---

## 📱 **CONFIGURAÇÃO ESPECÍFICA PARA PWA**

### **1. Adicione Domínios do PWA:**
```
localhost
127.0.0.1
[SEU_DOMINIO_DE_PRODUCAO]
```

### **2. Configure para Mobile:**
- **Android**: Adicione o domínio onde o PWA está hospedado
- **iOS**: Adicione o domínio onde o PWA está hospedado

---

## ✅ **PASSOS PARA CORRIGIR**

### **1. Firebase Console:**
1. **Authentication** > **Sign-in method** > **Google**
2. **Authorized domains** > **Add domain**
3. **Adicione**: `localhost`, `127.0.0.1`, `[seu-dominio]`

### **2. Google Cloud Console:**
1. **APIs & Services** > **Credentials**
2. **OAuth 2.0 Client ID**
3. **Authorized redirect URIs** > **Add URI**
4. **Adicione**: `https://[seu-dominio]/__/auth/handler`

### **3. Teste a Configuração:**
1. **Salve as configurações**
2. **Aguarde alguns minutos** para propagação
3. **Teste o Google Login** no PWA

---

## 🧪 **TESTE APÓS CONFIGURAÇÃO**

### **1. Habilite o Google Login:**
Após configurar os domínios, posso reabilitar o botão do Google Login.

### **2. Teste no Mobile:**
1. **Acesse o PWA**
2. **Clique em "Login"**
3. **Clique em "Continuar com Google"**
4. **Deve redirecionar** para Google
5. **Após login**, deve voltar para o app

---

## 📋 **CHECKLIST DE CONFIGURAÇÃO**

- [ ] **Firebase Console** > **Authentication** > **Google** habilitado
- [ ] **Authorized domains** configurados
- [ ] **Google Cloud Console** > **OAuth 2.0** configurado
- [ ] **Redirect URIs** adicionadas
- [ ] **Aguardar propagação** (5-10 minutos)
- [ ] **Testar** no PWA

---

## 🚀 **APÓS CONFIGURAR**

**Me informe quando configurar os domínios**, e eu:
1. **Reabilitarei** o botão do Google Login
2. **Testarei** a funcionalidade
3. **Confirmarei** que está funcionando

---

## 📞 **PRECISA DE AJUDA?**

Se tiver dúvidas sobre:
- **Como acessar** o Firebase Console
- **Qual domínio** adicionar
- **Como configurar** o Google Cloud Console

**Me informe** e te ajudo passo a passo!

---

**Configure os domínios no Firebase e me avise quando estiver pronto!** 🔧
