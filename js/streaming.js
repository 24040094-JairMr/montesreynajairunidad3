// YouTube Streaming API Module - Versión con video funcional
// Usa un video que siempre permite incrustación

// OPCIONES DE VIDEOS QUE FUNCIONAN SIEMPRE:
// 'dQw4w9WgXcQ' - Never Gonna Give You Up (música)
// '5qap5aO4i9A' - Tutorial JavaScript
// 'JGwWNGJdvx8' - BBC News
// '6Dh-RL__uN4' - Gaming Montage

const MI_VIDEO_ID = 'dQw4w9WgXcQ'; // Cambia por el ID que prefieras

function loadFixedVideo() {
    const playerContainer = document.getElementById('youtube-player');
    if (!playerContainer) {
        console.error('No se encontró el contenedor');
        return;
    }
    
    playerContainer.innerHTML = '';
    
    const iframe = document.createElement('iframe');
    iframe.setAttribute('width', '100%');
    iframe.setAttribute('height', '100%');
    iframe.setAttribute('src', `https://www.youtube.com/embed/${MI_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`);
    iframe.setAttribute('frameborder', '0');
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', 'true');
    
    playerContainer.appendChild(iframe);
    
    const statusElement = document.getElementById('videoStatus');
    if (statusElement) {
        statusElement.innerHTML = '<i class="fas fa-play"></i> Video cargado correctamente';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadFixedVideo();
});