# 🚀 Deploy do PWA

## ⚠️ IMPORTANTE: HTTPS é Obrigatório

PWAs **EXIGEM HTTPS** para funcionar em produção!

- ✅ `https://seusite.com` - Funciona
- ❌ `http://seusite.com` - NÃO funciona
- ✅ `localhost` - Funciona (apenas para desenvolvimento)

---

## 📦 Preparando para Deploy

### 1. Fazer Build de Produção

```bash
npm run build
```

Isso cria a pasta `dist/` com todos os arquivos otimizados.

### 2. Testar Build Localmente

```bash
npm run preview
```

Acesse `http://localhost:4173` e teste se o PWA está funcionando.

---

## 🌐 Opções de Hospedagem

### 1️⃣ Firebase Hosting (Recomendado) ⭐

**Vantagens:**
- ✅ HTTPS automático
- ✅ CDN global
- ✅ Grátis até 10GB/mês
- ✅ Fácil de usar

**Como fazer:**

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicializar
firebase init hosting

# Configurar:
# - Public directory: dist
# - Single-page app: Yes
# - GitHub deployment: No

# Deploy
firebase deploy --only hosting
```

### 2️⃣ Vercel ⭐

**Vantagens:**
- ✅ Deploy automático do GitHub
- ✅ HTTPS automático
- ✅ Grátis
- ✅ Super rápido

**Como fazer:**

1. Instalar Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Seguir as instruções na tela

**Ou via Web:**
1. Acesse [vercel.com](https://vercel.com)
2. Conecte seu repositório GitHub
3. Deploy automático a cada push!

### 3️⃣ Netlify

**Vantagens:**
- ✅ Deploy automático do GitHub
- ✅ HTTPS automático
- ✅ Grátis
- ✅ Fácil de configurar

**Como fazer:**

1. Acesse [netlify.com](https://netlify.com)
2. Arraste a pasta `dist/` no site
3. Ou conecte seu GitHub para deploy automático

**Configuração (netlify.toml):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### 4️⃣ GitHub Pages

**Vantagens:**
- ✅ Grátis
- ✅ Integrado ao GitHub
- ✅ HTTPS automático

**Como fazer:**

1. Instalar gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Adicionar script no `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Atualizar `vite.config.js`:
```javascript
export default defineConfig({
  base: '/nome-do-repositorio/',
  // ... resto da config
})
```

4. Deploy:
```bash
npm run deploy
```

5. Ativar GitHub Pages nas configurações do repositório

### 5️⃣ Hospedagem Tradicional (cPanel, etc.)

**Como fazer:**

1. Fazer build:
```bash
npm run build
```

2. Fazer upload dos arquivos da pasta `dist/` via FTP

3. Configurar HTTPS no cPanel (Let's Encrypt)

4. Configurar redirect para `index.html`:

**.htaccess** (Apache):
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

---

## ✅ Checklist de Deploy

Antes de fazer deploy, verifique:

- [ ] Build funciona localmente (`npm run build && npm run preview`)
- [ ] PWA funciona no preview local
- [ ] Popup de instalação aparece
- [ ] Ícones estão na pasta `public/`
- [ ] HTTPS configurado no servidor
- [ ] Domínio configurado corretamente
- [ ] Redirects configurados (SPA)

---

## 🧪 Testando PWA em Produção

### 1. Chrome DevTools (Lighthouse)

1. Abra o site em produção
2. Abra DevTools (F12)
3. Vá para aba "Lighthouse"
4. Marque "Progressive Web App"
5. Clique "Analyze page load"

**Score esperado:** 90-100 ✅

### 2. PWA Builder

1. Acesse [pwabuilder.com](https://www.pwabuilder.com/)
2. Cole a URL do seu site
3. Clique "Start"
4. Veja o relatório completo

### 3. Teste Manual

**Android:**
1. Acesse o site no Chrome
2. Aguarde o popup de instalação
3. Instale e teste

**iPhone:**
1. Acesse no Safari
2. Compartilhar > Adicionar à Tela de Início
3. Teste o app

**Desktop:**
1. Acesse no Chrome/Edge
2. Clique no ícone de instalação
3. Teste o app

---

## 🔧 Configurações Extras

### 1. Domínio Customizado

Certifique-se de que seu domínio tem:
- ✅ SSL/TLS ativo (HTTPS)
- ✅ Certificado válido
- ✅ Redirect HTTP → HTTPS configurado

### 2. Service Worker

O Service Worker é gerado automaticamente no build. Não precisa fazer nada!

Arquivos gerados:
- `dist/sw.js` - Service Worker
- `dist/manifest.webmanifest` - Manifest do PWA

### 3. Headers de Cache

Configure headers para melhor performance:

**Vercel (vercel.json):**
```json
{
  "headers": [
    {
      "source": "/sw.js",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=0, must-revalidate"
        }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

**Netlify (_headers):**
```
/sw.js
  Cache-Control: public, max-age=0, must-revalidate

/*
  Cache-Control: public, max-age=31536000, immutable
```

---

## 📊 Analytics do PWA

### Rastrear Instalações (Google Analytics)

Adicione no `src/components/PWAInstallPrompt.jsx`:

```javascript
const handleInstallClick = async () => {
  if (!deferredPrompt) return;
  
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  
  if (outcome === 'accepted') {
    // Rastrear instalação
    gtag('event', 'pwa_install', {
      event_category: 'PWA',
      event_label: 'Installed'
    });
  }
  
  setDeferredPrompt(null);
  setShowInstallPrompt(false);
};
```

---

## 🚨 Troubleshooting em Produção

### Popup não aparece em produção:

1. **Verifique HTTPS:**
   ```bash
   # Deve começar com https://
   curl -I https://seusite.com
   ```

2. **Verifique Manifest:**
   ```bash
   # Deve retornar JSON
   curl https://seusite.com/manifest.webmanifest
   ```

3. **Verifique Service Worker:**
   - DevTools > Application > Service Workers
   - Deve mostrar "activated and is running"

4. **Limpe o cache:**
   - DevTools > Application > Storage
   - "Clear site data"

### App não atualiza:

1. Incremente a versão no `package.json`
2. Faça novo build
3. Deploy
4. Usuários verão popup de atualização

### Ícones não aparecem:

1. Verifique se os arquivos existem:
   - `https://seusite.com/pwa-192x192.png`
   - `https://seusite.com/pwa-512x512.png`

2. Verifique o manifest:
   - `https://seusite.com/manifest.webmanifest`
   - Deve ter os ícones listados

---

## 📱 Testando em Dispositivos Reais

### Android:
1. Use Chrome Remote Debugging
2. DevTools > More Tools > Remote Devices
3. Conecte via USB
4. Teste direto do computador

### iOS:
1. Use Safari Web Inspector
2. Safari > Develop > [Seu iPhone]
3. Teste direto do Mac

---

## 🎯 Métricas de Sucesso

Monitore essas métricas após o deploy:

- **Instalações PWA**: Quantas pessoas instalaram
- **Taxa de retorno**: Usuários instalados voltam mais?
- **Tempo no site**: Aumentou depois do PWA?
- **Conversão**: Melhorou com o app instalado?
- **Performance**: Score do Lighthouse

---

## 🔄 Atualizações Futuras

Quando fizer updates no site:

1. Faça as mudanças no código
2. Execute: `npm run build`
3. Faça deploy
4. Usuários que instalaram verão popup de atualização
5. Eles clicam em "Atualizar" e pronto!

**Não precisa fazer nada no app instalado!** 🎉

---

## ✅ Deploy Finalizado!

Após o deploy, seu PWA está **100% funcional**!

- ✅ Usuários podem instalar
- ✅ Funciona offline
- ✅ Recebe atualizações automáticas
- ✅ Performance otimizada
- ✅ Ícone personalizado

---

## 📞 Suporte

Se tiver problemas:

1. Consulte o **README-PWA.md** para detalhes técnicos
2. Consulte o **GUIA-PWA.md** para guia rápido
3. Use Chrome DevTools para debug
4. Teste o Lighthouse para ver problemas

---

**🎉 Seu PWA está no ar! Boa sorte com o projeto!**


