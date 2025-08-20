// BookBazaar Main JavaScript
// ===========================

// Global variables
let cart = JSON.parse(localStorage.getItem('bookbazaar_cart')) || [];
let books = [
    {
        id: 1,
        title: "ভাই পানি লাগবে",
        author: " আমিরুল",
        price: 2310,
        rating: 5.0,
        image: "images/WhatsApp Image 2025-07-15 at 5.51.42 PM.jpeg",
        category: "Business",
        description: "অসফল প্রেম ও আত্মবিধ্বংসী আবেগের এক করুণ কাহিনি, যা বাংলা সাহিত্যের চিরকালীন ক্লাসিক।"
    },
    {
        id: 2,
        title: "আমাজনিয়া",
        author: "সাইয়েদ রাফি",
        price: 2720,
        rating: 4.9,
        image: "images/WhatsApp Image 2025-07-15 at 5.51.45 PM.jpeg",
        category: "Technology",
        description: "অপুর শৈশব-কৈশোরের সুখ-দুঃখের গ্রামীণ জীবনের চিত্রায়ণ, যেখানে বাস্তবতা আর আবেগ মিলেমিশে গেছে।"
    },
    {
        id: 3,
        title: "বাংলা বই",
        author: "স্বপন বসু",
        price: 2060,
        rating: 4.8,
        image: "images/WhatsApp Image 2025-07-15 at 5.51.36 PM.jpeg",
        category: "Arts",
        description: "মানবজীবনের আশা, ভালোবাসা ও সংগ্রামের গল্প, যেখানে নতুন দিগন্তের সন্ধান মেলে।"
    },
    {
        id: 4,
        title: "হিউমান বিয়িং",
        author: "শতাব্দীর রায়",
        price: 3300,
        rating: 4.7,
        image: "images/WhatsApp Image 2025-07-15 at 5.51.40 PM.jpeg",
        category: "Technology",
        description: "নাটকীয় ঘটনা আর সামাজিক বাস্তবতার এক চমৎকার কাহিনি, যা পাঠককে অন্য জগতে নিয়ে যায়।"
    },
    {
        id: 5,
        title: "সবুজ পাতার বন",
        author: "আব্দুল আযীয",
        price: 1900,
        rating: 4.6,
        image: "images/WhatsApp Image 2025-07-15 at 5.51.33 PM.jpeg",
        category: "Lifestyle",
        description: "অমিত আর লাবণ্যর ভিন্ন দৃষ্টিভঙ্গির প্রেমকাহিনি, যেখানে ভালোবাসা ও বিচ্ছেদ একসাথে মিশেছে।"
    },
    {
        id: 6,
        title: "মুক্তার মালা",
        author: "নিশি আহমেদ",
        price: 2475,
        rating: 4.8,
        image: "images/WhatsApp Image 2025-07-15 at 5.51.41 PM.jpeg",
        category: "Finance",
        description: "গ্রামের মেয়ে দীপাবলির জীবনের লড়াই আর শহুরে টানাপোড়েনের আবেগঘন কাহিনি।"
    }
];

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigationScroll();
    setupBookCarousel();
    setupSearch();
    setupContactForm();
    updateCartCounter();
    displayFeaturedBooks();
    setupMobileMenu();
    setupNotifications();
    // Check authentication state and update UI
    setTimeout(() => {
        if (typeof checkAuthState === 'function') {
            checkAuthState();
        }
    }, 100);
}

// Smooth Scrolling Navigation
function setupNavigationScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Book Carousel Functionality
function setupBookCarousel() {
    const slides = document.querySelectorAll('.book-slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    // Auto-advance carousel
    setInterval(nextSlide, 5000);
    
    // Add navigation controls if needed
    const carousel = document.querySelector('.book-carousel');
    if (carousel) {
        // Add touch/swipe support for mobile
        let startX = 0;
        let endX = 0;
        
        carousel.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });
        
        carousel.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            if (startX - endX > 50) nextSlide();
            if (endX - startX > 50) prevSlide();
        });
    }
}

// Search Functionality
function setupSearch() {
    const searchInput = document.querySelector('.search-box input');
    const searchButton = document.querySelector('.search-box button');
    
    if (searchInput && searchButton) {
        searchButton.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Live search suggestions
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            if (query.length > 2) {
                showSearchSuggestions(query);
            } else {
                hideSearchSuggestions();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.querySelector('.search-box input');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query) {
        const results = books.filter(book => 
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.category.toLowerCase().includes(query)
        );
        
        displaySearchResults(results, query);
        showNotification(`Found ${results.length} book(s) for "${query}"`);
    }
}

function showSearchSuggestions(query) {
    const suggestions = books
        .filter(book => 
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query)
        )
        .slice(0, 5);
    
    // Create suggestions dropdown (if doesn't exist)
    let dropdown = document.querySelector('.search-suggestions');
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.className = 'search-suggestions';
        document.querySelector('.search-box').appendChild(dropdown);
    }
    
    dropdown.innerHTML = suggestions.map(book => 
        `<div class="suggestion-item" onclick="selectSuggestion('${book.title}')">
            <img src="${book.image}" alt="${book.title}">
            <div>
                <strong>${book.title}</strong>
                <small>by ${book.author}</small>
            </div>
        </div>`
    ).join('');
    
    dropdown.style.display = suggestions.length > 0 ? 'block' : 'none';
}

function hideSearchSuggestions() {
    const dropdown = document.querySelector('.search-suggestions');
    if (dropdown) {
        dropdown.style.display = 'none';
    }
}

function selectSuggestion(title) {
    document.querySelector('.search-box input').value = title;
    hideSearchSuggestions();
    performSearch();
}

// Display Search Results
function displaySearchResults(results, query) {
    // Create or update search results section
    let resultsSection = document.querySelector('.search-results');
    if (!resultsSection) {
        resultsSection = document.createElement('section');
        resultsSection.className = 'search-results';
        resultsSection.id = 'search-results';
        
        // Insert after hero section
        const hero = document.querySelector('.hero');
        hero.parentNode.insertBefore(resultsSection, hero.nextSibling);
    }
    
    resultsSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">Search Results for "${query}"</h2>
            <div class="books-grid">
                ${results.map(book => createBookCard(book)).join('')}
            </div>
            ${results.length === 0 ? '<p class="no-results">No books found. Try a different search term.</p>' : ''}
        </div>
    `;
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Contact Form Handling
function setupContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmission(this);
        });
    }
}

function handleContactFormSubmission(form) {
    const formData = new FormData(form);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Simulate form submission
    showNotification('Sending message...', 'info');
    
    setTimeout(() => {
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        form.reset();
    }, 1500);
}

// Cart Functionality
function addToCart(bookId, quantity = 1) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...book,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCounter();
    showNotification(`"${book.title}" added to cart!`, 'success');
}

// Buy Now - 1 Click Purchase
function buyNow(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    // Create a simple checkout modal
    const modal = document.createElement('div');
    modal.className = 'buy-now-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="this.closest('.buy-now-modal').remove()">&times;</span>
            <h2><i class="fas fa-bolt"></i> Quick Purchase</h2>
            <div class="purchase-item">
                <img src="${book.image}" alt="${book.title}">
                <div class="item-info">
                    <h3>${book.title}</h3>
                    <p>By ${book.author}</p>
                    <p class="price">BDT ${book.price}</p>
                </div>
            </div>
            <div class="purchase-form">
                <h3>Enter your details:</h3>
                <input type="text" placeholder="Full Name" required>
                <input type="email" placeholder="Email Address" required>
                <input type="tel" placeholder="Phone Number" required>
                <textarea placeholder="Delivery Address" required rows="3"></textarea>
                <div class="payment-method">
                    <label>
                        <input type="radio" name="payment" value="card" checked>
                        <i class="fas fa-credit-card"></i> Credit/Debit Card
                    </label>
                    <label>
                        <input type="radio" name="payment" value="bkash">
                        <i class="fas fa-mobile-alt"></i> Bkash
                    </label>
                    <label>
                        <input type="radio" name="payment" value="cod">
                        <i class="fas fa-money-bill-wave"></i> Cash on Delivery
                    </label>
                </div>
                <button class="btn-confirm-purchase" onclick="confirmPurchase('${book.title}', ${book.price})">
                    <i class="fas fa-check"></i> Confirm Purchase - BDT ${book.price}
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.style.display = 'flex';
}

// Confirm Purchase
async function confirmPurchase(title, price) {
    console.log('=== DEBUG: confirmPurchase started ===');
    console.log('Title:', title, 'Price:', price);
    
    const modal = document.querySelector('.buy-now-modal');
    if (!modal) {
        console.error('❌ Modal not found!');
        alert('Error: Form not found');
        return;
    }
    
    console.log('✅ Modal found:', modal);
    
    // Get form elements directly
    const fullNameInput = modal.querySelector('input[placeholder="Full Name"]');
    const emailInput = modal.querySelector('input[placeholder="Email Address"]');
    const phoneInput = modal.querySelector('input[placeholder="Phone Number"]');
    const addressInput = modal.querySelector('textarea[placeholder="Delivery Address"]');
    const paymentInput = modal.querySelector('input[name="payment"]:checked');
    
    console.log('Form elements:');
    console.log('- Full Name input:', fullNameInput);
    console.log('- Email input:', emailInput);
    console.log('- Phone input:', phoneInput);
    console.log('- Address input:', addressInput);
    console.log('- Payment input:', paymentInput);
    
    // Check if all elements exist
    if (!fullNameInput || !emailInput || !phoneInput || !addressInput || !paymentInput) {
        console.error('❌ Missing form elements');
        alert('Error: Form elements not found');
        return;
    }
    
    // Get values
    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    const paymentMethod = paymentInput.value;
    
    console.log('Form values:');
    console.log('- Full Name:', fullName);
    console.log('- Email:', email);
    console.log('- Phone:', phone);
    console.log('- Address:', address);
    console.log('- Payment Method:', paymentMethod);
    
    // Simple validation
    if (!fullName || !email || !phone || !address) {
        console.error('❌ Missing required fields');
        alert('Please fill in all required fields');
        
        // Highlight empty fields
        if (!fullName) fullNameInput.style.border = '2px solid #e74c3c';
        if (!email) emailInput.style.border = '2px solid #e74c3c';
        if (!phone) phoneInput.style.border = '2px solid #e74c3c';
        if (!address) addressInput.style.border = '2px solid #e74c3c';
        
        return;
    }
    
    // Reset field borders
    fullNameInput.style.border = '';
    emailInput.style.border = '';
    phoneInput.style.border = '';
    addressInput.style.border = '';
    
    // Prepare order data - now with address field
    const orderData = {
        customerInfo: {
            fullName: fullName,
            email: email,
            phone: phone,
            address: address
        },
        paymentMethod: paymentMethod
    };
    
    console.log('✅ Order data prepared:', orderData);
    
    // Show loading state
    const confirmBtn = modal.querySelector('.btn-confirm-purchase');
    if (confirmBtn) {
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        confirmBtn.disabled = true;
    }
    
    try {
        console.log('🚀 Sending request to php/buy-now-simple.php');
        
        const response = await fetch('php/buy-now-simple.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });
        
        console.log('📡 Response status:', response.status);
        console.log('📡 Response ok:', response.ok);
        
        const responseText = await response.text();
        console.log('📡 Raw response text:', responseText);
        
        let result;
        try {
            result = JSON.parse(responseText);
            console.log('📡 Parsed response:', result);
        } catch (parseError) {
            console.error('❌ JSON parse error:', parseError);
            console.error('❌ Raw response was:', responseText);
            alert('Server error: Invalid response format\n\nResponse: ' + responseText);
            
            // Reset button
            if (confirmBtn) {
                confirmBtn.innerHTML = `<i class="fas fa-check"></i> Confirm Purchase - BDT ${price}`;
                confirmBtn.disabled = false;
            }
            return;
        }
        
        if (result.success) {
            console.log('✅ SUCCESS! Order saved');
            modal.remove();
            
            // Show success message
            alert(`✅ Information Saved Successfully!\n\nOrder ID: ${result.order.id}\nCustomer: ${result.order.customerName}\nEmail: ${result.order.email}\nPhone: ${result.order.phone}\nAddress: ${result.order.address}\nPayment: ${result.order.payment}\n\nThank you for your interest!`);
            
            // Optional: Show notification
            if (typeof showNotification === 'function') {
                showNotification('Information saved successfully!', 'success');
            }
            
        } else {
            console.error('❌ Server returned error:', result.message);
            alert('Error: ' + (result.message || 'Failed to save information'));
            
            // Reset button
            if (confirmBtn) {
                confirmBtn.innerHTML = `<i class="fas fa-check"></i> Confirm Purchase - BDT ${price}`;
                confirmBtn.disabled = false;
            }
        }
        
    } catch (error) {
        console.error('❌ Network/Fetch error:', error);
        alert('Connection error: ' + error.message + '\n\nPlease check:\n1. XAMPP is running\n2. Internet connection\n3. Server configuration');
        
        // Reset button
        if (confirmBtn) {
            confirmBtn.innerHTML = `<i class="fas fa-check"></i> Confirm Purchase - BDT ${price}`;
            confirmBtn.disabled = false;
        }
    }
    
    console.log('=== DEBUG: confirmPurchase completed ===');
}

function saveCart() {
    localStorage.setItem('bookbazaar_cart', JSON.stringify(cart));
}

function updateCartCounter() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Add animation
        cartCount.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
    }
}

// Display Featured Books
function displayFeaturedBooks() {
    const booksSection = document.querySelector('#books .books-grid');
    if (booksSection) {
        booksSection.innerHTML = books.map(book => createBookCard(book)).join('');
    }
}

function createBookCard(book) {
    return `
        <div class="book-card" data-book-id="${book.id}">
            <div class="book-image">
                <img src="${book.image}" alt="${book.title}" loading="lazy">
                <div class="book-overlay">
                    <button class="btn-quick-view" onclick="showBookDetails(${book.id})">
                        <i class="fas fa-eye"></i> Quick View
                    </button>
                </div>
            </div>
            <div class="book-info">
                <div class="rating">
                    ${generateStarRating(book.rating)}
                    <span>${book.rating}</span>
                </div>
                <h3>${book.title}</h3>
                <p class="author">By ${book.author}</p>
                <p class="category">${book.category}</p>
                <p class="price">BDT ${book.price}</p>
                <div class="book-actions">
                    <button class="btn-add-to-cart" onclick="addToCart(${book.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-buy-now" onclick="buyNow(${book.id})">
                        <i class="fas fa-bolt"></i> Buy Now
                    </button>
                </div>
            </div>
        </div>
    `;
}

function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Book Details Modal
function showBookDetails(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;
    
    const modal = createBookModal(book);
    document.body.appendChild(modal);
    modal.style.display = 'block';
    
    // Close modal events
    modal.querySelector('.close').onclick = () => closeBookModal(modal);
    window.onclick = (e) => {
        if (e.target === modal) closeBookModal(modal);
    };
}

function createBookModal(book) {
    const modal = document.createElement('div');
    modal.className = 'book-modal';
    modal.innerHTML = `
        <div class="book-modal-content">
            <div class="book-modal-header">
                <h2>${book.title}</h2>
                <span class="close">&times;</span>
            </div>
            <div class="book-modal-body">
                <div class="book-modal-image">
                    <img src="${book.image}" alt="${book.title}">
                </div>
                <div class="book-modal-info">
                    <p class="author"><strong>Author:</strong> ${book.author}</p>
                    <p class="category"><strong>Category:</strong> ${book.category}</p>
                    <div class="rating">
                        <strong>Rating:</strong> ${generateStarRating(book.rating)} (${book.rating})
                    </div>
                    <p class="description">${book.description}</p>
                    <p class="price"><strong>Price:</strong> BDT ${book.price}</p>
                    <div class="book-modal-actions">
                        <button class="btn-primary" onclick="addToCart(${book.id}); closeBookModal(this.closest('.book-modal'))">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn-buy-now-modal" onclick="buyNow(${book.id}); closeBookModal(this.closest('.book-modal'))">
                            <i class="fas fa-bolt"></i> Buy Now
                        </button>
                        <button class="btn-secondary" onclick="addToWishlist(${book.id})">
                            <i class="fas fa-heart"></i> Add to Wishlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    return modal;
}

function closeBookModal(modal) {
    modal.style.display = 'none';
    document.body.removeChild(modal);
}

// Wishlist Functionality
function addToWishlist(bookId) {
    let wishlist = JSON.parse(localStorage.getItem('bookbazaar_wishlist')) || [];
    
    if (!wishlist.includes(bookId)) {
        wishlist.push(bookId);
        localStorage.setItem('bookbazaar_wishlist', JSON.stringify(wishlist));
        showNotification('Added to wishlist!', 'success');
    } else {
        showNotification('Already in wishlist!', 'info');
    }
}

// Mobile Menu
function setupMobileMenu() {
    // Create mobile menu toggle if doesn't exist
    const header = document.querySelector('.header .container');
    let mobileToggle = document.querySelector('.mobile-menu-toggle');
    
    if (!mobileToggle && header) {
        mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        header.appendChild(mobileToggle);
        
        mobileToggle.addEventListener('click', toggleMobileMenu);
    }
}

function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.mobile-menu-toggle');
    
    nav.classList.toggle('mobile-active');
    toggle.classList.toggle('active');
    
    const icon = toggle.querySelector('i');
    if (nav.classList.contains('mobile-active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
}

// Notification System
function setupNotifications() {
    // Create notification container
    if (!document.querySelector('.notification-container')) {
        const container = document.createElement('div');
        container.className = 'notification-container';
        document.body.appendChild(container);
    }
}

function showNotification(message, type = 'info', duration = 3000) {
    const container = document.querySelector('.notification-container');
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
        <button class="notification-close" onclick="closeNotification(this.parentElement)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(notification);
    
    // Auto remove
    setTimeout(() => {
        if (notification.parentElement) {
            closeNotification(notification);
        }
    }, duration);
}

function closeNotification(notification) {
    notification.style.animation = 'slideOutRight 0.3s ease-in-out';
    setTimeout(() => {
        if (notification.parentElement) {
            notification.parentElement.removeChild(notification);
        }
    }, 300);
}

// Scroll to Top Button
function setupScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
}

// Initialize scroll to top on load
document.addEventListener('DOMContentLoaded', setupScrollToTop);

// Utility Functions
function formatPrice(price) {
    return `BDT ${price.toLocaleString('en-US')}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Export functions for global access
window.addToCart = addToCart;
window.buyNow = buyNow;
window.confirmPurchase = confirmPurchase;
window.showBookDetails = showBookDetails;
window.closeBookModal = closeBookModal;
window.addToWishlist = addToWishlist;
window.selectSuggestion = selectSuggestion;
window.closeNotification = closeNotification;