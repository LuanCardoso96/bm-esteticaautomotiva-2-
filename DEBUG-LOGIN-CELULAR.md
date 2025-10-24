# 🔍 DEBUG - Login no Celular PWA

## 📱 Problema Reportado
- PWA instalado no celular ✅
- Não consegue fazer login ❌
- Admin consegue, cliente não ❌

---

## 🛠️ Melhorias Implementadas

### 1. Detecção de PWA Melhorada
Agora detecta PWA de múltiplas formas:
- ✅ `display-mode: standalone`
- ✅ `navigator.standalone` (iOS)
- ✅ `android-app://` referrer
- ✅ User Agent mobile
- ✅ **SEMPRE usa redirect em mobile HTTPS**

### 2. Fallback Automático
Se popup falhar, tenta redirect automaticamente:
```javascript
try {
  await signInWithPopup(auth, provider);
} catch (popupError) {
  // Fallback para redirect
  await signInWithRedirect(auth, provider);
}
```

### 3. Logs Detalhados
Agora mostra no console:
- 🔍 Detecção PWA completa
- 🔐 Tipo de login usado
- 📋 Resultado detalhado
- ❌ Erros específicos

---

## 🧪 TESTE NO SEU CELULAR

### Passo 1: Abrir DevTools no Celular

**Android Chrome:**
1. Abra o PWA no Chrome
2. Digite na barra: `chrome://inspect`
3. Conecte USB e ative "Debugging USB"
4. Ou use Chrome Remote Debugging

**Mais Fácil - Usar Console do Próprio Celular:**
1. Abra o PWA
2. Vá para uma página qualquer
3. Digite na URL: `javascript:console.log('test')`
4. Ou instale um app de console

### Passo 2: Fazer Login e Ver Logs

1. **Abra o PWA instalado**
2. **Clique em "Login"**
3. **OLHE O QUE APARECE:**

#### ✅ Cenário 1: Login Funciona
```
🔍 Detecção PWA: { isMobile: true, shouldUseRedirect: true, ... }
🔐 Tentando login... (PWA: Sim)
📱 Usando signInWithRedirect (modo PWA)
🔄 Redirecionando para autenticação...
✅ Login via redirect bem-sucedido
✅ Usuário autenticado: seu@email.com
```

#### ❌ Cenário 2: Erro de Rede
```
❌ Erro no login: auth/network-request-failed
❌ Detalhes do erro: { code: "auth/network-request-failed", ... }
```

#### ❌ Cenário 3: Domínio Não Autorizado
```
❌ Erro no login: unauthorized-domain
❌ Detalhes do erro: { code: "auth/unauthorized-domain", ... }
```

#### ❌ Cenário 4: Popup Bloqueado
```
🌐 Usando signInWithPopup (modo navegador)  ← PROBLEMA!
❌ Popup falhou, tentando redirect como fallback
```

---

## 🔧 Possíveis Problemas e Soluções

### Problema 1: "Popup falhou"
**Sintoma:** Vê "🌐 Usando signInWithPopup" no mobile
**Causa:** Detecção de PWA não funcionou
**Solução:** ✅ JÁ CORRIGIDO! Agora tem fallback automático

### Problema 2: "auth/unauthorized-domain"
**Sintoma:** Erro de domínio não autorizado
**Causa:** Firebase não reconhece o domínio do PWA
**Solução:**
1. Vá em: https://console.firebase.google.com/
2. Seu projeto → Authentication → Settings
3. Em "Authorized domains", adicione:
   - Seu domínio (ex: `seusite.com`)
   - Domínio localhost (ex: `localhost`)
   - Domínio PWA (pode ser diferente)

### Problema 3: "auth/network-request-failed"
**Sintoma:** Erro de rede
**Causa:** Sem internet ou firewall bloqueando
**Solução:**
- Verificar conexão WiFi/dados
- Testar em rede diferente
- Verificar se firewall não bloqueia Firebase

### Problema 4: "auth/too-many-requests"
**Sintoma:** Muitas tentativas
**Causa:** Muitas tentativas de login
**Solução:** Aguardar alguns minutos

### Problema 5: Redirect não volta
**Sintoma:** Vai para Google mas não volta
**Causa:** Domínio não configurado no Firebase
**Solução:** Verificar domínios autorizados no Firebase

---

## 📋 Checklist de Verificação

### No Celular:
- [ ] PWA está instalado corretamente
- [ ] Abre sem problemas
- [ ] Tem conexão com internet
- [ ] Não está em modo avião

### No Firebase Console:
- [ ] Domínio está autorizado
- [ ] Google Auth está habilitado
- [ ] Não há restrições de domínio

### No Código:
- [ ] Logs aparecem no console
- [ ] Detecção PWA funciona
- [ ] Fallback está ativo

---

## 🚀 TESTE RÁPIDO

### Teste 1: Verificar Detecção
1. Abra o PWA no celular
2. No console, procure por:
```
🔍 Detecção PWA: { isMobile: true, shouldUseRedirect: true }
```
**Se `shouldUseRedirect: false`, há problema na detecção!**

### Teste 2: Verificar Tipo de Login
1. Clique em "Login"
2. Procure por:
```
📱 Usando signInWithRedirect (modo PWA)  ← DEVE APARECER
```
**Se aparecer "🌐 Usando signInWithPopup", há problema!**

### Teste 3: Verificar Erro
1. Se der erro, procure por:
```
❌ Erro no login: [MENSAGEM]
❌ Detalhes do erro: { code: "...", ... }
```
**Me mande a mensagem de erro completa!**

---

## 📱 Como Ver Console no Celular

### Opção 1: Chrome Remote Debugging
1. Conecte USB
2. Abra `chrome://inspect` no PC
3. Selecione o dispositivo
4. Clique "Inspect"

### Opção 2: Eruda (Mais Fácil)
1. Adicione este script no HTML:
```html
<script src="//cdn.jsdelivr.net/npm/eruda"></script>
<script>eruda.init();</script>
```
2. Aparece um ícone para abrir console

### Opção 3: Usar Alert
Adicione temporariamente:
```javascript
console.log = (msg) => alert(JSON.stringify(msg));
```

---

## 🎯 Me Envie:

1. **Logs do console** (especialmente a detecção PWA)
2. **Mensagem de erro** (se houver)
3. **Tipo de celular** e navegador
4. **Se é PWA instalado** ou navegador
5. **Error code** específico

---

## 🔄 Próximos Passos

Com as informações que você enviar, vou:
1. ✅ Identificar o problema exato
2. ✅ Implementar correção específica
3. ✅ Testar novamente
4. ✅ Confirmar funcionamento

---

**🔍 Vamos descobrir o que está acontecendo no seu celular!**

**Me envie os logs do console quando tentar fazer login!**
