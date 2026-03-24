// Redes Sociales API Module
// Simula la extracción de publicaciones de Twitter/X

// Datos simulados de publicaciones
const tweets = [
    {
        id: 1,
        user: '@tecnologia_hoy',
        name: 'Tecnología Hoy',
        avatar: 'https://ui-avatars.com/api/?background=1a1a1a&color=9ca3af&name=TH',
        content: '🔥 El nuevo dashboard de APIs está increíble. Geolocalización y streaming funcionando perfectamente #DeveloperLife',
        time: 'Hace 2 horas',
        likes: 124,
        retweets: 34
    },
    {
        id: 2,
        user: '@webdev_es',
        name: 'WebDev España',
        avatar: 'https://ui-avatars.com/api/?background=1a1a1a&color=9ca3af&name=WD',
        content: '🚀 Implementando APIs REST con JavaScript puro. El mashup dashboard muestra cómo integrar múltiples servicios en una sola interfaz.',
        time: 'Hace 5 horas',
        likes: 89,
        retweets: 23
    },
    {
        id: 3,
        user: '@youtube_es',
        name: 'YouTube España',
        avatar: 'https://ui-avatars.com/api/?background=1a1a1a&color=9ca3af&name=YT',
        content: '🎬 Nuevo video: "La Obsesión Factory - Chichabeba" disponible ahora. Mira la Gallery Session exclusiva.',
        time: 'Ayer',
        likes: 2341,
        retweets: 567
    }
];

// Función para cargar publicaciones
function loadSocialPosts() {
    const container = document.getElementById('social-posts');
    if (!container) return;
    
    container.innerHTML = '';
    
    tweets.forEach(tweet => {
        const postElement = createTweetElement(tweet);
        container.appendChild(postElement);
    });
}

// Crear elemento de tweet
function createTweetElement(tweet) {
    const div = document.createElement('div');
    div.className = 'social-post';
    
    div.innerHTML = `
        <div class="post-header">
            <img src="${tweet.avatar}" alt="${tweet.name}" class="avatar">
            <div class="post-user-info">
                <strong>${tweet.name}</strong>
                <span>${tweet.user}</span>
            </div>
            <span class="post-time">${tweet.time}</span>
        </div>
        <div class="post-content">
            <p>${tweet.content}</p>
        </div>
        <div class="post-actions">
            <button class="action-btn like-btn" data-id="${tweet.id}">
                <i class="far fa-heart"></i> ${tweet.likes}
            </button>
            <button class="action-btn retweet-btn" data-id="${tweet.id}">
                <i class="fas fa-retweet"></i> ${tweet.retweets}
            </button>
            <button class="action-btn share-btn">
                <i class="far fa-share-square"></i> Compartir
            </button>
        </div>
    `;
    
    // Agregar event listeners
    const likeBtn = div.querySelector('.like-btn');
    likeBtn.addEventListener('click', () => handleLike(tweet.id, likeBtn));
    
    return div;
}

// Manejar likes
function handleLike(tweetId, button) {
    const tweet = tweets.find(t => t.id === tweetId);
    if (tweet) {
        tweet.likes++;
        button.innerHTML = `<i class="fas fa-heart"></i> ${tweet.likes}`;
        button.style.color = '#e0245e';
        showNotification('❤️ Te ha gustado esta publicación', 'success');
    }
}

// Simular publicación nueva
function postNewTweet() {
    const input = document.getElementById('social-input');
    const content = input.value.trim();
    
    if (!content) {
        showNotification('Escribe algo para publicar', 'error');
        return;
    }
    
    const newTweet = {
        id: tweets.length + 1,
        user: '@usuario',
        name: 'Usuario Actual',
        avatar: 'https://ui-avatars.com/api/?background=1a1a1a&color=9ca3af&name=UA',
        content: content,
        time: 'Justo ahora',
        likes: 0,
        retweets: 0
    };
    
    tweets.unshift(newTweet);
    loadSocialPosts();
    input.value = '';
    showNotification('✅ Publicación realizada con éxito', 'success');
}

// Mostrar notificación
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${message}`;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2a4a2a' : '#6a4a4a'};
        color: white;
        padding: 10px 15px;
        border: 1px solid ${type === 'success' ? '#4a6a4a' : '#8a6a6a'};
        z-index: 10000;
        font-size: 0.85rem;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    loadSocialPosts();
    
    const postBtn = document.getElementById('post-tweet-btn');
    if (postBtn) {
        postBtn.addEventListener('click', postNewTweet);
    }
    
    const socialInput = document.getElementById('social-input');
    if (socialInput) {
        socialInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') postNewTweet();
        });
    }
});