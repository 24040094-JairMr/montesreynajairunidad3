// E-commerce API Module
// Usa FakeStore API para productos reales

const API_URL = 'https://fakestoreapi.com/products';
let currentProducts = [];

// Cargar productos desde la API
async function loadProducts() {
    const container = document.getElementById('products-container');
    const loadingElement = document.getElementById('products-loading');
    
    if (!container) return;
    
    try {
        container.innerHTML = '';
        loadingElement.style.display = 'flex';
        
        const response = await fetch(API_URL + '?limit=3');
        const products = await response.json();
        currentProducts = products;
        
        loadingElement.style.display = 'none';
        
        products.forEach(product => {
            const productCard = createProductCard(product);
            container.appendChild(productCard);
        });
        
    } catch (error) {
        console.error('Error al cargar productos:', error);
        loadingElement.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error al cargar productos';
        showNotification('Error al conectar con la API', 'error');
    }
}

// Crear tarjeta de producto
function createProductCard(product) {
    const div = document.createElement('div');
    div.className = 'product-card';
    
    div.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <div class="product-info">
            <h4 class="product-title">${product.title.substring(0, 50)}${product.title.length > 50 ? '...' : ''}</h4>
            <p class="product-price">$${product.price}</p>
            <p class="product-category">${product.category}</p>
            <div class="product-rating">
                <i class="fas fa-star"></i> ${product.rating.rate} (${product.rating.count})
            </div>
            <button class="btn-buy" data-id="${product.id}">
                <i class="fas fa-shopping-cart"></i> Comprar
            </button>
        </div>
    `;
    
    const buyBtn = div.querySelector('.btn-buy');
    buyBtn.addEventListener('click', () => addToCart(product));
    
    return div;
}

// Buscar productos
async function searchProducts() {
    const searchInput = document.getElementById('search-product');
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        loadProducts();
        return;
    }
    
    const container = document.getElementById('products-container');
    const loadingElement = document.getElementById('products-loading');
    
    try {
        container.innerHTML = '';
        loadingElement.style.display = 'flex';
        
        const response = await fetch(API_URL);
        const allProducts = await response.json();
        
        const filtered = allProducts.filter(p => 
            p.title.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );
        
        loadingElement.style.display = 'none';
        
        if (filtered.length === 0) {
            container.innerHTML = '<p class="no-results">No se encontraron productos</p>';
            return;
        }
        
        filtered.forEach(product => {
            const productCard = createProductCard(product);
            container.appendChild(productCard);
        });
        
    } catch (error) {
        console.error('Error en búsqueda:', error);
        loadingElement.style.display = 'none';
        showNotification('Error en la búsqueda', 'error');
    }
}

// Agregar al carrito (simulado)
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    showNotification(`✅ ${product.title.substring(0, 30)} agregado al carrito`, 'success');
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
    loadProducts();
    
    const searchBtn = document.getElementById('search-product-btn');
    const searchInput = document.getElementById('search-product');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', searchProducts);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchProducts();
        });
    }
});