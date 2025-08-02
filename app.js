// Configurações da aplicação
const CONFIG = {
    GOOGLE_CLIENT_ID: '764086051850-6qr4p6gpi6hn506pt8ejuq83di341hur.apps.googleusercontent.com', // Client ID público para demonstração
    GOOGLE_MAPS_API_KEY: 'AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg', // API Key pública para demonstração
    STORAGE_KEY: 'tree_planting_data'
};

// Estado global da aplicação
let appState = {
    user: null,
    map: null,
    selectedLocation: null,
    trees: [],
    currentMarker: null
};

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
});

// Inicializar aplicação
function initializeApp() {
    // Verificar se há dados salvos
    loadStoredData();
    
    // Verificar se usuário já está logado
    const storedUser = localStorage.getItem('user_data');
    if (storedUser) {
        appState.user = JSON.parse(storedUser);
        showMainScreen();
    } else {
        showLoginScreen();
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Botões principais
    document.getElementById('logout-btn').addEventListener('click', logout);
    document.getElementById('add-tree-btn').addEventListener('click', openTreeModal);
    document.getElementById('my-trees-btn').addEventListener('click', openTreesList);
    
    // Modais
    document.getElementById('close-modal').addEventListener('click', closeTreeModal);
    document.getElementById('close-view-modal').addEventListener('click', closeViewTreeModal);
    document.getElementById('close-list-modal').addEventListener('click', closeTreesListModal);
    document.getElementById('cancel-btn').addEventListener('click', closeTreeModal);
    
    // Formulário
    document.getElementById('tree-form').addEventListener('submit', handleTreeSubmit);
    document.getElementById('tree-photos').addEventListener('change', handlePhotoUpload);
    
    // Fechar modais clicando fora
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// Autenticação Google
function handleCredentialResponse(response) {
    try {
        const responsePayload = decodeJwtResponse(response.credential);
        
        appState.user = {
            id: responsePayload.sub,
            name: responsePayload.name,
            email: responsePayload.email,
            picture: responsePayload.picture
        };
        
        // Salvar dados do usuário
        localStorage.setItem('user_data', JSON.stringify(appState.user));
        
        showMainScreen();
        showMessage('Login realizado com sucesso!', 'success');
    } catch (error) {
        console.error('Erro no login:', error);
        showMessage('Erro ao fazer login. Tente novamente.', 'error');
    }
}

// Decodificar JWT do Google
function decodeJwtResponse(token) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));
    
    return JSON.parse(jsonPayload);
}

// Logout
function logout() {
    localStorage.removeItem('user_data');
    appState.user = null;
    showLoginScreen();
    showMessage('Logout realizado com sucesso!', 'success');
}

// Mostrar tela de login
function showLoginScreen() {
    document.getElementById('login-screen').classList.add('active');
    document.getElementById('main-screen').classList.remove('active');
}

// Mostrar tela principal
function showMainScreen() {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
    
    // Atualizar informações do usuário
    if (appState.user) {
        document.getElementById('user-name').textContent = appState.user.name;
        document.getElementById('user-avatar').src = appState.user.picture;
    }
    
    // Inicializar mapa se ainda não foi inicializado
    if (!appState.map) {
        setTimeout(initMap, 100);
    }
}

// Inicializar Google Maps
function initMap() {
    const mapOptions = {
        zoom: 13,
        center: { lat: -23.5505, lng: -46.6333 }, // São Paulo como padrão
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    };
    
    appState.map = new google.maps.Map(document.getElementById('map'), mapOptions);
    
    // Tentar obter localização atual
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const pos = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                appState.map.setCenter(pos);
            },
            () => {
                console.log('Erro ao obter localização');
            }
        );
    }
    
    // Adicionar listener para cliques no mapa
    appState.map.addListener('click', handleMapClick);
    
    // Carregar árvores existentes no mapa
    loadTreesOnMap();
}

// Lidar com cliques no mapa
function handleMapClick(event) {
    if (document.getElementById('tree-modal').classList.contains('active')) {
        appState.selectedLocation = {
            lat: event.latLng.lat(),
            lng: event.latLng.lng()
        };
        
        // Remover marcador anterior se existir
        if (appState.currentMarker) {
            appState.currentMarker.setMap(null);
        }
        
        // Adicionar novo marcador
        appState.currentMarker = new google.maps.Marker({
            position: appState.selectedLocation,
            map: appState.map,
            title: 'Nova árvore',
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 8,
                fillColor: '#2E8B57',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2
            }
        });
        
        // Atualizar campo de localização
        updateLocationField(appState.selectedLocation);
    }
}

// Atualizar campo de localização
function updateLocationField(location) {
    const geocoder = new google.maps.Geocoder();
    geocoder.geocode({ location: location }, (results, status) => {
        if (status === 'OK' && results[0]) {
            document.getElementById('tree-location').value = results[0].formatted_address;
        } else {
            document.getElementById('tree-location').value = `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`;
        }
    });
}

// Abrir modal de adicionar árvore
function openTreeModal() {
    document.getElementById('tree-modal').classList.add('active');
    
    // Definir data atual como padrão
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('tree-date').value = today;
    
    // Limpar formulário
    document.getElementById('tree-form').reset();
    document.getElementById('photo-preview').innerHTML = '';
    document.getElementById('tree-location').value = '';
    
    // Remover marcador anterior
    if (appState.currentMarker) {
        appState.currentMarker.setMap(null);
        appState.currentMarker = null;
    }
    
    appState.selectedLocation = null;
}

// Fechar modal de adicionar árvore
function closeTreeModal() {
    document.getElementById('tree-modal').classList.remove('active');
    
    // Remover marcador temporário
    if (appState.currentMarker) {
        appState.currentMarker.setMap(null);
        appState.currentMarker = null;
    }
}

// Lidar com upload de fotos
function handlePhotoUpload(event) {
    const files = Array.from(event.target.files);
    const preview = document.getElementById('photo-preview');
    
    files.forEach((file, index) => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const photoItem = document.createElement('div');
                photoItem.className = 'photo-item';
                photoItem.innerHTML = `
                    <img src="${e.target.result}" alt="Foto ${index + 1}">
                    <button type="button" class="photo-remove" onclick="removePhoto(this)">×</button>
                `;
                preview.appendChild(photoItem);
            };
            reader.readAsDataURL(file);
        }
    });
}

// Remover foto
function removePhoto(button) {
    button.parentElement.remove();
}

// Lidar com submissão do formulário
function handleTreeSubmit(event) {
    event.preventDefault();
    
    if (!appState.selectedLocation) {
        showMessage('Por favor, selecione uma localização no mapa.', 'error');
        return;
    }
    
    const formData = new FormData(event.target);
    const photos = Array.from(document.querySelectorAll('#photo-preview img')).map(img => img.src);
    
    const treeData = {
        id: Date.now().toString(),
        userId: appState.user.id,
        location: appState.selectedLocation,
        address: document.getElementById('tree-location').value,
        date: document.getElementById('tree-date').value,
        species: document.getElementById('tree-species').value,
        notes: document.getElementById('tree-notes').value,
        photos: photos,
        createdAt: new Date().toISOString()
    };
    
    // Adicionar árvore ao estado
    appState.trees.push(treeData);
    
    // Salvar dados
    saveData();
    
    // Adicionar marcador no mapa
    addTreeMarker(treeData);
    
    // Fechar modal
    closeTreeModal();
    
    showMessage('Árvore registrada com sucesso!', 'success');
}

// Adicionar marcador de árvore no mapa
function addTreeMarker(tree) {
    const marker = new google.maps.Marker({
        position: tree.location,
        map: appState.map,
        title: tree.species,
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 6,
            fillColor: '#228B22',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2
        }
    });
    
    // Adicionar info window
    const infoWindow = new google.maps.InfoWindow({
        content: `
            <div style="padding: 10px;">
                <h3 style="color: #2E8B57; margin: 0 0 10px 0;">${tree.species}</h3>
                <p style="margin: 5px 0;"><strong>Plantada em:</strong> ${formatDate(tree.date)}</p>
                <p style="margin: 5px 0;"><strong>Local:</strong> ${tree.address}</p>
                <button onclick="viewTreeDetails('${tree.id}')" style="
                    background: #2E8B57; 
                    color: white; 
                    border: none; 
                    padding: 8px 16px; 
                    border-radius: 4px; 
                    cursor: pointer;
                    margin-top: 10px;
                ">Ver Detalhes</button>
            </div>
        `
    });
    
    marker.addListener('click', () => {
        infoWindow.open(appState.map, marker);
    });
}

// Carregar árvores no mapa
function loadTreesOnMap() {
    appState.trees.forEach(tree => {
        if (tree.userId === appState.user.id) {
            addTreeMarker(tree);
        }
    });
}

// Visualizar detalhes da árvore
function viewTreeDetails(treeId) {
    const tree = appState.trees.find(t => t.id === treeId);
    if (!tree) return;
    
    const detailsContainer = document.getElementById('tree-details');
    detailsContainer.innerHTML = `
        <div class="detail-item">
            <span class="detail-label">🌿 Espécie:</span>
            <div class="detail-value">${tree.species}</div>
        </div>
        
        <div class="detail-item">
            <span class="detail-label">📅 Data do Plantio:</span>
            <div class="detail-value">${formatDate(tree.date)}</div>
        </div>
        
        <div class="detail-item">
            <span class="detail-label">📍 Localização:</span>
            <div class="detail-value">${tree.address}</div>
        </div>
        
        ${tree.notes ? `
        <div class="detail-item">
            <span class="detail-label">📝 Observações:</span>
            <div class="detail-value">${tree.notes}</div>
        </div>
        ` : ''}
        
        ${tree.photos.length > 0 ? `
        <div class="detail-item">
            <span class="detail-label">📸 Fotos:</span>
            <div class="tree-photos">
                ${tree.photos.map(photo => `
                    <div class="tree-photo" onclick="openPhotoModal('${photo}')">
                        <img src="${photo}" alt="Foto da árvore">
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
    `;
    
    document.getElementById('view-tree-modal').classList.add('active');
}

// Fechar modal de visualização
function closeViewTreeModal() {
    document.getElementById('view-tree-modal').classList.remove('active');
}

// Abrir lista de árvores
function openTreesList() {
    const userTrees = appState.trees.filter(tree => tree.userId === appState.user.id);
    const listContainer = document.getElementById('trees-list');
    
    if (userTrees.length === 0) {
        listContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem; color: #666;">
                <h3>Nenhuma árvore registrada ainda</h3>
                <p>Clique em "Adicionar Árvore" para registrar sua primeira árvore!</p>
            </div>
        `;
    } else {
        listContainer.innerHTML = userTrees.map(tree => `
            <div class="tree-item" onclick="viewTreeDetails('${tree.id}')">
                <div class="tree-item-info">
                    <div class="tree-item-title">${tree.species}</div>
                    <div class="tree-item-details">${tree.address}</div>
                </div>
                <div class="tree-item-date">${formatDate(tree.date)}</div>
            </div>
        `).join('');
    }
    
    document.getElementById('trees-list-modal').classList.add('active');
}

// Fechar modal da lista
function closeTreesListModal() {
    document.getElementById('trees-list-modal').classList.remove('active');
}

// Salvar dados no localStorage
function saveData() {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(appState.trees));
}

// Carregar dados do localStorage
function loadStoredData() {
    const storedTrees = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (storedTrees) {
        appState.trees = JSON.parse(storedTrees);
    }
}

// Formatar data
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
}

// Mostrar mensagem
function showMessage(text, type) {
    // Remover mensagens existentes
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    // Adicionar no topo do conteúdo principal
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.insertBefore(message, mainContent.firstChild);
        
        // Remover após 5 segundos
        setTimeout(() => {
            message.remove();
        }, 5000);
    }
}

// Abrir modal de foto (função global para ser chamada do HTML)
window.viewTreeDetails = viewTreeDetails;
window.removePhoto = removePhoto;

// Função para abrir foto em modal (opcional)
window.openPhotoModal = function(photoSrc) {
    // Implementar modal de visualização de foto se necessário
    window.open(photoSrc, '_blank');
};

// Callback para inicialização do Google Maps
window.initMap = initMap;
window.handleCredentialResponse = handleCredentialResponse;
