# 🌳 Aplicativo de Mapeamento Verde

Um aplicativo web para registrar e mapear árvores plantadas, com autenticação Google e interface interativa.

## 📋 Funcionalidades

- **Autenticação Google**: Login seguro com conta Google
- **Mapa Interativo**: Selecione localizações no mapa para registrar árvores
- **Registro Completo**: Data de plantio, espécie, fotos e observações
- **Visualização**: Veja todas as suas árvores no mapa e em lista
- **Armazenamento Local**: Dados salvos no navegador
- **Interface Responsiva**: Funciona em desktop e mobile

## 🚀 Como Configurar

### 1. Configurar Google APIs

#### Google Sign-In API:
1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a **Google Sign-In API**
4. Vá para "Credenciais" → "Criar Credenciais" → "ID do cliente OAuth"
5. Configure as origens JavaScript autorizadas:
   - `http://localhost:3000` (para desenvolvimento)
   - Seu domínio de produção
6. Copie o **Client ID**

#### Google Maps API:
1. No mesmo projeto, ative a **Maps JavaScript API**
2. Vá para "Credenciais" → "Criar Credenciais" → "Chave de API"
3. Restrinja a chave para **Maps JavaScript API**
4. Configure as restrições de HTTP referrer se necessário
5. Copie a **API Key**

### 2. Configurar o Aplicativo

1. Abra o arquivo `index.html`
2. Substitua `YOUR_GOOGLE_CLIENT_ID` pelo seu Client ID:
   ```html
   data-client_id="SEU_CLIENT_ID_AQUI"
   ```

3. Substitua `YOUR_GOOGLE_MAPS_API_KEY` pela sua API Key:
   ```html
   src="https://maps.googleapis.com/maps/api/js?key=SUA_API_KEY_AQUI&callback=initMap&libraries=places"
   ```

4. Abra o arquivo `app.js`
5. Atualize as configurações no início do arquivo:
   ```javascript
   const CONFIG = {
       GOOGLE_CLIENT_ID: 'SEU_CLIENT_ID_AQUI',
       GOOGLE_MAPS_API_KEY: 'SUA_API_KEY_AQUI',
       STORAGE_KEY: 'tree_planting_data'
   };
   ```

### 3. Executar o Aplicativo

#### Opção 1: Servidor Local Simples
```bash
# Navegue até a pasta do projeto
cd tree-planting-app

# Inicie um servidor HTTP simples
python -m http.server 3000
# ou
python3 -m http.server 3000
# ou
npx serve -p 3000
```

#### Opção 2: Live Server (VS Code)
1. Instale a extensão "Live Server" no VS Code
2. Clique com o botão direito em `index.html`
3. Selecione "Open with Live Server"

#### Opção 3: Servidor Node.js
```bash
# Instalar dependências
npm install -g http-server

# Executar servidor
http-server -p 3000
```

Acesse: `http://localhost:3000`

## 📱 Como Usar

### 1. Login
- Clique no botão "Entrar com Google"
- Autorize o aplicativo

### 2. Adicionar Árvore
- Clique em "Adicionar Árvore"
- Clique no mapa para selecionar a localização
- Preencha as informações:
  - Data do plantio
  - Espécie da árvore
  - Observações (opcional)
  - Fotos (opcional)
- Clique em "Salvar Árvore"

### 3. Visualizar Árvores
- **No Mapa**: Clique nos marcadores verdes para ver detalhes
- **Em Lista**: Clique em "Minhas Árvores" para ver todas

## 🛠️ Estrutura do Projeto

```
tree-planting-app/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── app.js             # Lógica JavaScript
└── README.md          # Este arquivo
```

## 🔧 Personalização

### Alterar Cores
Edite as variáveis CSS em `styles.css`:
```css
/* Cor principal */
#2E8B57 → sua cor

/* Cor secundária */
#228B22 → sua cor
```

### Adicionar Campos
1. Adicione campos no formulário em `index.html`
2. Atualize a função `handleTreeSubmit()` em `app.js`
3. Modifique a exibição em `viewTreeDetails()`

### Configurar Localização Padrão
Em `app.js`, altere as coordenadas:
```javascript
center: { lat: -23.5505, lng: -46.6333 }, // São Paulo
```

## 📊 Armazenamento de Dados

Os dados são armazenados localmente no navegador usando `localStorage`:
- **Dados do usuário**: `user_data`
- **Árvores registradas**: `tree_planting_data`

Para implementar um backend:
1. Substitua as funções `saveData()` e `loadStoredData()`
2. Implemente APIs REST para CRUD das árvores
3. Configure autenticação no servidor

## 🔒 Segurança

- As credenciais Google são validadas pelo próprio Google
- Dados ficam apenas no navegador do usuário
- Para produção, implemente validação server-side

## 🌐 Deploy

### GitHub Pages
1. Faça upload dos arquivos para um repositório GitHub
2. Ative GitHub Pages nas configurações
3. Configure as URLs autorizadas no Google Cloud Console

### Netlify/Vercel
1. Conecte seu repositório
2. Configure as variáveis de ambiente se necessário
3. Atualize as URLs no Google Cloud Console

## 🐛 Solução de Problemas

### Erro de CORS
- Use um servidor HTTP, não abra o arquivo diretamente
- Configure as origens no Google Cloud Console

### Mapa não carrega
- Verifique se a API Key está correta
- Confirme se a Maps JavaScript API está ativada
- Verifique as restrições da API Key

### Login não funciona
- Verifique se o Client ID está correto
- Configure as origens JavaScript autorizadas
- Teste em uma aba anônima

## 📄 Licença

Este projeto é de código aberto. Sinta-se livre para usar e modificar.

## 🤝 Contribuições

Contribuições são bem-vindas! Abra issues ou pull requests.

---

**Desenvolvido com 💚 para um mundo mais verde!**
