// ============================================
// SHOPPING CART FUNCTIONALITY
// ============================================
console.log("Cart.js loaded and initializing...");

(function () {
    // Private Cart object
    let cart = [];
    try {
        const stored = localStorage.getItem('esetCart');
        if (stored) {
            cart = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Cart load error:", e);
        cart = [];
    }

    // Save cart to localStorage
    function saveCart() {
        try {
            localStorage.setItem('esetCart', JSON.stringify(cart));
        } catch (e) {
            console.error("Cart save error:", e);
        }
    }

    // Show notification when item added
    function showCartNotification(productName) {
        // Remove existing notification if any
        const existingNotif = document.querySelector('.cart-notification');
        if (existingNotif) {
            existingNotif.remove();
        }

        // Create notification
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <div class="cart-notification-content">
                <span class="cart-notification-icon">✓</span>
                <span class="cart-notification-text">"${productName}" ajouté au panier</span>
            </div>
        `;

        document.body.appendChild(notification);

        // Show notification
        requestAnimationFrame(() => {
            notification.classList.add('show');
        });

        // Hide and remove notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // --- PUBLIC API EXPOSED TO WINDOW ---

    /**
     * Add item to cart
     * @param {string} productId - Unique ID for the product
     * @param {string} productName - Display name
     * @param {number} price - Price per unit or total
     * @param {string} duration - Duration string (e.g. '1 an')
     * @param {string} devices - Devices string (e.g. '3 postes')
     */
    window.addToCart = function (productId, productName, price, duration = '1 an', devices = '1 appareil') {
        console.log("addToCart called:", { productId, productName, price, duration, devices });

        // Ensure price is a number
        const numPrice = parseFloat(price);

        // Check if item already exists
        const existingItem = cart.find(item =>
            item.id === productId &&
            item.duration === duration &&
            item.devices === devices
        );

        if (existingItem) {
            existingItem.quantity += 1;
            console.log("Incremented quantity for existing item");
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: numPrice,
                duration: duration,
                devices: devices,
                quantity: 1
            });
            console.log("Added new item to cart");
        }

        saveCart();
        window.updateCartCount();
        showCartNotification(productName);
    };

    /**
     * Remove item from cart
     * @param {number} index - Index in cart array
     */
    window.removeFromCart = function (index) {
        if (index >= 0 && index < cart.length) {
            cart.splice(index, 1);
            saveCart();
            window.updateCartCount();
            window.displayCart();
        }
    };

    /**
     * Update item quantity
     * @param {number} index - Index in cart array
     * @param {number} newQuantity - New quantity
     */
    window.updateQuantity = function (index, newQuantity) {
        const qty = parseInt(newQuantity);
        if (isNaN(qty) || qty <= 0) {
            window.removeFromCart(index);
        } else {
            if (index >= 0 && index < cart.length) {
                cart[index].quantity = qty;
                saveCart();
                window.displayCart();
            }
        }
    };

    /**
     * Update cart count in header
     */
    window.updateCartCount = function () {
        const cartCounts = document.querySelectorAll('.cart-count');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        cartCounts.forEach(count => {
            count.textContent = totalItems;
        });
    };

    /**
     * Display cart (for cart page)
     */
    window.displayCart = function () {
        const cartContainer = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const cartTotalFinal = document.getElementById('cart-total-final');
        const emptyCartMessage = document.getElementById('empty-cart-message');

        if (!cartContainer) return;

        if (cart.length === 0) {
            if (emptyCartMessage) emptyCartMessage.classList.remove('hidden');
            cartContainer.innerHTML = '';
            if (cartTotal) cartTotal.textContent = '0.00 €';
            if (cartTotalFinal) cartTotalFinal.textContent = '0.00 €';
            return;
        }

        if (emptyCartMessage) emptyCartMessage.classList.add('hidden');

        let total = 0;
        cartContainer.innerHTML = '';

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-details">${item.duration} - ${item.devices}</p>
                </div>
                <div class="cart-item-price">${item.price.toFixed(2)} €</div>
                <div class="cart-item-quantity">
                    <button onclick="updateQuantity(${index}, ${item.quantity - 1})" class="qty-btn">-</button>
                    <input type="number" value="${item.quantity}" min="1" 
                        onchange="updateQuantity(${index}, this.value)" class="qty-input">
                    <button onclick="updateQuantity(${index}, ${item.quantity + 1})" class="qty-btn">+</button>
                </div>
                <div class="cart-item-total">${itemTotal.toFixed(2)} €</div>
                <button onclick="removeFromCart(${index})" class="cart-item-remove" title="Supprimer">×</button>
            `;

            cartContainer.appendChild(cartItem);
        });

        if (cartTotal) {
            cartTotal.textContent = total.toFixed(2) + ' €';
        }
        if (cartTotalFinal) {
            cartTotalFinal.textContent = total.toFixed(2) + ' €';
        }
    };

    /**
     * Clear entire cart
     */
    window.clearCart = function () {
        if (confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
            cart = [];
            saveCart();
            window.updateCartCount();
            window.displayCart();
        }
    };

    /**
     * Checkout (placeholder)
     */
    window.checkout = function () {
        if (cart.length === 0) {
            alert('Votre panier est vide.');
            return;
        }

        alert('Fonctionnalité de paiement à implémenter.\n\nTotal: ' +
            cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2) + ' €');
    };

    // Initialize cart display if on cart page (calls global fn)
    if (document.getElementById('cart-items')) {
        window.displayCart();
    }

    // Initial count update
    window.updateCartCount();

})();

// Add notification styles (Global)
(function () {
    if (document.getElementById('cart-notification-style')) return;

    const style = document.createElement('style');
    style.id = 'cart-notification-style';
    style.textContent = `
        .hidden {
            display: none !important;
        }
        .cart-notification {
            position: fixed;
            top: 80px;
            right: 20px;
            background-color: #28a745;
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            z-index: 9999;
            opacity: 0;
            transform: translateX(400px);
            transition: all 0.3s ease;
        }
        
        .cart-notification.show {
            opacity: 1;
            transform: translateX(0);
        }
        
        .cart-notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .cart-notification-icon {
            font-size: 1.2em;
            font-weight: bold;
        }
        
        .cart-item {
            display: grid;
            grid-template-columns: 2fr 1fr 150px 1fr auto;
            gap: 15px;
            align-items: center;
            padding: 20px;
            background-color: white;
            border-radius: 8px;
            margin-bottom: 15px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        
        .cart-item-name {
            font-size: 1.1em;
            color: var(--secondary-color);
            margin-bottom: 5px;
        }
        
        .cart-item-details {
            color: var(--text-light);
            font-size: 0.9em;
        }
        
        .cart-item-quantity {
            display: flex;
            align-items: center;
            gap: 5px;
        }
        
        .qty-btn {
            width: 30px;
            height: 30px;
            border: 1px solid var(--border-color);
            background-color: white;
            cursor: pointer;
            border-radius: 3px;
            font-size: 1.2em;
            transition: all 0.2s;
        }
        
        .qty-btn:hover {
            background-color: var(--primary-color);
            color: white;
            border-color: var(--primary-color);
        }
        
        .qty-input {
            width: 50px;
            text-align: center;
            border: 1px solid var(--border-color);
            padding: 5px;
            border-radius: 3px;
        }
        
        .cart-item-remove {
            width: 35px;
            height: 35px;
            border: none;
            background-color: #dc3545;
            color: white;
            font-size: 1.5em;
            border-radius: 50%;
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .cart-item-remove:hover {
            background-color: #c82333;
            transform: scale(1.1);
        }
        
        @media (max-width: 768px) {
            .cart-item {
                grid-template-columns: 1fr;
                gap: 10px;
            }
            
            .cart-notification {
                right: 10px;
                left: 10px;
                top: 70px;
            }
        }
    `;
    document.head.appendChild(style);
})();
