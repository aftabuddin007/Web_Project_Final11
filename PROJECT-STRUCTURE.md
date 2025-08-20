# 📚 BookBazaar - Clean Project Structure

## 🗂️ **Final Project Files**

### **Core HTML Pages**
- `index.html` - Main homepage with book listings and Buy Now functionality
- `login.html` - User login page
- `register.html` - User registration page
- `admin-login.html` - Admin login page (for future use)
- `admin.html` - Admin dashboard (for future use)
- `cart.html` - Shopping cart page (for future use)
- `orders.html` - Orders page (for future use)

### **Backend PHP Scripts**
- `php/login.php` - Handle user login
- `php/register.php` - Handle user registration  
- `php/logout.php` - Handle user logout
- `php/buy-now-simple.php` - Handle Buy Now form submissions

### **Database Setup**
- `database/setup.sql` - Complete database setup with all 5 tables + buy_now_orders

### **Assets & Configuration**
- `config/database.php` - Database connection configuration
- `css/` - All styling files
- `js/` - All JavaScript functionality
- `images/` - Book images and assets
- `README.md` - Project documentation

## 🗄️ **Database Tables (6 Total)**

1. **`users`** - User accounts and authentication
2. **`user_tokens`** - Remember me functionality
3. **`admin_users`** - Admin accounts
4. **`books`** - Book catalog
5. **`orders`** - Future order management
6. **`order_items`** - Future order details
7. **`buy_now_orders`** - Quick purchase data (name, email, phone, address, payment)

## ✅ **Currently Working Features**

- ✅ User Registration & Login
- ✅ Homepage with book display
- ✅ Buy Now functionality with database storage
- ✅ Form validation and error handling
- ✅ Responsive design

## 🚀 **How to Set Up**

1. **Database Setup:**
   - Open phpMyAdmin: `http://localhost/phpmyadmin`
   - Import `database/setup.sql`
   - This creates all tables and sample data

2. **Test the Website:**
   - Go to: `http://localhost/Web_Project_Final11/index.html`
   - Register a new account
   - Try the Buy Now functionality
   - Check database for stored data

## 🎯 **Clean & Organized**

All unnecessary debug files, test files, and unused PHP scripts have been removed. The project now contains only the essential files for your 5-table BookBazaar system with Buy Now functionality.

**Total Files:** ~15-20 core files (down from 25+ with debug files)
**Database Tables:** 7 tables (including buy_now_orders)
**Functionality:** Complete authentication + Buy Now system
