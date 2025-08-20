// BookBazaar Authentication JavaScript
// =====================================

// Global authentication state
let currentUser = JSON.parse(localStorage.getItem('bookbazaar_user')) || null;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
});

// Initialize Authentication
function initializeAuth() {
    setupFormValidation();
    setupFormSubmission();
    setupPasswordToggle();
    setupSocialLogin();
    checkAuthState();
    setupFormSwitching();
}

// Setup Form Validation
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
        
        form.addEventListener('submit', (e) => {
            if (!validateForm(form)) {
                e.preventDefault();
            }
        });
    });
}

// Validate Individual Field
function validateField(input) {
    const value = input.value.trim();
    const type = input.type;
    const name = input.name;
    
    clearFieldError(input);
    
    // Required field check
    if (input.hasAttribute('required') && !value) {
        showFieldError(input, 'This field is required');
        return false;
    }
    
    // Email validation
    if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(input, 'Please enter a valid email address');
            return false;
        }
    }
    
    // Password validation
    if (type === 'password' && value) {
        if (value.length < 6) {
            showFieldError(input, 'Password must be at least 6 characters long');
            return false;
        }
        
        if (name === 'password' && document.querySelector('input[name="confirmPassword"]')) {
            const confirmPassword = document.querySelector('input[name="confirmPassword"]');
            if (confirmPassword.value && value !== confirmPassword.value) {
                showFieldError(confirmPassword, 'Passwords do not match');
                return false;
            }
        }
        
        if (name === 'confirmPassword') {
            const password = document.querySelector('input[name="password"]');
            if (password && value !== password.value) {
                showFieldError(input, 'Passwords do not match');
                return false;
            }
        }
    }
    
    // Phone validation
    if (name === 'phone' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            showFieldError(input, 'Please enter a valid phone number');
            return false;
        }
    }
    
    return true;
}

// Validate Entire Form
function validateForm(form) {
    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Show Field Error
function showFieldError(input, message) {
    const formGroup = input.closest('.form-group') || input.parentElement;
    
    // Remove existing error
    const existingError = formGroup.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error class
    input.classList.add('error');
    
    // Create error message
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    formGroup.appendChild(errorElement);
}

// Clear Field Error
function clearFieldError(input) {
    const formGroup = input.closest('.form-group') || input.parentElement;
    const error = formGroup.querySelector('.field-error');
    
    if (error) {
        error.remove();
    }
    
    input.classList.remove('error');
}

// Setup Form Submission
function setupFormSubmission() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const loginData = {
        email: formData.get('email'),
        password: formData.get('password'),
        rememberMe: formData.get('rememberMe') === 'on'
    };
    
    // Show loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing in...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        const result = authenticateUser(loginData.email, loginData.password);
        
        if (result.success) {
            // Store user data
            currentUser = result.user;
            localStorage.setItem('bookbazaar_user', JSON.stringify(currentUser));
            
            if (loginData.rememberMe) {
                localStorage.setItem('bookbazaar_remember', 'true');
            }
            
            showNotification('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                // Redirect to dashboard or home
                window.location.href = 'index.html';
            }, 1500);
            
        } else {
            showNotification(result.message, 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }, 1500);
}

// Handle Registration
function handleRegister(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const registerData = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword'),
        phone: formData.get('phone'),
        agreeToTerms: formData.get('agreeToTerms') === 'on'
    };
    
    // Additional validation
    if (!registerData.agreeToTerms) {
        showNotification('Please agree to the terms and conditions', 'warning');
        return;
    }
    
    if (registerData.password !== registerData.confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Show loading
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        const result = registerUser(registerData);
        
        if (result.success) {
            showNotification('Account created successfully! Please login.', 'success');
            
            setTimeout(() => {
                // Redirect to login page
                window.location.href = 'login.html';
            }, 2000);
            
        } else {
            showNotification(result.message, 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }, 2000);
}

// Authenticate User (Simulated)
function authenticateUser(email, password) {
    // Get registered users
    const users = JSON.parse(localStorage.getItem('bookbazaar_users')) || [];
    
    // Demo admin account
    if (email === 'admin@bookbazaar.com' && password === 'admin123') {
        return {
            success: true,
            user: {
                id: 'admin',
                email: email,
                firstName: 'Admin',
                lastName: 'User',
                role: 'admin',
                avatar: null
            }
        };
    }
    
    // Demo user account
    if (email === 'user@bookbazaar.com' && password === 'user123') {
        return {
            success: true,
            user: {
                id: 'demo_user',
                email: email,
                firstName: 'John',
                lastName: 'Doe',
                role: 'customer',
                avatar: null
            }
        };
    }
    
    // Check if user exists
    const user = users.find(u => u.email === email);
    
    if (!user) {
        return {
            success: false,
            message: 'No account found with this email address'
        };
    }
    
    // Verify password (in real app, this would be hashed)
    if (user.password !== password) {
        return {
            success: false,
            message: 'Incorrect password'
        };
    }
    
    // Return success
    return {
        success: true,
        user: {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            phone: user.phone,
            role: 'customer',
            avatar: user.avatar || null
        }
    };
}

// Register User (Simulated)
function registerUser(userData) {
    // Get existing users
    const users = JSON.parse(localStorage.getItem('bookbazaar_users')) || [];
    
    // Check if email already exists
    if (users.find(u => u.email === userData.email)) {
        return {
            success: false,
            message: 'An account with this email already exists'
        };
    }
    
    // Create new user
    const newUser = {
        id: 'user_' + Date.now(),
        email: userData.email,
        password: userData.password, // In real app, this would be hashed
        firstName: userData.firstName,
        lastName: userData.lastName,
        phone: userData.phone,
        createdAt: new Date().toISOString(),
        avatar: null
    };
    
    // Save user
    users.push(newUser);
    localStorage.setItem('bookbazaar_users', JSON.stringify(users));
    
    return {
        success: true,
        message: 'Account created successfully'
    };
}

// Setup Password Toggle
function setupPasswordToggle() {
    const passwordInputs = document.querySelectorAll('input[type="password"]');
    
    passwordInputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        // Create toggle button
        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'password-toggle';
        toggleBtn.innerHTML = '<i class="fas fa-eye"></i>';
        
        // Position the button
        formGroup.style.position = 'relative';
        toggleBtn.style.position = 'absolute';
        toggleBtn.style.right = '10px';
        toggleBtn.style.top = '70%';
        toggleBtn.style.transform = 'translateY(-50%)';
        toggleBtn.style.background = 'none';
        toggleBtn.style.border = 'none';
        toggleBtn.style.cursor = 'pointer';
        toggleBtn.style.color = '#666';
        
        formGroup.appendChild(toggleBtn);
        
        // Toggle functionality
        toggleBtn.addEventListener('click', () => {
            const type = input.type === 'password' ? 'text' : 'password';
            input.type = type;
            
            const icon = toggleBtn.querySelector('i');
            icon.className = type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
        });
    });
}

// Setup Social Login
function setupSocialLogin() {
    const socialButtons = document.querySelectorAll('.social-login button');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const provider = button.dataset.provider;
            handleSocialLogin(provider);
        });
    });
}

// Handle Social Login
function handleSocialLogin(provider) {
    showNotification(`${provider} login is not implemented in this demo`, 'info');
    
    // In a real application, this would redirect to OAuth provider
    // For demo purposes, we'll simulate a successful login
    if (Math.random() > 0.5) {
        setTimeout(() => {
            const demoUser = {
                id: `${provider}_${Date.now()}`,
                email: `user@${provider}.com`,
                firstName: 'Demo',
                lastName: 'User',
                role: 'customer',
                avatar: null,
                provider: provider
            };
            
            currentUser = demoUser;
            localStorage.setItem('bookbazaar_user', JSON.stringify(currentUser));
            
            showNotification(`Logged in with ${provider}!`, 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }, 1000);
    }
}

// Check Authentication State
function checkAuthState() {
    if (currentUser) {
        // User is logged in
        updateUIForLoggedInUser();
    }
    
    // Check for remember me
    if (localStorage.getItem('bookbazaar_remember') === 'true') {
        // Keep user logged in
    }
}

// Update UI for Logged In User
function updateUIForLoggedInUser() {
    // Update navigation to show user menu instead of login/register
    const authLinks = document.querySelector('.auth-links');
    if (authLinks) {
        const userName = currentUser.firstName ? 
            `${currentUser.firstName} ${currentUser.lastName || ''}`.trim() : 
            currentUser.email.split('@')[0];
            
        authLinks.innerHTML = `
            <div class="user-menu">
                <span class="user-welcome">
                    <i class="fas fa-user-circle"></i> 
                    Hello, ${userName}
                </span>
                <a href="#" class="auth-link logout-btn" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            </div>
        `;
    }
    
    // Redirect if on auth pages
    const currentPage = window.location.pathname;
    if (currentPage.includes('login.html') || currentPage.includes('register.html')) {
        window.location.href = 'index.html';
    }
}

// Setup Form Switching (Login/Register)
function setupFormSwitching() {
    const switchLinks = document.querySelectorAll('.form-switch a');
    
    switchLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = link.getAttribute('href');
            
            // Add fade effect
            document.body.style.opacity = '0.5';
            
            setTimeout(() => {
                window.location.href = targetPage;
            }, 300);
        });
    });
}

// Logout Function
function logout() {
    currentUser = null;
    localStorage.removeItem('bookbazaar_user');
    localStorage.removeItem('bookbazaar_remember');
    
    showNotification('Logged out successfully', 'success');
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Forgot Password
function handleForgotPassword() {
    const email = prompt('Enter your email address:');
    
    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate password reset
        showNotification('Password reset link has been sent to your email', 'success');
    }
}

// Notification System
function showNotification(message, type = 'info', duration = 3000) {
    let container = document.querySelector('.notification-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    notification.innerHTML = `
        <i class="${icons[type]}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, duration);
}

// Form Auto-save (for better UX)
function setupFormAutoSave() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const formId = form.id;
        if (!formId) return;
        
        const inputs = form.querySelectorAll('input:not([type="password"])');
        
        // Load saved data
        const savedData = localStorage.getItem(`form_${formId}`);
        if (savedData) {
            const data = JSON.parse(savedData);
            inputs.forEach(input => {
                if (data[input.name]) {
                    input.value = data[input.name];
                }
            });
        }
        
        // Save on input
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const formData = {};
                inputs.forEach(inp => {
                    formData[inp.name] = inp.value;
                });
                localStorage.setItem(`form_${formId}`, JSON.stringify(formData));
            });
        });
        
        // Clear on submit
        form.addEventListener('submit', () => {
            localStorage.removeItem(`form_${formId}`);
        });
    });
}

// Initialize auto-save
document.addEventListener('DOMContentLoaded', setupFormAutoSave);

// Export functions for global access
window.logout = logout;
window.handleForgotPassword = handleForgotPassword;
