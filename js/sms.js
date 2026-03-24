// Protocolos de Comunicación API Module
// Simulación de envío de SMS y notificaciones

// Datos de contactos simulados
const contacts = [
    { id: 1, name: 'Carlos', phone: '+52 555 123 4567', avatar: 'C' },
    { id: 2, name: 'María', phone: '+52 555 234 5678', avatar: 'M' },
    { id: 3, name: 'Juan', phone: '+52 555 345 6789', avatar: 'J' }
];

let messageHistory = [];

// Cargar contactos
function loadContacts() {
    const container = document.getElementById('contacts-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    contacts.forEach(contact => {
        const contactElement = document.createElement('div');
        contactElement.className = 'contact-item';
        contactElement.setAttribute('data-id', contact.id);
        contactElement.innerHTML = `
            <div class="contact-avatar">${contact.avatar}</div>
            <div class="contact-info">
                <strong>${contact.name}</strong>
                <small>${contact.phone}</small>
            </div>
            <button class="select-contact" data-id="${contact.id}">
                <i class="fas fa-envelope"></i>
            </button>
        `;
        
        const selectBtn = contactElement.querySelector('.select-contact');
        selectBtn.addEventListener('click', () => selectContact(contact));
        
        container.appendChild(contactElement);
    });
}

// Seleccionar contacto
let selectedContact = null;

function selectContact(contact) {
    selectedContact = contact;
    
    // Actualizar UI
    document.querySelectorAll('.contact-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    const selectedElement = document.querySelector(`.contact-item[data-id="${contact.id}"]`);
    if (selectedElement) {
        selectedElement.classList.add('selected');
    }
    
    const recipientDisplay = document.getElementById('selected-recipient');
    if (recipientDisplay) {
        recipientDisplay.innerHTML = `<i class="fas fa-user"></i> Para: ${contact.name} (${contact.phone})`;
        recipientDisplay.style.display = 'flex';
    }
    
    // Habilitar el input de mensaje
    const messageInput = document.getElementById('sms-message');
    if (messageInput) {
        messageInput.disabled = false;
        messageInput.placeholder = `Escribe un mensaje para ${contact.name}...`;
    }
    
    const sendBtn = document.getElementById('send-sms-btn');
    if (sendBtn) {
        sendBtn.disabled = false;
    }
    
    showNotification(`Contacto seleccionado: ${contact.name}`, 'success');
}

// Enviar SMS
async function sendSMS() {
    if (!selectedContact) {
        showNotification('Por favor selecciona un contacto', 'error');
        return;
    }
    
    const messageInput = document.getElementById('sms-message');
    const message = messageInput.value.trim();
    
    if (!message) {
        showNotification('Escribe un mensaje para enviar', 'error');
        return;
    }
    
    const sendBtn = document.getElementById('send-sms-btn');
    sendBtn.classList.add('loading');
    sendBtn.disabled = true;
    
    // Simular envío de SMS
    try {
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Crear historial
        const smsRecord = {
            id: Date.now(),
            contact: selectedContact,
            message: message,
            timestamp: new Date().toLocaleString(),
            status: 'enviado'
        };
        
        messageHistory.unshift(smsRecord);
        localStorage.setItem('smsHistory', JSON.stringify(messageHistory));
        
        // Actualizar historial
        updateMessageHistory();
        
        // Limpiar input
        messageInput.value = '';
        
        showNotification(`✅ SMS enviado a ${selectedContact.name}`, 'success');
        
        // Simular respuesta automática (opcional)
        setTimeout(() => {
            simulateAutoReply(selectedContact);
        }, 3000);
        
    } catch (error) {
        showNotification('Error al enviar SMS', 'error');
    } finally {
        sendBtn.classList.remove('loading');
        sendBtn.disabled = false;
    }
}

// Simular respuesta automática
function simulateAutoReply(contact) {
    const autoReply = `Gracias por tu mensaje, te contactaremos pronto. - Respuesta automática`;
    
    const replyRecord = {
        id: Date.now(),
        contact: contact,
        message: autoReply,
        timestamp: new Date().toLocaleString(),
        status: 'recibido',
        isReply: true
    };
    
    messageHistory.unshift(replyRecord);
    localStorage.setItem('smsHistory', JSON.stringify(messageHistory));
    updateMessageHistory();
    
    showNotification(`📱 Respuesta automática de ${contact.name}`, 'info');
}

// Actualizar historial de mensajes
function updateMessageHistory() {
    const container = document.getElementById('message-history');
    if (!container) return;
    
    const savedHistory = localStorage.getItem('smsHistory');
    if (savedHistory) {
        messageHistory = JSON.parse(savedHistory);
    }
    
    if (messageHistory.length === 0) {
        container.innerHTML = '<p class="no-messages">No hay mensajes enviados</p>';
        return;
    }
    
    container.innerHTML = '';
    messageHistory.slice(0, 10).forEach(msg => {
        const msgElement = document.createElement('div');
        msgElement.className = `message-item ${msg.isReply ? 'reply' : 'sent'}`;
        msgElement.innerHTML = `
            <div class="message-header">
                <strong>${msg.isReply ? '📩' : '📤'} ${msg.contact.name}</strong>
                <small>${msg.timestamp}</small>
            </div>
            <p class="message-text">${msg.message}</p>
            <span class="message-status">${msg.status}</span>
        `;
        container.appendChild(msgElement);
    });
}

// Limpiar historial
function clearHistory() {
    messageHistory = [];
    localStorage.removeItem('smsHistory');
    updateMessageHistory();
    showNotification('Historial limpiado', 'success');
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
    loadContacts();
    
    const savedHistory = localStorage.getItem('smsHistory');
    if (savedHistory) {
        messageHistory = JSON.parse(savedHistory);
        updateMessageHistory();
    }
    
    const sendBtn = document.getElementById('send-sms-btn');
    const clearBtn = document.getElementById('clear-history-btn');
    const messageInput = document.getElementById('sms-message');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendSMS);
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', clearHistory);
    }
    
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && selectedContact) {
                sendSMS();
            }
        });
    }
});