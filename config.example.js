// Arquivo de exemplo de configuração
// Copie este arquivo para config.js e preencha com suas credenciais

const CONFIG = {
    // Google OAuth Client ID
    // Obtenha em: https://console.cloud.google.com/apis/credentials
    GOOGLE_CLIENT_ID: 'your-google-client-id.apps.googleusercontent.com',
    
    // Google Maps API Key
    // Obtenha em: https://console.cloud.google.com/apis/credentials
    GOOGLE_MAPS_API_KEY: 'your-google-maps-api-key',
    
    // Chave para armazenamento local
    STORAGE_KEY: 'tree_planting_data',
    
    // Configurações do mapa
    MAP_CONFIG: {
        // Localização padrão (São Paulo)
        DEFAULT_CENTER: { lat: -23.5505, lng: -46.6333 },
        DEFAULT_ZOOM: 13,
        
        // Estilos do mapa
        MAP_STYLES: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    },
    
    // Configurações de upload
    UPLOAD_CONFIG: {
        MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
        ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
        MAX_FILES: 10
    }
};

// Exportar configuração (se usando módulos)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
