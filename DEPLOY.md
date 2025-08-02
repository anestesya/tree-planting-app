# 🚀 Deploy do Tree Planting App

## 📋 Status do Repositório

✅ **Repositório GitHub**: https://github.com/anestesya/tree-planting-app.git  
✅ **Branch principal**: `main`  
✅ **Arquivos enviados**: 8 arquivos (1.931 linhas de código)

## 🌐 Opções de Deploy

### 1. GitHub Pages (Recomendado)

1. Acesse: https://github.com/anestesya/tree-planting-app/settings/pages
2. Em **Source**, selecione: `Deploy from a branch`
3. Em **Branch**, selecione: `main` / `/ (root)`
4. Clique em **Save**
5. Aguarde alguns minutos
6. Acesse: https://anestesya.github.io/tree-planting-app/

**Para usar a versão demo (sem APIs):**
- Acesse: https://anestesya.github.io/tree-planting-app/demo.html

### 2. Netlify

1. Acesse: https://netlify.com
2. Clique em **New site from Git**
3. Conecte com GitHub
4. Selecione o repositório `tree-planting-app`
5. Configure:
   - **Branch**: `main`
   - **Build command**: (deixe vazio)
   - **Publish directory**: (deixe vazio)
6. Clique em **Deploy site**

### 3. Vercel

1. Acesse: https://vercel.com
2. Clique em **New Project**
3. Importe o repositório GitHub
4. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: ./
5. Clique em **Deploy**

## ⚙️ Configuração das APIs

### Para usar o app completo (index.html):

1. **Google Cloud Console**: https://console.cloud.google.com/
2. **Criar projeto** ou selecionar existente
3. **Ativar APIs**:
   - Google Sign-In API
   - Maps JavaScript API
4. **Criar credenciais**:
   - OAuth 2.0 Client ID
   - Maps API Key
5. **Configurar domínios autorizados**:
   - Adicione seu domínio de produção
   - Ex: `https://anestesya.github.io`

### Editar arquivos:
```javascript
// Em index.html e app.js, substitua:
YOUR_GOOGLE_CLIENT_ID → seu_client_id
YOUR_GOOGLE_MAPS_API_KEY → sua_api_key
```

## 🧪 Teste Local

```bash
# Clonar repositório
git clone https://github.com/anestesya/tree-planting-app.git
cd tree-planting-app

# Iniciar servidor
python3 -m http.server 3000
# ou
npx serve -p 3000

# Acessar
http://localhost:3000/demo.html  # Versão demo
http://localhost:3000/           # Versão completa
```

## 📱 Funcionalidades

### ✅ Implementado:
- Interface responsiva completa
- Sistema de login (Google OAuth)
- Mapa interativo (Google Maps)
- Registro de árvores com fotos
- Armazenamento local
- Lista e visualização de árvores
- Versão demo funcional

### 🔄 Próximas melhorias:
- Backend com banco de dados
- Sincronização entre dispositivos
- Compartilhamento de árvores
- Estatísticas e relatórios
- PWA (Progressive Web App)

## 🎯 URLs Importantes

- **Repositório**: https://github.com/anestesya/tree-planting-app
- **Demo Online**: https://anestesya.github.io/tree-planting-app/demo.html
- **App Completo**: https://anestesya.github.io/tree-planting-app/
- **Documentação**: README.md

---

**🌳 Pronto para plantar árvores digitalmente!**
