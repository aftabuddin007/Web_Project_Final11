// Admin Panel JavaScript

// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Handle navigation clicks
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    const sections = document.querySelectorAll('.admin-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Update active nav link
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
    
    // Set dashboard as default active section
    document.getElementById('dashboard').classList.add('active');
    
    // Initialize search functionality
    initializeSearch();
});

// Modal functionality
function openAddBookModal() {
    document.getElementById('addBookModal').style.display = 'block';
}

function closeAddBookModal() {
    document.getElementById('addBookModal').style.display = 'none';
    document.getElementById('addBookForm').reset();
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('addBookModal');
    if (event.target === modal) {
        closeAddBookModal();
    }
}

// Book management functions
function editBook(bookId) {
    alert(`Edit book with ID: ${bookId}`);
    // In a real application, this would open an edit modal with book data
}

function deleteBook(bookId) {
    if (confirm('Are you sure you want to delete this book?')) {
        alert(`Book with ID: ${bookId} deleted`);
        // In a real application, this would make an API call to delete the book
    }
}

// Order management functions
function viewOrder(orderId) {
    alert(`View order: ${orderId}`);
    // In a real application, this would open a detailed view of the order
}

function updateOrderStatus(orderId) {
    const newStatus = prompt('Enter new status (pending, processing, shipped, delivered):');
    if (newStatus) {
        alert(`Order ${orderId} status updated to: ${newStatus}`);
        // In a real application, this would make an API call to update the order status
    }
}

// User management functions
function viewUser(userId) {
    alert(`View user with ID: ${userId}`);
    // In a real application, this would open a detailed view of the user
}

function editUser(userId) {
    alert(`Edit user with ID: ${userId}`);
    // In a real application, this would open an edit modal with user data
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to ban this user?')) {
        alert(`User with ID: ${userId} banned`);
        // In a real application, this would make an API call to ban the user
    }
}

// Search functionality
function initializeSearch() {
    // Book search
    const bookSearch = document.getElementById('bookSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    
    if (bookSearch) {
        bookSearch.addEventListener('input', function() {
            filterTable('books', this.value, 'title');
        });
    }
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            filterTable('books', this.value, 'category');
        });
    }
    
    // Order search
    const orderSearch = document.getElementById('orderSearch');
    const statusFilter = document.getElementById('statusFilter');
    
    if (orderSearch) {
        orderSearch.addEventListener('input', function() {
            filterTable('orders', this.value, 'customer');
        });
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            filterTable('orders', this.value, 'status');
        });
    }
    
    // User search
    const userSearch = document.getElementById('userSearch');
    const roleFilter = document.getElementById('roleFilter');
    
    if (userSearch) {
        userSearch.addEventListener('input', function() {
            filterTable('users', this.value, 'name');
        });
    }
    
    if (roleFilter) {
        roleFilter.addEventListener('change', function() {
            filterTable('users', this.value, 'role');
        });
    }
}

function filterTable(section, searchValue, column) {
    const table = document.querySelector(`#${section} .admin-table tbody`);
    if (!table) return;
    
    const rows = table.querySelectorAll('tr');
    
    rows.forEach(row => {
        let shouldShow = true;
        
        if (searchValue) {
            const cellIndex = getCellIndex(section, column);
            const cell = row.cells[cellIndex];
            if (cell) {
                const cellText = cell.textContent.toLowerCase();
                shouldShow = cellText.includes(searchValue.toLowerCase());
            }
        }
        
        row.style.display = shouldShow ? '' : 'none';
    });
}

function getCellIndex(section, column) {
    const columnMapping = {
        books: {
            title: 1,
            category: 3
        },
        orders: {
            customer: 1,
            status: 5
        },
        users: {
            name: 1,
            role: 3
        }
    };
    
    return columnMapping[section][column] || 0;
}

// Form handling
document.addEventListener('DOMContentLoaded', function() {
    const addBookForm = document.getElementById('addBookForm');
    
    if (addBookForm) {
        addBookForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const bookData = {};
            
            for (let [key, value] of formData.entries()) {
                bookData[key] = value;
            }
            
            // Validate required fields
            if (!bookData.title || !bookData.author || !bookData.category || !bookData.price || !bookData.stock) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // In a real application, this would make an API call to add the book
            console.log('New book data:', bookData);
            alert('Book added successfully!');
            
            // Close modal and reset form
            closeAddBookModal();
            
            // In a real application, you would refresh the books table here
        });
    }
});

// Dashboard data simulation
function updateDashboardStats() {
    // In a real application, this would fetch data from an API
    const stats = {
        totalBooks: Math.floor(Math.random() * 200) + 100,
        ordersToday: Math.floor(Math.random() * 50) + 20,
        totalUsers: Math.floor(Math.random() * 2000) + 1000,
        revenueToday: (Math.random() * 20000 + 5000).toFixed(2)
    };
    
    // Update stat cards
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 4) {
        statCards[0].querySelector('h3').textContent = stats.totalBooks;
        statCards[1].querySelector('h3').textContent = stats.ordersToday;
        statCards[2].querySelector('h3').textContent = stats.totalUsers.toLocaleString();
        statCards[3].querySelector('h3').textContent = `$${stats.revenueToday}`;
    }
}

// Refresh dashboard every 30 seconds
setInterval(updateDashboardStats, 30000);

// Utility functions
function formatCurrency(amount) {
    return `BDT ${Math.round(amount).toLocaleString('en-US')}`;
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

// Export functionality (for future use)
function exportData(type) {
    alert(`Exporting ${type} data...`);
    // In a real application, this would generate and download a CSV/Excel file
}

// Print functionality
function printReport(section) {
    window.print();
}
