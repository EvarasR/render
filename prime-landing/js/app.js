// Demo Users Data
const demoUsers = {
    admin: {
        id: 'admin',
        name: 'Admin User',
        email: 'admin@prime.demo',
        role: 'admin',
        avatar: 'fas fa-user-shield'
    },
    prime1: {
        id: 'prime1',
        name: 'María González',
        email: 'maria@prime.demo',
        role: 'prime',
        membershipExpiry: '15/12/2025',
        avatar: 'fas fa-crown'
    },
    prime2: {
        id: 'prime2',
        name: 'Juan Pérez',
        email: 'juan@prime.demo',
        role: 'prime',
        membershipExpiry: '20/03/2025',
        avatar: 'fas fa-crown'
    },
    basic: {
        id: 'basic',
        name: 'Laura Martínez',
        email: 'laura@prime.demo',
        role: 'basic',
        avatar: 'fas fa-user'
    }
};

// Ecommerce Products Data
const products = [
    {
        id: 1,
        name: 'Echo Dot (5th Gen)',
        price: 49.99,
        image: 'https://picsum.photos/300/300?random=20',
        prime: true
    },
    {
        id: 2,
        name: 'Fire TV Stick 4K',
        price: 54.99,
        image: 'https://picsum.photos/300/300?random=21',
        prime: true
    },
    {
        id: 3,
        name: 'Kindle Paperwhite',
        price: 139.99,
        image: 'https://picsum.photos/300/300?random=22',
        prime: true
    },
    {
        id: 4,
        name: 'Amazon Smart Plug',
        price: 24.99,
        image: 'https://picsum.photos/300/300?random=23',
        prime: true
    },
    {
        id: 5,
        name: 'Blink Video Doorbell',
        price: 59.99,
        image: 'https://picsum.photos/300/300?random=24',
        prime: false
    },
    {
        id: 6,
        name: 'Ring Alarm Kit',
        price: 199.99,
        image: 'https://picsum.photos/300/300?random=25',
        prime: true
    }
];

// Current logged in user
let currentUser = null;

// Modal Functions
function showLoginModal() {
    document.getElementById('loginModal').classList.add('active');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('active');
}

function closeDashboardModal() {
    document.getElementById('dashboardModal').classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const dashboardModal = document.getElementById('dashboardModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === dashboardModal) {
        closeDashboardModal();
    }
}

// Login Function
function loginUser(userId) {
    currentUser = demoUsers[userId];
    closeLoginModal();
    showDashboard();
}

// Show Dashboard based on user role
function showDashboard() {
    const dashboardContainer = document.getElementById('dashboardContainer');
    let dashboardHTML = '';

    if (currentUser.role === 'admin') {
        dashboardHTML = generateAdminDashboard();
    } else if (currentUser.role === 'prime') {
        dashboardHTML = generatePrimeDashboard();
    } else {
        dashboardHTML = generateBasicDashboard();
    }

    dashboardContainer.innerHTML = dashboardHTML;
    document.getElementById('dashboardModal').classList.add('active');
}

// Generate Admin Dashboard
function generateAdminDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-user-info">
                <div class="user-avatar admin">
                    <i class="${currentUser.avatar}"></i>
                </div>
                <div>
                    <h2>${currentUser.name}</h2>
                    <p>${currentUser.email}</p>
                </div>
            </div>
            <button class="btn-secondary" onclick="logout()">Cerrar Sesión</button>
        </div>

        <div class="admin-panel">
            <h4><i class="fas fa-shield-alt"></i> Panel de Administrador</h4>
            <div class="admin-stats">
                <div class="stat-card">
                    <h3>2,543</h3>
                    <p>Usuarios Totales</p>
                </div>
                <div class="stat-card">
                    <h3>1,892</h3>
                    <p>Miembros Prime</p>
                </div>
                <div class="stat-card">
                    <h3>$45.2K</h3>
                    <p>Ingresos Mes</p>
                </div>
                <div class="stat-card">
                    <h3>156</h3>
                    <p>Nuevos Hoy</p>
                </div>
            </div>
        </div>

        <div class="ecommerce-section">
            <h3><i class="fas fa-box"></i> Gestión de Productos</h3>
            <div class="products-grid">
                ${products.map(product => `
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}">
                        <h4>${product.name}</h4>
                        <p class="price">$${product.price}</p>
                        ${product.prime ? '<span class="badge badge-prime">Prime</span>' : ''}
                        <button class="btn-add-cart" style="margin-top: 10px;">
                            <i class="fas fa-edit"></i> Editar
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="ecommerce-section" style="margin-top: 40px;">
            <h3><i class="fas fa-users"></i> Gestión de Usuarios</h3>
            <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 15px;">
                <table style="width: 100%; text-align: left;">
                    <thead>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);">
                            <th style="padding: 10px;">Usuario</th>
                            <th style="padding: 10px;">Email</th>
                            <th style="padding: 10px;">Tipo</th>
                            <th style="padding: 10px;">Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <td style="padding: 10px;">María González</td>
                            <td style="padding: 10px;">maria@prime.demo</td>
                            <td style="padding: 10px;"><span class="badge badge-prime">Prime</span></td>
                            <td style="padding: 10px; color: #10B981;">Activo</td>
                        </tr>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <td style="padding: 10px;">Juan Pérez</td>
                            <td style="padding: 10px;">juan@prime.demo</td>
                            <td style="padding: 10px;"><span class="badge badge-prime">Prime</span></td>
                            <td style="padding: 10px; color: #10B981;">Activo</td>
                        </tr>
                        <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                            <td style="padding: 10px;">Laura Martínez</td>
                            <td style="padding: 10px;">laura@prime.demo</td>
                            <td style="padding: 10px;"><span class="badge badge-basic">Básico</span></td>
                            <td style="padding: 10px; color: #10B981;">Activo</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Generate Prime Member Dashboard
function generatePrimeDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-user-info">
                <div class="user-avatar prime">
                    <i class="${currentUser.avatar}"></i>
                </div>
                <div>
                    <h2>${currentUser.name}</h2>
                    <p>${currentUser.email}</p>
                </div>
            </div>
            <button class="btn-secondary" onclick="logout()">Cerrar Sesión</button>
        </div>

        <div class="prime-status">
            <h4><i class="fas fa-crown"></i> Miembro Prime Activo</h4>
            <p>Tu membresía Prime incluye todos los beneficios premium</p>
            <div class="expiry-date">
                <i class="fas fa-calendar-alt"></i> Expira: ${currentUser.membershipExpiry}
            </div>
        </div>

        <div class="dashboard-stats">
            <div class="stat-card">
                <h3>∞</h3>
                <p>Streaming Ilimitado</p>
            </div>
            <div class="stat-card">
                <h3>24</h3>
                <p>Películas Vistas</p>
            </div>
            <div class="stat-card">
                <h3>156</h3>
                <p>Horas Reproducidas</p>
            </div>
            <div class="stat-card">
                <h3>12</h3>
                <p>Envíos Gratis</p>
            </div>
        </div>

        <div class="ecommerce-section">
            <h3><i class="fas fa-shopping-cart"></i> Recomendados para Ti</h3>
            <div class="products-grid">
                ${products.filter(p => p.prime).map(product => `
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}">
                        <h4>${product.name}</h4>
                        <p class="price">$${product.price}</p>
                        <span class="badge badge-prime">Envío GRATIS</span>
                        <button class="btn-add-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Añadir al Carrito
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="ecommerce-section" style="margin-top: 40px;">
            <h3><i class="fas fa-play-circle"></i> Continuar Viendo</h3>
            <div class="products-grid">
                <div class="product-card">
                    <img src="https://picsum.photos/300/200?random=30" alt="Serie">
                    <h4>The Boys - S4E3</h4>
                    <p class="price" style="font-size: 14px; color: rgba(255,255,255,0.7);">Progreso: 45%</p>
                    <button class="btn-add-cart">
                        <i class="fas fa-play"></i> Continuar
                    </button>
                </div>
                <div class="product-card">
                    <img src="https://picsum.photos/300/200?random=31" alt="Película">
                    <h4>Jacks Ryan - S3E1</h4>
                    <p class="price" style="font-size: 14px; color: rgba(255,255,255,0.7);">Progreso: 78%</p>
                    <button class="btn-add-cart">
                        <i class="fas fa-play"></i> Continuar
                    </button>
                </div>
                <div class="product-card">
                    <img src="https://picsum.photos/300/200?random=32" alt="Documental">
                    <h4>Planet Earth III</h4>
                    <p class="price" style="font-size: 14px; color: rgba(255,255,255,0.7);">Progreso: 23%</p>
                    <button class="btn-add-cart">
                        <i class="fas fa-play"></i> Continuar
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Generate Basic User Dashboard
function generateBasicDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-user-info">
                <div class="user-avatar basic">
                    <i class="${currentUser.avatar}"></i>
                </div>
                <div>
                    <h2>${currentUser.name}</h2>
                    <p>${currentUser.email}</p>
                </div>
            </div>
            <button class="btn-secondary" onclick="logout()">Cerrar Sesión</button>
        </div>

        <div style="background: rgba(255, 215, 0, 0.1); padding: 20px; border-radius: 15px; margin-bottom: 30px; border: 1px solid #FFD700;">
            <h4 style="color: #FFD700; margin-bottom: 10px;">
                <i class="fas fa-star"></i> ¡Actualiza a Prime!
            </h4>
            <p>Obtén acceso ilimitado, envíos gratis y mucho más por solo $9.99/mes</p>
            <button class="btn-primary" style="margin-top: 15px;" onclick="scrollToSection('planes')">
                Ver Planes Prime
            </button>
        </div>

        <div class="dashboard-stats">
            <div class="stat-card">
                <h3>HD</h3>
                <p>Calidad Disponible</p>
            </div>
            <div class="stat-card">
                <h3>5</h3>
                <p>Películas Vistas</p>
            </div>
            <div class="stat-card">
                <h3>32</h3>
                <p>Horas Reproducidas</p>
            </div>
            <div class="stat-card">
                <h3>0</h3>
                <p>Envíos Gratis</p>
            </div>
        </div>

        <div class="ecommerce-section">
            <h3><i class="fas fa-film"></i> Catálogo Disponible (Con Anuncios)</h3>
            <div class="products-grid">
                ${products.slice(0, 3).map(product => `
                    <div class="product-card">
                        <img src="${product.image}" alt="${product.name}">
                        <h4>${product.name}</h4>
                        <p class="price">$${product.price}</p>
                        <button class="btn-add-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-cart-plus"></i> Añadir al Carrito
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="ecommerce-section" style="margin-top: 40px;">
            <h3><i class="fas fa-play-circle"></i> Último Visto</h3>
            <div class="products-grid">
                <div class="product-card">
                    <img src="https://picsum.photos/300/200?random=40" alt="Serie">
                    <h4>Serie Básica 1</h4>
                    <p class="price" style="font-size: 14px; color: rgba(255,255,255,0.7);">Episodio 3</p>
                    <button class="btn-add-cart">
                        <i class="fas fa-play"></i> Ver Ahora
                    </button>
                </div>
                <div class="product-card">
                    <img src="https://picsum.photos/300/200?random=41" alt="Película">
                    <h4>Película Básica</h4>
                    <p class="price" style="font-size: 14px; color: rgba(255,255,255,0.7);">Completada</p>
                    <button class="btn-add-cart">
                        <i class="fas fa-redo"></i> Ver de Nuevo
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Logout Function
function logout() {
    currentUser = null;
    closeDashboardModal();
    alert('Sesión cerrada correctamente');
}

// Add to Cart Function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`¡${product.name} añadido al carrito!`);
    }
}

// Select Plan Function
function selectPlan(planType) {
    let message = '';
    switch(planType) {
        case 'basico':
            message = 'Has seleccionado el plan Básico. ¡Disfruta del contenido gratuito!';
            break;
        case 'prime':
            message = '¡Excelente elección! Comienza tu prueba gratis de 30 días del plan Prime.';
            break;
        case 'anual':
            message = 'Has seleccionado el plan Anual. ¡Ahorras 2 meses de suscripción!';
            break;
    }
    alert(message + '\n\nEsta es una demo, no se realizará ningún cargo.');
}

// Scroll to Section Function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize animations on scroll
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add fade-in animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

console.log('Prime Landing Page Loaded Successfully! 🎬');
console.log('Demo Users Available:', Object.keys(demoUsers));
