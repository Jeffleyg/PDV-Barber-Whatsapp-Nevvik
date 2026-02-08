// API Base URL
const API_URL = '/api';

// Utility Functions
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabName}-tab`).classList.add('active');
    event.target.classList.add('active');
    
    // Load data for the tab
    if (tabName === 'services') {
        loadServices();
    } else if (tabName === 'appointments') {
        loadAppointments();
    }
}

// Check WhatsApp status
async function checkWhatsAppStatus() {
    try {
        const response = await fetch(`${API_URL}/health`);
        const data = await response.json();
        
        const statusElement = document.querySelector('.status-indicator');
        if (data.whatsapp === 'connected') {
            statusElement.textContent = 'Conectado';
            statusElement.className = 'status-indicator connected';
        } else {
            statusElement.textContent = 'Desconectado';
            statusElement.className = 'status-indicator disconnected';
        }
    } catch (error) {
        console.error('Error checking WhatsApp status:', error);
    }
}

// Services Functions
async function loadServices() {
    try {
        const response = await fetch(`${API_URL}/services`);
        const services = await response.json();
        
        const listElement = document.getElementById('services-list');
        
        if (services.length === 0) {
            listElement.innerHTML = '<p>Nenhum serviço cadastrado.</p>';
            return;
        }
        
        listElement.innerHTML = services.map(service => `
            <div class="item-card">
                <div class="item-header">
                    <div class="item-title">${service.name}</div>
                    <div class="item-actions">
                        <button class="btn btn-danger" onclick="deleteService('${service.id}')">Excluir</button>
                    </div>
                </div>
                <div class="item-details">
                    <p><strong>Descrição:</strong> ${service.description || 'N/A'}</p>
                    <p><strong>Preço:</strong> R$ ${parseFloat(service.price).toFixed(2)}</p>
                    <p><strong>Duração:</strong> ${service.duration} minutos</p>
                    <p><strong>ID:</strong> ${service.id}</p>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading services:', error);
        showNotification('Erro ao carregar serviços', 'error');
    }
}

async function deleteService(id) {
    if (!confirm('Deseja realmente excluir este serviço?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/services/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            showNotification('Serviço excluído com sucesso');
            loadServices();
        } else {
            showNotification('Erro ao excluir serviço', 'error');
        }
    } catch (error) {
        console.error('Error deleting service:', error);
        showNotification('Erro ao excluir serviço', 'error');
    }
}

// Appointments Functions
async function loadAppointments() {
    try {
        const response = await fetch(`${API_URL}/appointments`);
        const appointments = await response.json();
        
        const listElement = document.getElementById('appointments-list');
        
        if (appointments.length === 0) {
            listElement.innerHTML = '<p>Nenhum agendamento encontrado.</p>';
            return;
        }
        
        listElement.innerHTML = appointments.map(apt => `
            <div class="item-card">
                <div class="item-header">
                    <div class="item-title">${apt.client_name}</div>
                    <span class="badge badge-${apt.status}">${apt.status.toUpperCase()}</span>
                </div>
                <div class="item-details">
                    <p><strong>Telefone:</strong> ${apt.client_phone}</p>
                    <p><strong>Serviço:</strong> ${apt.service_name}</p>
                    <p><strong>Data/Hora:</strong> ${new Date(apt.appointment_date).toLocaleString('pt-BR')}</p>
                    <p><strong>Valor:</strong> R$ ${parseFloat(apt.price).toFixed(2)}</p>
                    <p><strong>Duração:</strong> ${apt.duration} minutos</p>
                    <p><strong>ID:</strong> ${apt.id}</p>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading appointments:', error);
        showNotification('Erro ao carregar agendamentos', 'error');
    }
}

// Form Handlers
document.getElementById('service-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const serviceData = {
        name: document.getElementById('service-name').value,
        description: document.getElementById('service-description').value,
        price: parseFloat(document.getElementById('service-price').value),
        duration: parseInt(document.getElementById('service-duration').value)
    };
    
    try {
        const response = await fetch(`${API_URL}/services`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(serviceData)
        });
        
        if (response.ok) {
            showNotification('Serviço cadastrado com sucesso');
            e.target.reset();
            loadServices();
        } else {
            showNotification('Erro ao cadastrar serviço', 'error');
        }
    } catch (error) {
        console.error('Error creating service:', error);
        showNotification('Erro ao cadastrar serviço', 'error');
    }
});

document.getElementById('payment-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const paymentData = {
        appointment_id: document.getElementById('payment-appointment').value,
        amount: parseFloat(document.getElementById('payment-amount').value),
        payment_method: document.getElementById('payment-method').value
    };
    
    try {
        // Create payment
        const createResponse = await fetch(`${API_URL}/payments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(paymentData)
        });
        
        if (!createResponse.ok) {
            showNotification('Erro ao registrar pagamento', 'error');
            return;
        }
        
        const payment = await createResponse.json();
        
        // Process payment
        const processResponse = await fetch(`${API_URL}/payments/${payment.id}/process`, {
            method: 'POST'
        });
        
        if (processResponse.ok) {
            showNotification('Pagamento processado com sucesso');
            e.target.reset();
        } else {
            showNotification('Erro ao processar pagamento', 'error');
        }
    } catch (error) {
        console.error('Error processing payment:', error);
        showNotification('Erro ao processar pagamento', 'error');
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadServices();
    checkWhatsAppStatus();
    
    // Check WhatsApp status every 30 seconds
    setInterval(checkWhatsAppStatus, 30000);
});
