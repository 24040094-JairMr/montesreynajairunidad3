// Base de Datos API Module
// Registro de usuarios en la nube usando JSONPlaceholder + localStorage

const API_URL = 'https://jsonplaceholder.typicode.com/users';
let users = [];

// Cargar usuarios guardados
function loadUsers() {
    const savedUsers = localStorage.getItem('registeredUsers');
    if (savedUsers) {
        users = JSON.parse(savedUsers);
    }
    renderUsers();
}

// Renderizar lista de usuarios
function renderUsers() {
    const userList = document.getElementById('user-list');
    if (!userList) return;
    
    if (users.length === 0) {
        userList.innerHTML = '<p class="no-users">No hay usuarios registrados</p>';
        return;
    }
    
    userList.innerHTML = '';
    users.forEach(user => {
        const userElement = document.createElement('div');
        userElement.className = 'user-item';
        userElement.innerHTML = `
            <i class="fas fa-user-circle"></i>
            <div>
                <strong>${user.name}</strong>
                <small>${user.email}</small>
            </div>
            <button class="delete-user" data-id="${user.id}">
                <i class="fas fa-trash"></i>
            </button>
        `;
        
        const deleteBtn = userElement.querySelector('.delete-user');
        deleteBtn.addEventListener('click', () => deleteUser(user.id));
        
        userList.appendChild(userElement);
    });
}

// Registrar nuevo usuario
async function registerUser() {
    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    if (!name || !email) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    if (!email.includes('@')) {
        showNotification('Email inválido', 'error');
        return;
    }
    
    const registerBtn = document.getElementById('register-user-btn');
    registerBtn.classList.add('loading');
    registerBtn.disabled = true;
    
    try {
        // Simular registro en la nube con JSONPlaceholder
        const response = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({
                name: name,
                email: email,
                username: name.toLowerCase().replace(/\s/g, '')
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            }
        });
        
        const newUser = await response.json();
        
        // Guardar en localStorage
        const userToSave = {
            id: Date.now(),
            name: name,
            email: email,
            cloudId: newUser.id
        };
        
        users.push(userToSave);
        localStorage.setItem('registeredUsers', JSON.stringify(users));
        
        renderUsers();
        nameInput.value = '';
        emailInput.value = '';
        
        showNotification(`✅ Usuario ${name} registrado correctamente en la nube`, 'success');
        
    } catch (error) {
        console.error('Error al registrar:', error);
        showNotification('Error al conectar con la base de datos', 'error');
    } finally {
        registerBtn.classList.remove('loading');
        registerBtn.disabled = false;
    }
}

// Eliminar usuario
function deleteUser(userId) {
    users = users.filter(u => u.id !== userId);
    localStorage.setItem('registeredUsers', JSON.stringify(users));
    renderUsers();
    showNotification('Usuario eliminado', 'success');
}

// Sincronizar con la nube (obtener usuarios existentes)
async function syncWithCloud() {
    const syncBtn = document.getElementById('sync-cloud-btn');
    syncBtn.classList.add('loading');
    syncBtn.disabled = true;
    
    try {
        const response = await fetch(API_URL);
        const cloudUsers = await response.json();
        
        // Mostrar en consola
        console.log('Usuarios en la nube:', cloudUsers.slice(0, 5));
        
        showNotification(`📡 Sincronizado: ${cloudUsers.length} usuarios en la nube`, 'success');
        
    } catch (error) {
        showNotification('Error al sincronizar', 'error');
    } finally {
        syncBtn.classList.remove('loading');
        syncBtn.disabled = false;
    }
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
    loadUsers();
    
    const registerBtn = document.getElementById('register-user-btn');
    const syncBtn = document.getElementById('sync-cloud-btn');
    
    if (registerBtn) {
        registerBtn.addEventListener('click', registerUser);
    }
    
    if (syncBtn) {
        syncBtn.addEventListener('click', syncWithCloud);
    }
});