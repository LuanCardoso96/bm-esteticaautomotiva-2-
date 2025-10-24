# 📱 PWA - Progressive Web App

Este projeto agora é um **PWA (Progressive Web App)** completo! Isso significa que os usuários podem instalar o site como um aplicativo no celular (Android e iOS) e na área de trabalho.

## ✨ Recursos Implementados

### 1. **Instalação do App**
- ✅ Prompt automático de instalação quando o usuário visita o site
- ✅ Funciona em Android (Chrome, Samsung Internet, etc.)
- ✅ Funciona em iOS/iPadOS (Safari)
- ✅ Funciona em Desktop (Chrome, Edge, etc.)
- ✅ Interface personalizada com design moderno

### 2. **Funcionalidade Offline**
- ✅ App funciona mesmo sem internet
- ✅ Cache inteligente de recursos (JS, CSS, imagens)
- ✅ Cache de imagens do Firebase Storage
- ✅ Cache de fontes do Google Fonts

### 3. **Atualizações Automáticas**
- ✅ Notificação quando uma nova versão está disponível
- ✅ Atualização com um clique
- ✅ Service Worker gerencia o cache automaticamente

### 4. **Experiência Nativa**
- ✅ Ícone personalizado na tela inicial
- ✅ Tela de splash screen automática
- ✅ Barra de status personalizada
- ✅ Modo standalone (sem barra de navegação do navegador)

## 🎨 Ícones do App

Os ícones PWA são gerados automaticamente a partir do logo principal:

- **pwa-64x64.png** - Ícone pequeno
- **pwa-192x192.png** - Ícone médio (Android)
- **pwa-512x512.png** - Ícone grande (Android)
- **maskable-icon-512x512.png** - Ícone adaptável (Android 12+)

### Regenerar Ícones

Se você atualizar o logo (`img/logoprincipal.png`), pode regenerar os ícones PWA:

```bash
npm run generate-pwa-icons
```

## 🚀 Como Funciona

### Para o Usuário Final

#### **Android:**
1. Acesse o site no Chrome ou outro navegador compatível
2. Um popup aparecerá automaticamente oferecendo "Instalar nosso App"
3. Clique em "Instalar"
4. O app será adicionado à tela inicial como um aplicativo nativo
5. Abra o app pela tela inicial - funciona como app normal!

#### **iOS (iPhone/iPad):**
1. Acesse o site no Safari
2. Toque no botão de compartilhar (quadrado com seta para cima)
3. Role para baixo e toque em "Adicionar à Tela de Início"
4. Toque em "Adicionar"
5. O app aparecerá na tela inicial

#### **Desktop (Windows/Mac/Linux):**
1. Acesse o site no Chrome ou Edge
2. Clique no ícone de instalação (+ ou computador) na barra de endereço
3. Ou use o popup que aparece automaticamente
4. O app será instalado como aplicativo do sistema

## 🛠️ Configuração Técnica

### Arquivos Principais

- **`vite.config.js`** - Configuração do plugin PWA
- **`src/components/PWAInstallPrompt.jsx`** - Componente de UI do prompt
- **`public/manifest.json`** - Gerado automaticamente pelo Vite PWA
- **`public/sw.js`** - Service Worker gerado automaticamente
- **`scripts/generate-pwa-icons.js`** - Script para gerar ícones

### Manifest.json (Configurações)

```javascript
{
  name: 'BM Estética Automotiva & Necocar Details',
  short_name: 'BM Estética',
  description: 'Estética automotiva profissional e detalhamento automotivo',
  theme_color: '#1e40af',
  background_color: '#ffffff',
  display: 'standalone',
  orientation: 'portrait',
  scope: '/',
  start_url: '/'
}
```

### Cache Strategy

O PWA usa estratégias de cache otimizadas:

1. **Arquivos Estáticos** (JS, CSS, HTML):
   - Armazenados automaticamente
   - Atualizados quando há nova versão

2. **Google Fonts**:
   - Strategy: `CacheFirst`
   - Cache por 1 ano
   - Melhora performance

3. **Firebase Storage Images**:
   - Strategy: `StaleWhileRevalidate`
   - Cache por 30 dias
   - Mostra cache enquanto busca nova versão

## 📊 Testando o PWA

### Desenvolvimento Local

O PWA está habilitado até em desenvolvimento:

```bash
npm run dev
```

Visite `http://localhost:5173` e você verá o prompt de instalação.

### Produção

```bash
npm run build
npm run preview
```

Teste em `https://localhost:4173` (HTTPS é necessário)

### Lighthouse Audit

1. Abra o Chrome DevTools (F12)
2. Vá para a aba "Lighthouse"
3. Selecione "Progressive Web App"
4. Clique em "Analyze page load"
5. Você deve ter score alto (>90) em PWA

### PWA Checklist

- ✅ Serve over HTTPS
- ✅ Has a registered service worker
- ✅ Includes a web app manifest
- ✅ Configured for a custom splash screen
- ✅ Sets an address-bar theme color
- ✅ Content sized correctly for viewport
- ✅ Page load fast on mobile networks
- ✅ Provides custom offline page

## 🔧 Personalização

### Mudar Cores do App

Edite `vite.config.js`:

```javascript
VitePWA({
  manifest: {
    theme_color: '#SUA_COR_AQUI',
    background_color: '#SUA_COR_AQUI',
  }
})
```

### Mudar Textos do Prompt

Edite `src/components/PWAInstallPrompt.jsx`:

```jsx
<h3 className="font-semibold text-lg mb-1">
  Seu texto aqui
</h3>
<p className="text-sm text-blue-50 mb-3">
  Sua descrição aqui
</p>
```

### Mudar Estratégia de Atualização

Por padrão, usamos `registerType: 'prompt'` que mostra um aviso quando há atualização.

Para atualização automática, mude para `'autoUpdate'`:

```javascript
VitePWA({
  registerType: 'autoUpdate',
  // ...
})
```

## 📱 Requisitos do Sistema

### Para Instalação PWA

- **Android**: Chrome 68+, Samsung Internet 11+, Firefox 85+
- **iOS**: Safari 14.3+ (iOS 14.3+)
- **Desktop**: Chrome 73+, Edge 79+, Firefox 85+

### Para Desenvolvimento

- Node.js 16+
- npm ou yarn

## 🐛 Troubleshooting

### Prompt não aparece

1. Certifique-se de estar em HTTPS (ou localhost)
2. Limpe o cache do navegador
3. Desinstale o app se já estiver instalado
4. Recarregue a página

### App não atualiza

1. Feche completamente o app
2. Reabra o app
3. Aceite a atualização quando o prompt aparecer

### Ícones não carregam

1. Execute: `npm run generate-pwa-icons`
2. Verifique se os arquivos estão em `/public`
3. Faça um novo build: `npm run build`

### Service Worker não registra

1. Verifique o Console do navegador para erros
2. Vá em DevTools > Application > Service Workers
3. Clique em "Unregister" e recarregue
4. Certifique-se de que está em HTTPS

## 📚 Recursos Adicionais

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Vite PWA Plugin](https://vite-pwa-org.netlify.app/)
- [Workbox Documentation](https://developer.chrome.com/docs/workbox/)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)

## 🎉 Benefícios do PWA

1. **Engajamento**: Usuários com app instalado voltam 2-3x mais
2. **Performance**: Cache torna o app muito mais rápido
3. **Confiabilidade**: Funciona offline ou em redes lentas
4. **Instalação Fácil**: Sem passar pela loja de apps
5. **Atualizações Simples**: Push updates instantâneos
6. **SEO**: Ainda é indexado como site normal
7. **Custo**: Sem taxa de loja de apps (Apple/Google)
8. **Cross-Platform**: Um código para todos os sistemas

---

**Nota**: O PWA não substitui um app nativo em todos os casos, mas oferece 90% da funcionalidade com muito menos complexidade e custo!

