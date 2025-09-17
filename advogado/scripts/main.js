// LegalFlow - Main JavaScript

// Sample data
const casesData = [
    {
        id: 1,
        title: "Silva vs. Empresa XYZ",
        client: "Maria Santos",
        area: "Direito Trabalhista",
        status: "Em andamento",
        openDate: "2024-01-15",
        nextAction: "Audiência - 15/03",
        statusClass: "status-active"
    },
    {
        id: 2,
        title: "Contrato Imobiliário - Centro",
        client: "João Silva",
        area: "Direito Imobiliário",
        status: "Aguardando",
        openDate: "2024-02-20",
        nextAction: "Análise documentos",
        statusClass: "status-pending"
    },
    {
        id: 3,
        title: "Defesa Criminal - Processo 123",
        client: "Ana Costa",
        area: "Direito Criminal",
        status: "Urgente",
        openDate: "2024-03-01",
        nextAction: "Petição - 10/03",
        statusClass: "status-urgent"
    },
    {
        id: 4,
        title: "Sociedade Empresarial - Tech Start",
        client: "Pedro Oliveira",
        area: "Direito Empresarial",
        status: "Em andamento",
        openDate: "2024-01-30",
        nextAction: "Reunião - 12/03",
        statusClass: "status-active"
    },
    {
        id: 5,
        title: "Divórcio Consensual",
        client: "Carla Mendes",
        area: "Direito Civil",
        status: "Concluído",
        openDate: "2023-12-15",
        nextAction: "Finalizado",
        statusClass: "status-completed"
    }
];

// DOM elements
const menuItems = document.querySelectorAll('.menu-item');
const contentSections = document.querySelectorAll('.content-section');
const pageTitle = document.getElementById('page-title');
const newCaseBtn = document.getElementById('new-case-btn');
const newCaseModal = document.getElementById('new-case-modal');
const closeModal = document.querySelector('.close');
const modalCancel = document.querySelector('.modal-cancel');
const newCaseForm = document.getElementById('new-case-form');
const casesTableBody = document.getElementById('cases-tbody');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeModal();
    populateCasesTable();
    initializeCharts();
    initializeNotifications();
});

// Navigation functionality
function initializeNavigation() {
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            switchSection(section);
        });
    });
}

function switchSection(section) {
    // Update active menu item
    menuItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-section') === section) {
            item.classList.add('active');
        }
    });

    // Update active content section
    contentSections.forEach(contentSection => {
        contentSection.classList.remove('active');
        if (contentSection.id === section) {
            contentSection.classList.add('active');
        }
    });

    // Update page title
    const titles = {
        'dashboard': 'Dashboard',
        'cases': 'Gestão de Casos',
        'documents': 'Gestão de Documentos',
        'clients': 'Gestão de Clientes',
        'calendar': 'Agenda',
        'reports': 'Relatórios e Analytics',
        'settings': 'Configurações'
    };
    
    pageTitle.textContent = titles[section] || 'LegalFlow';
}

// Modal functionality
function initializeModal() {
    if (newCaseBtn) {
        newCaseBtn.addEventListener('click', openNewCaseModal);
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', closeNewCaseModal);
    }
    
    if (modalCancel) {
        modalCancel.addEventListener('click', closeNewCaseModal);
    }
    
    if (newCaseModal) {
        newCaseModal.addEventListener('click', function(e) {
            if (e.target === newCaseModal) {
                closeNewCaseModal();
            }
        });
    }
    
    if (newCaseForm) {
        newCaseForm.addEventListener('submit', handleNewCaseSubmit);
    }
}

function openNewCaseModal() {
    if (newCaseModal) {
        newCaseModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeNewCaseModal() {
    if (newCaseModal) {
        newCaseModal.classList.remove('show');
        document.body.style.overflow = 'auto';
        if (newCaseForm) {
            newCaseForm.reset();
        }
    }
}

function handleNewCaseSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(newCaseForm);
    const caseData = {
        id: casesData.length + 1,
        title: formData.get('title') || e.target.querySelector('input[type="text"]').value,
        client: getSelectText(e.target.querySelector('select')),
        area: getSelectText(e.target.querySelectorAll('select')[1]),
        status: getSelectText(e.target.querySelectorAll('select')[2]),
        openDate: new Date().toISOString().split('T')[0],
        nextAction: 'Aguardando definição',
        statusClass: getStatusClass(getSelectText(e.target.querySelectorAll('select')[2]))
    };
    
    // Add to cases data
    casesData.push(caseData);
    
    // Refresh cases table
    populateCasesTable();
    
    // Close modal
    closeNewCaseModal();
    
    // Show success message
    showNotification('Caso criado com sucesso!', 'success');
}

function getSelectText(selectElement) {
    return selectElement.options[selectElement.selectedIndex].text;
}

function getStatusClass(status) {
    const statusClasses = {
        'Em andamento': 'status-active',
        'Aguardando': 'status-pending',
        'Urgente': 'status-urgent',
        'Concluído': 'status-completed'
    };
    return statusClasses[status] || 'status-active';
}

// Cases table functionality
function populateCasesTable() {
    if (!casesTableBody) return;
    
    casesTableBody.innerHTML = '';
    
    casesData.forEach(caseItem => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${caseItem.title}</strong></td>
            <td>${caseItem.client}</td>
            <td>${caseItem.area}</td>
            <td><span class="case-status ${caseItem.statusClass}">${caseItem.status}</span></td>
            <td>${formatDate(caseItem.openDate)}</td>
            <td>${caseItem.nextAction}</td>
            <td>
                <button class="btn-icon" onclick="editCase(${caseItem.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon" onclick="viewCase(${caseItem.id})" title="Visualizar">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon" onclick="deleteCase(${caseItem.id})" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        casesTableBody.appendChild(row);
    });
}

// Case actions
function editCase(id) {
    const caseItem = casesData.find(c => c.id === id);
    if (caseItem) {
        showNotification(`Editando caso: ${caseItem.title}`, 'info');
        // In a real application, this would open an edit modal
    }
}

function viewCase(id) {
    const caseItem = casesData.find(c => c.id === id);
    if (caseItem) {
        showNotification(`Visualizando caso: ${caseItem.title}`, 'info');
        // In a real application, this would open a detailed view
    }
}

function deleteCase(id) {
    if (confirm('Tem certeza que deseja excluir este caso?')) {
        const index = casesData.findIndex(c => c.id === id);
        if (index > -1) {
            const deletedCase = casesData.splice(index, 1)[0];
            populateCasesTable();
            showNotification(`Caso "${deletedCase.title}" excluído com sucesso!`, 'success');
        }
    }
}

// Utility functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'info': '#3b82f6'
    };
    return colors[type] || colors.info;
}

// Initialize charts (placeholder)
function initializeCharts() {
    // In a real application, you would initialize actual charts here
    // using libraries like Chart.js, D3.js, or similar
    console.log('Charts initialized (placeholder)');
}

// Initialize notifications
function initializeNotifications() {
    // In a real application, you would load notifications from the server
    // and update the notification badge
    console.log('Notifications initialized');
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            // In a real application, you would filter the current view based on the search term
            console.log('Searching for:', searchTerm);
        });
    }
}

// Calendar functionality
function initializeCalendar() {
    const calendarDays = document.querySelectorAll('.calendar-day:not(.header)');
    calendarDays.forEach(day => {
        day.addEventListener('click', function() {
            if (!this.classList.contains('header')) {
                showNotification(`Selecionado dia ${this.textContent}`, 'info');
            }
        });
    });
}

// Mobile menu toggle
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('open');
}

// Add mobile menu button if needed
function addMobileMenuButton() {
    if (window.innerWidth <= 768) {
        const header = document.querySelector('.header-left');
        if (header && !header.querySelector('.mobile-menu-btn')) {
            const menuBtn = document.createElement('button');
            menuBtn.className = 'mobile-menu-btn btn-icon';
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            menuBtn.addEventListener('click', toggleMobileMenu);
            header.insertBefore(menuBtn, header.firstChild);
        }
    }
}

// Handle window resize
window.addEventListener('resize', function() {
    addMobileMenuButton();
});

// Initialize mobile features
document.addEventListener('DOMContentLoaded', function() {
    addMobileMenuButton();
    initializeSearch();
    initializeCalendar();
});

// Add CSS for notifications animation
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.notification-close {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
    padding: 0.25rem;
    margin-left: 1rem;
}

.mobile-menu-btn {
    display: none;
}

@media (max-width: 768px) {
    .mobile-menu-btn {
        display: block;
        margin-right: 1rem;
    }
}
`;

document.head.appendChild(notificationStyles);

// Export functions for global access
window.editCase = editCase;
window.viewCase = viewCase;
window.deleteCase = deleteCase;
window.toggleMobileMenu = toggleMobileMenu;