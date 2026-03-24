// Geolocation API Module
// Mapa interactivo usando Leaflet y OpenStreetMap

let map;
let marker;
let currentLatLng = { lat: 20.6597, lng: -103.3496 }; // Coordenadas por defecto (Guadalajara, México)

// Inicializar el mapa
function initMap(lat, lng) {
    if (map) {
        map.remove();
    }
    
    // Crear mapa centrado en las coordenadas proporcionadas
    map = L.map('map').setView([lat, lng], 13);
    
    // Agregar capa de tiles de OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Agregar marcador
    marker = L.marker([lat, lng]).addTo(map);
    marker.bindPopup('<b>Tu ubicación</b><br>Estás aquí!').openPopup();
}

// Actualizar coordenadas en la UI
function updateCoordinatesUI(lat, lng) {
    document.getElementById('lat').textContent = lat.toFixed(6);
    document.getElementById('lng').textContent = lng.toFixed(6);
}

// Obtener ubicación del usuario
function getUserLocation() {
    const button = document.getElementById('getLocationBtn');
    
    // Verificar si el navegador soporta geolocalización
    if (!navigator.geolocation) {
        showNotification('Error: Tu navegador no soporta geolocalización', 'error');
        return;
    }
    
    // Mostrar estado de carga
    button.classList.add('loading');
    button.disabled = true;
    
    navigator.geolocation.getCurrentPosition(
        // Success callback
        (position) => {
            const { latitude, longitude } = position.coords;
            currentLatLng = { lat: latitude, lng: longitude };
            
            // Actualizar mapa y UI
            initMap(latitude, longitude);
            updateCoordinatesUI(latitude, longitude);
            
            // Mostrar notificación de éxito
            showNotification('¡Ubicación obtenida correctamente!', 'success');
            
            // Restaurar botón
            button.classList.remove('loading');
            button.disabled = false;
        },
        // Error callback
        (error) => {
            let errorMessage = '';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = 'Permiso denegado. Habilita la ubicación para usar esta función.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = 'Información de ubicación no disponible.';
                    break;
                case error.TIMEOUT:
                    errorMessage = 'Tiempo de espera agotado.';
                    break;
                default:
                    errorMessage = 'Error desconocido al obtener la ubicación.';
            }
            
            showNotification(errorMessage, 'error');
            button.classList.remove('loading');
            button.disabled = false;
            
            // Usar coordenadas por defecto
            console.log('Usando coordenadas por defecto');
        },
        // Opciones de geolocalización
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

// Función para mostrar notificaciones (estilo toast)
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        padding: 12px 20px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 0.9rem;
        font-weight: bold;
        z-index: 10000;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
        cursor: pointer;
    `;
    
    document.body.appendChild(notification);
    
    // Agregar animación
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Auto-cerrar después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
    
    // Cerrar al hacer clic
    notification.onclick = () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    };
}

// Función para obtener ubicación por IP (fallback)
async function getLocationByIP() {
    try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        if (data.latitude && data.longitude) {
            return {
                lat: data.latitude,
                lng: data.longitude
            };
        }
        return null;
    } catch (error) {
        console.error('Error al obtener ubicación por IP:', error);
        return null;
    }
}

// Inicialización automática al cargar la página
(async function init() {
    console.log('Inicializando módulo de geolocalización...');
    
    // Intentar obtener ubicación automáticamente
    const button = document.getElementById('getLocationBtn');
    
    // Mostrar estado de carga inicial
    button.classList.add('loading');
    button.disabled = true;
    
    try {
        // Primero intentar obtener ubicación por GPS
        const location = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            });
        });
        
        const { latitude, longitude } = location.coords;
        currentLatLng = { lat: latitude, lng: longitude };
        initMap(latitude, longitude);
        updateCoordinatesUI(latitude, longitude);
        
    } catch (gpsError) {
        console.log('GPS no disponible, intentando por IP...');
        
        // Fallback a IP
        const ipLocation = await getLocationByIP();
        if (ipLocation) {
            currentLatLng = ipLocation;
            initMap(ipLocation.lat, ipLocation.lng);
            updateCoordinatesUI(ipLocation.lat, ipLocation.lng);
            showNotification('Ubicación aproximada por IP', 'info');
        } else {
            // Coordenadas por defecto
            initMap(currentLatLng.lat, currentLatLng.lng);
            updateCoordinatesUI(currentLatLng.lat, currentLatLng.lng);
            showNotification('Usando ubicación por defecto', 'info');
        }
    } finally {
        // Restaurar botón
        button.classList.remove('loading');
        button.disabled = false;
    }
})();

// Agregar event listener al botón
document.getElementById('getLocationBtn').addEventListener('click', getUserLocation);

// Exportar funciones para uso futuro (opcional)
window.geolocationModule = {
    getUserLocation,
    updateCoordinates: updateCoordinatesUI,
    currentLocation: () => currentLatLng
};