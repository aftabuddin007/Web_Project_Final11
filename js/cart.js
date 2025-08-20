// BookBazaar Simple Cart JavaScript
// =================================

// Global cart variables
let cart = JSON.parse(localStorage.getItem('bookbazaar_cart')) || [];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
});

// Initialize Cart Page
function initializeCart() {
    displayCartItems();
    updateCartSummary();
    // Check authentication state and update UI
    setTimeout(() => {
        if (typeof checkAuthState === 'function') {
            checkAuthState();
        }
    }, 100);
}

// Display Cart Items - Simplified Version
function displayCartItems() {
    const cartContainer = document.querySelector('.cart-items');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-content">
                    <i class="fas fa-shopping-cart"></i>
                    <h2>Your cart is empty</h2>
                    <p>Add some books to get started!</p>
                    <a href="index.html" class="btn-primary">
                        <i class="fas fa-book"></i> Browse Books
                    </a>
                </div>
            </div>
        `;
        return;
    }
    
    cartContainer.innerHTML = `
        <h2><i class="fas fa-shopping-cart"></i> Your Books (${cart.length} items)</h2>
        <div class="simple-cart-list">
            ${cart.map(item => createSimpleCartItemHTML(item)).join('')}
        </div>
    `;
}

// Create Simple Cart Item HTML
function createSimpleCartItemHTML(item) {
    const totalPrice = Math.round(item.price * item.quantity);
    
    return `
        <div class="simple-cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.title}">
            <div class="item-details">
                <h3>${item.title}</h3>
                <p class="author">By ${item.author}</p>
                <div class="quantity-price">
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <div class="price-info">
                        <span class="unit-price">BDT ${item.price} each</span>
                        <span class="total-price">BDT ${totalPrice}</span>
                    </div>
                </div>
            </div>
            <button class="btn-remove-simple" onclick="removeFromCart(${item.id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
}

// Update Quantity - Simplified
function updateQuantity(itemId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(itemId);
        return;
    }
    
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity = newQuantity;
        saveCart();
        displayCartItems();
        updateCartSummary();
        showNotification('Quantity updated', 'success');
    }
}

// Remove from Cart - Simplified
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    displayCartItems();
    updateCartSummary();
    showNotification('Item removed', 'info');
}

// Clear Cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Clear all items from cart?')) {
        cart = [];
        saveCart();
        displayCartItems();
        updateCartSummary();
        showNotification('Cart cleared', 'info');
    }
}

// Update Cart Summary - Simplified
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 50 ? 0 : (subtotal > 0 ? 5.99 : 0);
    const total = subtotal + shipping;
    
    const subtotalElement = document.querySelector('.subtotal');
    const shippingElement = document.querySelector('.shipping');
    const totalElement = document.querySelector('.total-amount');
    
    if (subtotalElement) subtotalElement.textContent = `BDT ${Math.round(subtotal)}`;
    if (shippingElement) shippingElement.textContent = shipping === 0 ? 'Free' : `BDT ${Math.round(shipping)}`;
    if (totalElement) totalElement.textContent = `BDT ${Math.round(total)}`;
}

// Quick Checkout Function
function quickCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 50 ? 0 : 5.99;
    const total = subtotal + shipping;
    
    // Create quick checkout modal
    const modal = document.createElement('div');
    modal.className = 'checkout-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.closest('.checkout-modal').remove()">&times;</span>
            <h2><i class="fas fa-bolt"></i> Quick Checkout</h2>
            
            <div class="order-items">
                <h3>Your Order:</h3>
                ${cart.map(item => `
                    <div class="order-item">
                        <span>${item.title} x${item.quantity}</span>
                        <span>BDT ${Math.round(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
                <div class="order-total">
                    <strong>Total: BDT ${Math.round(total)}</strong>
                </div>
            </div>
            
            <div class="checkout-form">
                <h3>Delivery Details:</h3>
                <input type="text" placeholder="Full Name" required>
                <input type="email" placeholder="Email Address" required>
                <input type="tel" placeholder="Phone Number" required>
                <textarea placeholder="Delivery Address" required></textarea>
                
                <div class="payment-options">
                    <h3>Payment Method:</h3>
                    <label><input type="radio" name="payment" value="cod" checked> Cash on Delivery</label>
                    <label><input type="radio" name="payment" value="card"> Credit/Debit Card</label>
                    <label><input type="radio" name="payment" value="bkash"> Bkash</label>
                </div>
                
                <button class="btn-place-order" onclick="placeOrder(${total})">
                    <i class="fas fa-check"></i> Place Order - BDT ${Math.round(total)}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
}

// Place Order Function
function placeOrder(total) {
    const modal = document.querySelector('.checkout-modal');
    const inputs = modal.querySelectorAll('input[required], textarea[required]');
    
    // Validate inputs
    let allFilled = true;
    inputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
            input.style.border = '2px solid #e74c3c';
        } else {
            input.style.border = '';
        }
    });
    
    if (!allFilled) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Process order
    const orderBtn = modal.querySelector('.btn-place-order');
    orderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    orderBtn.disabled = true;
    
    setTimeout(() => {
        const orderNumber = 'ORD' + Date.now().toString().slice(-6);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Clear cart after successful order
        cart = [];
        saveCart();
        
        modal.remove();
        displayCartItems();
        updateCartSummary();
        
        showNotification('Order placed successfully!', 'success');
        
        setTimeout(() => {
            alert(`🎉 Order Confirmed!\n\nOrder Number: ${orderNumber}\nItems: ${itemCount} books\nTotal: BDT ${Math.round(total)}\n\nThank you for your purchase!`);
        }, 500);
    }, 2000);
}

// Save Cart
function saveCart() {
    localStorage.setItem('bookbazaar_cart', JSON.stringify(cart));
}

// Simple notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Export functions
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.quickCheckout = quickCheckout;
window.placeOrder = placeOrder;