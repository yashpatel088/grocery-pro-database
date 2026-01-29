// Global Variables and Initialization
let currentUser = null;
let currentTheme = 'light';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load theme preference
    loadTheme();
    
    // Check user authentication
    checkUserAuth();
    
    // Initialize sample data if not exists
    initializeSampleData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load page-specific content
    loadPageContent();
}

// Theme Management
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    
    const themeIcon = document.getElementById('theme-icon');
    if (themeIcon) {
        themeIcon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// User Authentication
function checkUserAuth() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateNavbar();
        
        // Show dashboard if on homepage
        if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
            showDashboard();
        }
    }
}

function updateNavbar() {
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const userDropdown = document.getElementById('userDropdown');
    const welcomeText = document.getElementById('welcomeText');
    
    if (currentUser && loginLink && registerLink && userDropdown && welcomeText) {
        loginLink.style.display = 'none';
        registerLink.style.display = 'none';
        userDropdown.style.display = 'flex';
        welcomeText.textContent = `Welcome, ${currentUser.name}`;
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    window.location.href = 'index.html';
}

function showLoginPrompt() {
    if (!currentUser) {
        window.location.href = 'login.html';
    }
}

// Dashboard Management
function showDashboard() {
    const heroSection = document.getElementById('heroSection');
    const customerDashboard = document.getElementById('customerDashboard');
    
    if (heroSection && customerDashboard) {
        heroSection.style.display = 'none';
        customerDashboard.style.display = 'block';
    }
}

function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const isVisible = section.style.display !== 'none';
        
        // Hide all sections first (mealPlanner removed)
        const sections = ['groceryList', 'expenseTracker'];
        sections.forEach(id => {
            const elem = document.getElementById(id);
            if (elem) elem.style.display = 'none';
        });
        
        // Show the selected section if it wasn't visible
        if (!isVisible) {
            section.style.display = 'block';
            
            // Load section-specific content
            switch(sectionId) {
                case 'groceryList':
                    loadGroceryList();
                    break;
                case 'expenseTracker':
                    loadExpenseTracker();
                    break;
            }
        }
    }
}

// Sample Data Initialization
function initializeSampleData() {
    // Initialize sample shops if not exists
    if (!localStorage.getItem('shopDirectory')) {
        const sampleShops = [
            {
                id: 'shop_sample_1',
                shopName: 'Fresh Mart Grocery',
                ownerName: 'Rajesh Kumar',
                address: '123 Main Street, City Center, Mumbai - 400001',
                phone: '+91 98765 43210',
                email: 'contact@freshmart.com',
                category: 'grocery',
                rating: 4.5,
                openingHours: '8:00 AM - 10:00 PM',
                description: 'Your neighborhood grocery store with fresh vegetables, fruits, and daily essentials.',
                services: ['delivery', 'digital'],
                products: [
                    { id: 'p1', name: 'Tomatoes', price: 40, category: 'vegetables', stock: 50 },
                    { id: 'p2', name: 'Onions', price: 30, category: 'vegetables', stock: 100 },
                    { id: 'p3', name: 'Milk', price: 60, category: 'dairy', stock: 25 }
                ],
                offers: [
                    { id: 'o1', title: '20% Off on Vegetables', description: 'Fresh vegetables at discounted prices', discount: 20, expiry: '2024-12-31' }
                ]
            },
            {
                id: 'shop_sample_2',
                shopName: 'Organic Valley',
                ownerName: 'Priya Sharma',
                address: '456 Green Avenue, Eco Park, Delhi - 110001',
                phone: '+91 87654 32109',
                email: 'info@organicvalley.com',
                category: 'organic',
                rating: 4.8,
                openingHours: '7:00 AM - 9:00 PM',
                description: 'Premium organic products for health-conscious families.',
                services: ['delivery', 'online', 'card'],
                products: [
                    { id: 'p4', name: 'Organic Apples', price: 120, category: 'fruits', stock: 30 },
                    { id: 'p5', name: 'Organic Rice', price: 80, category: 'grains', stock: 20 }
                ],
                offers: [
                    { id: 'o2', title: '15% Off on Organic Fruits', description: 'Certified organic fruits', discount: 15, expiry: '2024-12-25' }
                ]
            },
            {
                id: 'shop_sample_3',
                shopName: 'SuperMart Express',
                ownerName: 'Amit Patel',
                address: '789 Commercial Complex, Business District, Bangalore - 560001',
                phone: '+91 76543 21098',
                email: 'support@supermart.com',
                category: 'supermarket',
                rating: 4.2,
                openingHours: '24/7',
                description: 'One-stop supermarket for all your grocery and household needs.',
                services: ['delivery', 'online', 'card', 'digital'],
                products: [
                    { id: 'p6', name: 'Bread', price: 25, category: 'other', stock: 40 },
                    { id: 'p7', name: 'Eggs', price: 80, category: 'dairy', stock: 60 }
                ],
                offers: []
            }
        ];
        
        localStorage.setItem('shopDirectory', JSON.stringify(sampleShops));
    }
    
    // Initialize sample sale alerts
    if (!localStorage.getItem('saleAlerts')) {
        const sampleAlerts = [
            {
                id: 'alert_1',
                title: '🥕 Fresh Vegetables Sale',
                description: 'Up to 30% off on fresh vegetables at Fresh Mart',
                shopName: 'Fresh Mart Grocery',
                discount: '30%',
                validUntil: '2024-12-31'
            },
            {
                id: 'alert_2',
                title: '🍎 Organic Fruit Festival',
                description: 'Special prices on certified organic fruits',
                shopName: 'Organic Valley',
                discount: '25%',
                validUntil: '2024-12-25'
            },
            {
                id: 'alert_3',
                title: '🛒 Weekend Mega Sale',
                description: 'Flat 20% off on all grocery items this weekend',
                shopName: 'SuperMart Express',
                discount: '20%',
                validUntil: '2024-12-15'
            }
        ];
        
        localStorage.setItem('saleAlerts', JSON.stringify(sampleAlerts));
    }
}

// Shop Directory Functions
function loadShopDirectory() {
    const shops = JSON.parse(localStorage.getItem('shopDirectory') || '[]');
    const shopGrid = document.getElementById('shopGrid');
    
    if (shopGrid) {
        if (shops.length === 0) {
            shopGrid.innerHTML = '<p class="text-center">No shops available yet.</p>';
            return;
        }
        
        shopGrid.innerHTML = shops.map(shop => `
            <div class="shop-card">
                <div class="shop-header">
                    <h3>${shop.shopName}</h3>
                    <div class="shop-rating">${shop.rating.toFixed(1)} ⭐</div>
                </div>
                <div class="shop-info">
                    <p><i class="fas fa-user"></i> <strong>Owner:</strong> ${shop.ownerName}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${shop.address}</p>
                    <p><i class="fas fa-phone"></i> ${shop.phone}</p>
                    <p><i class="fas fa-tag"></i> <span class="badge badge-primary">${shop.category}</span></p>
                    ${shop.openingHours ? `<p><i class="fas fa-clock"></i> ${shop.openingHours}</p>` : ''}
                </div>
                <div class="shop-actions">
                    <button class="btn btn-sm btn-primary" onclick="viewShopProducts('${shop.id}')">
                        <i class="fas fa-eye"></i> View Products
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="viewShopOffers('${shop.id}')">
                        <i class="fas fa-percent"></i> View Offers
                    </button>
                    <button class="btn btn-sm btn-success" onclick="addToFavorites('${shop.id}')">
                        <i class="fas fa-heart"></i> Favorite
                    </button>
                </div>
            </div>
        `).join('');
    }
}

function filterShops() {
    const categoryFilter = document.getElementById('categoryFilter');
    const shops = JSON.parse(localStorage.getItem('shopDirectory') || '[]');
    
    if (categoryFilter) {
        const selectedCategory = categoryFilter.value;
        const filteredShops = selectedCategory === 'all' 
            ? shops 
            : shops.filter(shop => shop.category === selectedCategory);
        
        const shopGrid = document.getElementById('shopGrid');
        if (shopGrid) {
            shopGrid.innerHTML = filteredShops.map(shop => `
                <div class="shop-card">
                    <div class="shop-header">
                        <h3>${shop.shopName}</h3>
                        <div class="shop-rating">${shop.rating.toFixed(1)} ⭐</div>
                    </div>
                    <div class="shop-info">
                        <p><i class="fas fa-user"></i> <strong>Owner:</strong> ${shop.ownerName}</p>
                        <p><i class="fas fa-map-marker-alt"></i> ${shop.address}</p>
                        <p><i class="fas fa-phone"></i> ${shop.phone}</p>
                        <p><i class="fas fa-tag"></i> <span class="badge badge-primary">${shop.category}</span></p>
                        ${shop.openingHours ? `<p><i class="fas fa-clock"></i> ${shop.openingHours}</p>` : ''}
                    </div>
                    <div class="shop-actions">
                        <button class="btn btn-sm btn-primary" onclick="viewShopProducts('${shop.id}')">
                            <i class="fas fa-eye"></i> View Products
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="viewShopOffers('${shop.id}')">
                            <i class="fas fa-percent"></i> View Offers
                        </button>
                        <button class="btn btn-sm btn-success" onclick="addToFavorites('${shop.id}')">
                            <i class="fas fa-heart"></i> Favorite
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
}

// Shop Actions
function viewShopProducts(shopId) {
    const shops = JSON.parse(localStorage.getItem('shopDirectory') || '[]');
    const shop = shops.find(s => s.id === shopId);
    
    if (shop) {
        const products = shop.products || [];
        let productList = products.length > 0 
            ? products.map(p => `• ${p.name} - ₹${p.price} (Stock: ${p.stock})`).join('\n')
            : 'No products available';
        
        alert(`Products at ${shop.shopName}:\n\n${productList}`);
    }
}

function viewShopOffers(shopId) {
    const shops = JSON.parse(localStorage.getItem('shopDirectory') || '[]');
    const shop = shops.find(s => s.id === shopId);
    
    if (shop) {
        const offers = shop.offers || [];
        let offerList = offers.length > 0 
            ? offers.map(o => `• ${o.title} (${o.discount}% off)\n  ${o.description}\n  Valid until: ${new Date(o.expiry).toLocaleDateString()}`).join('\n\n')
            : 'No offers available';
        
        alert(`Current Offers at ${shop.shopName}:\n\n${offerList}`);
    }
}

function addToFavorites(shopId) {
    if (!currentUser) {
        alert('Please login to add favorites!');
        return;
    }
    
    const favorites = JSON.parse(localStorage.getItem(`favorites_${currentUser.id}`) || '[]');
    
    if (!favorites.includes(shopId)) {
        favorites.push(shopId);
        localStorage.setItem(`favorites_${currentUser.id}`, JSON.stringify(favorites));
        alert('Shop added to favorites!');
    } else {
        alert('Shop is already in your favorites!');
    }
}

// Sale Alerts
function loadSaleAlerts() {
    const alerts = JSON.parse(localStorage.getItem('saleAlerts') || '[]');
    const alertGrid = document.getElementById('alertGrid');
    
    if (alertGrid) {
        if (alerts.length === 0) {
            alertGrid.innerHTML = '<p class="text-center">No current deals available.</p>';
            return;
        }
        
        alertGrid.innerHTML = alerts.map(alert => `
            <div class="alert-card">
                <h3>${alert.title}</h3>
                <p>${alert.description}</p>
                <div class="alert-details">
                    <strong>${alert.discount} OFF</strong>
                    <br>
                    <small>Valid until: ${new Date(alert.validUntil).toLocaleDateString()}</small>
                </div>
            </div>
        `).join('');
    }
}

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Event Listeners Setup
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // Modal close on outside click
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// Page Content Loading
function loadPageContent() {
    // Load content based on current page
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        loadShopDirectory();
        loadSaleAlerts();
    }
}

// User Status Check for Shop Listing Page
function checkUserStatus() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    if (!currentUser.id) {
        // User not logged in, show login links
        const loginLink = document.getElementById('loginLink');
        const userDropdown = document.getElementById('userDropdown');
        
        if (loginLink && userDropdown) {
            loginLink.style.display = 'block';
            userDropdown.style.display = 'none';
        }
    } else {
        // User logged in, update navbar
        updateNavbar();
    }
}

// Global functions for HTML onclick handlers
window.toggleTheme = toggleTheme;
window.logout = logout;
window.showLoginPrompt = showLoginPrompt;
window.toggleSection = toggleSection;
window.scrollToSection = scrollToSection;
window.filterShops = filterShops;
window.viewShopProducts = viewShopProducts;
window.viewShopOffers = viewShopOffers;
window.addToFavorites = addToFavorites;
window.closeModal = closeModal;
window.checkUserStatus = checkUserStatus;
