// ===== LAPTOP HUB - MAIN JAVASCRIPT =====

// ???? ???? ?????? ??? ??
document.addEventListener('DOMContentLoaded', function() {
    console.log('?? LaptopHub Started!');
    
    // 1. ???? ???? ???? ??????
    setupMobileMenu();
    
    // 2. ???? ???? ????? ??? ????
    setupCart();
    
    // 3. ???????? ???????
    loadFeaturedProducts();
    
    // 4. ???? ???? ??????
    setupForms();
    
    // 5. ????? ??? ???? ?? ????
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

// ===== 1. ???? ?????? =====
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.innerHTML = navLinks.classList.contains('active') ? 
                '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });
    }
}

// ===== 2. ????? ??? ???? =====
function setupCart() {
    // ???????? ??? ???? ?? localStorage
    let cart = JSON.parse(localStorage.getItem('laptophub_cart')) || [];
    
    // ????? ??? ??? ????? ??? ????
    updateCartCount(cart.length);
    
    // ???? ??? ???????? "?????? ?? ??? ????"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart') || 
            e.target.closest('.add-to-cart')) {
            
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                const product = {
                    id: productCard.dataset.id || Date.now(),
                    name: productCard.querySelector('h3').textContent,
                    price: parseFloat(productCard.querySelector('.price').textContent.replace('$', '')),
                    image: productCard.querySelector('img')?.src || '',
                    quantity: 1
                };
                
                addToCart(product);
                showNotification('? ????? ?? ??? ???? ????? ??!');
            }
        }
    });
}

// ?????? ?? ??? ????
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('laptophub_cart')) || [];
    
    // ?? ?? ??? ????? ?? ??? ??? ??? ???
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }
    
    // ????? ?? localStorage
    localStorage.setItem('laptophub_cart', JSON.stringify(cart));
    
    // ????? ?????
    updateCartCount(cart.length);
}

// ????? ??? ??? ????
function updateCartCount(count) {
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'inline' : 'none';
    });
}

// ===== 3. ???????? ??????? =====
function loadFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    // ??????? ?????
    const products = [
        {
            id: 1,
            name: "MacBook Pro 16\"",
            price: 1999.99,
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
            description: "M3 Pro, 18GB RAM, 512GB SSD"
        },
        {
            id: 2,
            name: "Razer Blade 15",
            price: 2499.99,
            image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302",
            description: "RTX 3080, 32GB RAM, 1TB SSD"
        },
        {
            id: 3,
            name: "Dell XPS 13",
            price: 1299.99,
            image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",
            description: "Intel i7, 16GB RAM, 512GB SSD"
        },
        {
            id: 4,
            name: "Logitech MX Master 3S",
            price: 99.99,
            image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
            description: "Wireless Mouse, 8000 DPI"
        }
    ];
    
    // ????? HTML ???????
    container.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="price">$${product.price.toFixed(2)}</div>
                <button class="btn add-to-cart">
                    <i class="fas fa-cart-plus"></i> ?????? ?? ???
                </button>
            </div>
        </div>
    `).join('');
}

// ===== 4. ???? ???? ?????? =====
function setupForms() {
    // ??? ????? ?? ???????
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (email) {
                // ?? ???? ?????? ????? ?? ???? ????? ????
                showNotification('?? ????? ?? ????? ???!');
                this.reset();
            }
        });
    }
    
    // ??? ??????
    const checkoutForm = document.querySelector('.checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // ?????????? ????
            const name = this.querySelector('input[name="name"]').value;
            const card = this.querySelector('input[name="card"]').value;
            
            if (!name || !card) {
                showNotification('? ???? ??? ?????? ?? ?? ????!', 'error');
                return;
            }
            
            // ????????? ??????
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ?? ??? ??????...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('? ?????? ????! ????? ??? ??? ??.', 'success');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // ??? ???? ??? ????
                localStorage.removeItem('laptophub_cart');
                updateCartCount(0);
                
                // ???????? ?? ???? ?????
                setTimeout(() => {
                    window.location.href = 'order-confirmation.html';
                }, 1500);
            }, 2000);
        });
    }
}

// ===== 5. ????? ?????????? =====
function showNotification(message, type = 'success') {
    // ??? ?????????? ????? ???? ????? ???? ??
    const oldNotification = document.querySelector('.notification');
    if (oldNotification) oldNotification.remove();
    
    // ????? ?????????? ????
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // ?????????? CSS
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease;
    `;
    
    // ????? ???? ?? ????
    document.body.appendChild(notification);
    
    // ???? ????
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.remove();
    });
    
    // ???????? ??? ??? ??? ?? 5 ?????
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    // ????? ???? ?????????? ??? ???? ?????
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== 6. ????? ???? =====
function formatPrice(price) {
    return '$' + parseFloat(price).toFixed(2);
}

function getCartTotal() {
    const cart = JSON.parse(localStorage.getItem('laptophub_cart')) || [];
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// ===== 7. ????? ????? =====
function setupAdminLogin() {
    const loginForm = document.getElementById('adminLoginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = this.querySelector('input[name="username"]').value;
            const password = this.querySelector('input[name="password"]').value;
            
            // ?? ???? ?????? ????? ?? ???? ?? ???????
            if (username === 'admin' && password === 'admin123') {
                localStorage.setItem('admin_logged_in', 'true');
                showNotification('? ???? ????! ?? ??? ??????...');
                
                setTimeout(() => {
                    window.location.href = 'admin/dashboard.html';
                }, 1500);
            } else {
                showNotification('? ??? ?????? ?? ??? ???? ??????!', 'error');
            }
        });
    }
}

// ?? ???? ????? ?????
function checkAdminAuth() {
    if (window.location.pathname.includes('/admin/') && 
        !window.location.pathname.includes('/admin/login.html')) {
        
        const isLoggedIn = localStorage.getItem('admin_logged_in');
        if (isLoggedIn !== 'true') {
            window.location.href = 'login.html';
        }
    }
}

// ????? ?? ?????
checkAdminAuth();