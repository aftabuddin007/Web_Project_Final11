// BookBazaar PHP Authentication Handler
// ====================================

document.addEventListener('DOMContentLoaded', function() {
    initializePHPAuth();
});

function initializePHPAuth() {
    setupLoginForm();
    setupRegisterForm();
    checkAuthState();
}

// Setup Login Form
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
}

// Setup Register Form
function setupRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterSubmit);
    }
}

// Handle Login Form Submission
async function handleLoginSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const messageDiv = document.getElementById('loginMessage');
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
    
    try {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        const response = await fetch('php/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(messageDiv, result.message, 'success');
            
            // Store user data in localStorage
            localStorage.setItem('bookbazaar_user', JSON.stringify(result.user));
            
            // Redirect to home page after success
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage(messageDiv, result.message, 'error');
        }
        
    } catch (error) {
        console.error('Login error:', error);
        showMessage(messageDiv, 'An error occurred. Please try again.', 'error');
    } finally {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
    }
}

// Handle Register Form Submission
async function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const messageDiv = document.getElementById('registerMessage');
    
    // Validate passwords match
    const password = form.querySelector('#password').value;
    const confirmPassword = form.querySelector('#confirmPassword').value;
    
    if (password !== confirmPassword) {
        showMessage(messageDiv, 'Passwords do not match', 'error');
        return;
    }
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    
    try {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        const response = await fetch('php/register.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        if (result.success) {
            showMessage(messageDiv, result.message, 'success');
            
            // Store user data in localStorage
            localStorage.setItem('bookbazaar_user', JSON.stringify(result.user));
            
            // Redirect to home page after success
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } else {
            showMessage(messageDiv, result.message, 'error');
        }
        
    } catch (error) {
        console.error('Registration error:', error);
        showMessage(messageDiv, 'An error occurred. Please try again.', 'error');
    } finally {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Create Account';
    }
}

// Show message function
function showMessage(element, message, type) {
    if (!element) return;
    
    element.textContent = message;
    element.className = `message ${type}`;
    element.style.display = 'block';
    
    // Auto-hide error messages after 5 seconds
    if (type === 'error') {
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}

// Check authentication state
function checkAuthState() {
    const user = JSON.parse(localStorage.getItem('bookbazaar_user') || 'null');
    
    if (user) {
        // Update UI to show logged in state
        updateUIForLoggedInUser(user);
    }
}

// Update UI for logged in user
function updateUIForLoggedInUser(user) {
    // Update header if on main page
    const headerActions = document.querySelector('.header-actions');
    if (headerActions && !headerActions.querySelector('.user-menu')) {
        const userMenu = document.createElement('div');
        userMenu.className = 'user-menu';
        userMenu.innerHTML = `
            <div class="user-dropdown">
                <button class="user-btn">
                    <i class="fas fa-user"></i>
                    ${user.firstName}
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="dropdown-menu">
                    <a href="#" onclick="handleLogout(); return false;">
                        <i class="fas fa-sign-out-alt"></i>
                        Logout
                    </a>
                </div>
            </div>
        `;
        
        // Insert before cart icon
        const cartIcon = headerActions.querySelector('.cart-icon');
        if (cartIcon) {
            headerActions.insertBefore(userMenu, cartIcon);
        } else {
            headerActions.appendChild(userMenu);
        }
    }
}

// Handle logout
async function handleLogout() {
    try {
        const response = await fetch('php/logout.php', {
            method: 'POST'
        });
        
        const result = await response.json();
        
        if (result.success) {
            // Clear local storage
            localStorage.removeItem('bookbazaar_user');
            
            // Redirect to home page
            window.location.href = 'index.html';
        }
        
    } catch (error) {
        console.error('Logout error:', error);
        // Clear local storage anyway
        localStorage.removeItem('bookbazaar_user');
        window.location.href = 'index.html';
    }
}

// CSS for messages
const messageStyles = `
    .message {
        padding: 12px;
        border-radius: 4px;
        margin-bottom: 15px;
        font-size: 14px;
    }
    
    .message.success {
        background-color: #d4edda;
        color: #155724;
        border: 1px solid #c3e6cb;
    }
    
    .message.error {
        background-color: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
    }
    
    .user-menu {
        position: relative;
        margin-right: 15px;
    }
    
    .user-btn {
        background: none;
        border: none;
        color: #2c3e50;
        cursor: pointer;
        padding: 8px 12px;
        border-radius: 4px;
        transition: background-color 0.3s;
    }
    
    .user-btn:hover {
        background-color: #f8f9fa;
    }
    
    .dropdown-menu {
        position: absolute;
        top: 100%;
        right: 0;
        background: white;
        border: 1px solid #ddd;
        border-radius: 4px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        min-width: 120px;
        display: none;
    }
    
    .user-dropdown:hover .dropdown-menu {
        display: block;
    }
    
    .dropdown-menu a {
        display: block;
        padding: 8px 12px;
        color: #2c3e50;
        text-decoration: none;
        transition: background-color 0.3s;
    }
    
    .dropdown-menu a:hover {
        background-color: #f8f9fa;
    }
`;

// Add CSS to page
const style = document.createElement('style');
style.textContent = messageStyles;
document.head.appendChild(style);
