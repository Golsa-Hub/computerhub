// ===== LAPTOP HUB - CART SYSTEM =====

class CartSystem {
    constructor() {
        this.cart = this.loadCart();
        this.init();
    }
    
    // ???????? ??? ???? ?? localStorage
    loadCart() {
        return JSON.parse(localStorage.getItem('laptophub_cart')) || [];
    }
    
    // ????? ??? ???? ?? localStorage
    saveCart() {
        localStorage.setItem('laptophub_cart', JSON.stringify(this.cart));
    }
    
    // ???????? ?????
    init() {
        this.updateCartDisplay();
        this.setupEventListeners();
        this.updateCartCount();
    }
    
    // ????? ????? ??? ????
    updateCartDisplay() {
        if (!document.querySelector('.cart-items')) return;
        
        const cartItemsContainer = document.querySelector('.cart-items');
        const emptyCart = document.querySelector('.empty-cart');
        const cartTotal = document.querySelector('.cart-total');
        
        if (this.cart.length === 0) {
            if (cartItemsContainer) cartItemsContainer.innerHTML = '';
            if (emptyCart) emptyCart.style.display = 'block';
            if (cartTotal) cartTotal.style.display = 'none';
            return;
        }
        
        if (emptyCart) emptyCart.style.display = 'none';
        if (cartTotal) cartTotal.style.display = 'block';
        
        // ????? HTML ???????? ??? ????
        let html = '';
        let subtotal = 0;
        
        this.cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            html += `
                <div class="cart-item" data-index="${index}">
                    <div class="cart-item-image">
                        <img src="${item.image || 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853'}" 
                             alt="${item.name}" 
                             onerror="this.src='https://images.unsplash.com/photo-1496181133206-80ce9b88a853'">
                    </div>
                    
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p class="item-price">$${item.price.toFixed(2)}</p>
                        <div class="item-actions">
                            <button class="btn-qty minus" data-index="${index}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="qty-input" value="${item.quantity}" 
                                   min="1" max="99" data-index="${index}">
                            <button class="btn-qty plus" data-index="${index}">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button class="btn-remove" data-index="${index}">
                                <i class="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                    
                    <div class="cart-item-total">
                        <span class="total-price">$${itemTotal.toFixed(2)}</span>
                    </div>
                </div>
            `;
        });
        
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = html;
        }
        
        // ????? ???? ??
        this.updateCartTotal(subtotal);
    }
    
    // ????? ???? ??
    updateCartTotal(subtotal) {
        const tax = subtotal * 0.1; // 10% tax
        const shipping = subtotal > 500 ? 0 : 29.99;
        const total = subtotal + tax + shipping;
        
        document.querySelectorAll('.subtotal-price').forEach(el => {
            el.textContent = `$${subtotal.toFixed(2)}`;
        });
        
        document.querySelectorAll('.tax-price').forEach(el => {
            el.textContent = `$${tax.toFixed(2)}`;
        });
        
        document.querySelectorAll('.shipping-price').forEach(el => {
            el.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
        });
        
        document.querySelectorAll('.total-price').forEach(el => {
            if (!el.classList.contains('item-total')) {
                el.textContent = `$${total.toFixed(2)}`;
            }
        });
        
        // ????? ???? checkout
        document.querySelectorAll('.checkout-btn').forEach(btn => {
            if (btn.classList.contains('checkout-btn')) {
                btn.innerHTML = `<i class="fas fa-lock"></i> Checkout - $${total.toFixed(2)}`;
            }
        });
    }
    
    // ????? ????? ??? ????
    updateCartCount() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = totalItems;
            el.style.display = totalItems > 0 ? 'inline' : 'none';
        });
    }
    
    // ????? ???? ?????
    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: product.quantity || 1
            });
        }
        
        this.saveCart();
        this.updateCartDisplay();
        this.updateCartCount();
        
        this.showNotification('? Product added to cart!', 'success');
    }
    
    // ??? ?????
    removeItem(index) {
        if (index >= 0 && index < this.cart.length) {
            this.cart.splice(index, 1);
            this.saveCart();
            this.updateCartDisplay();
            this.updateCartCount();
            
            this.showNotification('??? Product removed from cart', 'info');
        }
    }
    
    // ????? ????? ?????
    updateQuantity(index, newQuantity) {
        if (index >= 0 && index < this.cart.length) {
            if (newQuantity < 1) {
                this.removeItem(index);
                return;
            }
            
            this.cart[index].quantity = parseInt(newQuantity);
            this.saveCart();
            this.updateCartDisplay();
            this.updateCartCount();
        }
    }
    
    // ??? ???? ?? ??? ????
    clearCart() {
        if (confirm('Are you sure you want to clear your cart?')) {
            this.cart = [];
            this.saveCart();
            this.updateCartDisplay();
            this.updateCartCount();
            
            this.showNotification('?? Cart cleared', 'info');
        }
    }
    
    // ????? ?? ????
    getTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    
    // ????? ???????
    getItemCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }
    
    // ?????????? event listeners
    setupEventListeners() {
        // ??? ????
        document.addEventListener('click', (e) => {
            if (e.target.closest('.btn-remove')) {
                const index = parseInt(e.target.closest('.btn-remove').dataset.index);
                this.removeItem(index);
            }
            
            // ?? ???? ?????
            if (e.target.closest('.minus')) {
                const index = parseInt(e.target.closest('.minus').dataset.index);
                const currentQty = this.cart[index].quantity;
                this.updateQuantity(index, currentQty - 1);
            }
            
            // ????? ???? ?????
            if (e.target.closest('.plus')) {
                const index = parseInt(e.target.closest('.plus').dataset.index);
                const currentQty = this.cart[index].quantity;
                this.updateQuantity(index, currentQty + 1);
            }
            
            // ??? ???? ?? ???
            if (e.target.closest('.clear-cart')) {
                this.clearCart();
            }
        });
        
        // ????? ????? ?? ???? input
        document.addEventListener('change', (e) => {
            if (e.target.classList.contains('qty-input')) {
                const index = parseInt(e.target.dataset.index);
                const newQty = parseInt(e.target.value);
                
                if (!isNaN(newQty) && newQty >= 1) {
                    this.updateQuantity(index, newQty);
                } else {
                    e.target.value = this.cart[index].quantity;
                }
            }
        });
        
        // ????? ????
        document.addEventListener('click', (e) => {
            if (e.target.closest('.continue-shopping')) {
                window.location.href = 'products.html';
            }
            
            // ????? ?? checkout
            if (e.target.closest('.checkout-btn') && this.cart.length > 0) {
                window.location.href = 'checkout.html';
            }
        });
    }
    
    // ????? ??????????
    showNotification(message, type = 'success') {
        // ??????? ?? ???? showNotification ?? main.js ??? ????? ????
        if (typeof showNotification === 'function') {
            showNotification(message, type);
        } else {
            // fallback ????
            alert(message);
        }
    }
}

// ?????????? ????? ??? ???? ???? ???? ??? ??
document.addEventListener('DOMContentLoaded', function() {
    window.cartSystem = new CartSystem();
    
    // ????? ???? ?????????? ????
    addCartStyles();
});

// ????? ???? ?????????? CSS ???? ??? ????
function addCartStyles() {
    if (document.getElementById('cart-styles')) return;
    
    const styles = `
        .cart-item {
            display: grid;
            grid-template-columns: 100px 1fr auto;
            gap: 20px;
            padding: 20px;
            background: #1e293b;
            border-radius: 10px;
            margin-bottom: 15px;
            align-items: center;
            border: 1px solid #334155;
            transition: all 0.3s;
        }
        
        .cart-item:hover {
            border-color: #0ea5e9;
            transform: translateY(-2px);
        }
        
        .cart-item-image {
            width: 100px;
            height: 100px;
            border-radius: 8px;
            overflow: hidden;
            background: #334155;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .cart-item-image img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
        
        .cart-item-details h4 {
            color: white;
            margin-bottom: 8px;
            font-size: 1.1rem;
        }
        
        .item-price {
            color: #0ea5e9;
            font-weight: bold;
            margin-bottom: 15px;
        }
        
        .item-actions {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .btn-qty {
            width: 35px;
            height: 35px;
            border-radius: 5px;
            background: #334155;
            border: none;
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }
        
        .btn-qty:hover {
            background: #0ea5e9;
        }
        
        .qty-input {
            width: 50px;
            height: 35px;
            text-align: center;
            background: #0f172a;
            border: 1px solid #475569;
            border-radius: 5px;
            color: white;
        }
        
        .btn-remove {
            background: rgba(239, 68, 68, 0.1);
            color: #ef4444;
            border: 1px solid #ef4444;
            border-radius: 5px;
            padding: 8px 15px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s;
            margin-left: 10px;
        }
        
        .btn-remove:hover {
            background: #ef4444;
            color: white;
        }
        
        .cart-item-total {
            font-size: 1.2rem;
            font-weight: bold;
            color: #0ea5e9;
            min-width: 100px;
            text-align: right;
        }
        
        .empty-cart {
            text-align: center;
            padding: 60px 20px;
            background: #1e293b;
            border-radius: 10px;
            margin: 40px 0;
        }
        
        .empty-cart i {
            font-size: 4rem;
            color: #64748b;
            margin-bottom: 20px;
        }
        
        .cart-total {
            background: #1e293b;
            padding: 25px;
            border-radius: 10px;
            margin-top: 30px;
        }
        
        .total-row {
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #334155;
            color: #cbd5e1;
        }
        
        .total-row:last-child {
            border-bottom: none;
            font-size: 1.3rem;
            font-weight: bold;
            color: white;
            margin-top: 10px;
            padding-top: 20px;
        }
        
        .cart-actions {
            display: flex;
            gap: 15px;
            margin-top: 30px;
        }
        
        .continue-shopping {
            background: transparent;
            color: #0ea5e9;
            border: 2px solid #0ea5e9;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            font-weight: bold;
            transition: all 0.3s;
        }
        
        .continue-shopping:hover {
            background: rgba(14, 165, 233, 0.1);
        }
        
        .checkout-btn {
            flex: 1;
            background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
            color: white;
            border: none;
            padding: 14px;
            border-radius: 8px;
            font-weight: bold;
            font-size: 1.1rem;
            cursor: pointer;
            transition: all 0.3s;
            text-decoration: none;
            display: inline-block;
            text-align: center;
        }
        
        .checkout-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(14, 165, 233, 0.3);
        }
        
        .checkout-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }
        
        .clear-cart {
            background: transparent;
            color: #ef4444;
            border: 1px solid #ef4444;
            padding: 8px 16px;
            border-radius: 5px;
            cursor: pointer;
            margin-top: 20px;
        }
        
        .clear-cart:hover {
            background: #ef4444;
            color: white;
        }
        
        @media (max-width: 768px) {
            .cart-item {
                grid-template-columns: 1fr;
                text-align: center;
            }
            
            .cart-item-image {
                margin: 0 auto;
            }
            
            .cart-item-total {
                text-align: center;
            }
            
            .cart-actions {
                flex-direction: column;
            }
        }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.id = 'cart-styles';
    styleElement.textContent = styles;
    document.head.appendChild(styleElement);
}

// ???????? global ???? ??????? ?? ????? ????
function addProductToCart(product) {
    if (window.cartSystem) {
        window.cartSystem.addToCart(product);
    } else {
        // fallback ??? cartSystem ???? ??? ????
        const cart = JSON.parse(localStorage.getItem('laptophub_cart')) || [];
        const existingItem = cart.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: product.quantity || 1
            });
        }
        
        localStorage.setItem('laptophub_cart', JSON.stringify(cart));
        updateCartCountGlobal();
    }
}

function updateCartCountGlobal() {
    const cart = JSON.parse(localStorage.getItem('laptophub_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = totalItems;
        el.style.display = totalItems > 0 ? 'inline' : 'none';
    });
}