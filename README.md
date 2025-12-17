# Sinus Galvalum Management System

[![Laravel](https://img.shields.io/badge/Laravel-9.19-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![PHP](https://img.shields.io/badge/PHP-8.0+-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://www.php.net)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

## 📄 Product Overview

**Sinus Galvalum Management System** is a robust, enterprise-grade web application designed to streamline operations for galvalum and construction material businesses. It integrates **Point of Sale (POS)** capabilities with comprehensive **Project Management** and **Financial Analytics**, bridging the gap between front-line sales and back-office administration.

Built on the powerful **Laravel** framework, this system provides a secure, multi-role environment that empowers owners with real-time insights while offering cashiers a seamless transaction experience.

---

## 🎯 Goals & Objectives

Our primary mission is to digitize and optimize the operational workflow.

* **📈 Maximize Operational Efficiency**: Automate manual tracking of sales, inventory, and expenses to reduce human error.
* **🧠 Real-Time Business Intelligence**: Provide instant access to daily, monthly, and yearly financial performance metrics.
* **🔐 Secure Role-Based Access**: Ensure data integrity by strictly defining access levels for Admins (Owners) and Staff (Cashiers).
* **🏗️ End-to-End Project Tracking**: Monitor project lifecycle costs and expenses to ensure profitability on every job.

---

## 🚀 Key Features

### 👑 Admin Portal (Owner)

*Complete control tower for business management.*

* **📊 Executive Dashboard**: Visual charts and graphs for Yearly, Monthly, and Daily revenue trends.
* **🏪 Multi-Store Management**: Manage inventory and performance across multiple physical store locations.
* **📦 Inventory Control**: Centralized product management, flow tracking, and stock adjustments.
* **🏗️ Project Management**: granular tracking of projects, including specific expense logging and total cost analysis.
* **👥 User Management**: Full control over user accounts, including Cashiers and Admin staff.
* **💰 Financials**:
  * **Transaction History**: Detailed logs of all sales with date and store filtering.
  * **Expense Tracking**: Monitor asset spending and operational costs.
  * **Credit/Receivables**: Track customer credits and outstanding balances.
* **🤝 Customer & Relationship Management**: Database of customers and suppliers.

### 🛒 Cashier Portal (Staff)

*Optimized for speed and accuracy at the checkout.*

* **⚡ Rapid Point of Sale**: Fast and intuitive cart system for adding products and processing sales.
* **🧾 Invoicing**: Auto-generation of professional invoices for every transaction.
* **👥 Customer Handling**: Quick lookup and registration of new customers during checkout.
* **📝 Transaction Management**: View and manage daily transactions, editable cart amounts, and return processing (if authorized).

---

## 🛠️ Technical Stack

* **Backend Framework**: Laravel 9.x
* **Language**: PHP 8.0+
* **Database**: MySQL
* **Frontend**: Blade Templates, JavaScript, CSS
* **Dependency Manager**: Composer

---

## ⚙️ Installation & Setup Guide

Follow these steps to set up the project on your local machine.

### Prerequisites

* PHP >= 8.0
* Composer
* MySQL

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/sinus-galvalum.git
cd sinus-galvalum
```

### Step 2: Install Dependencies

```bash
composer install
npm install
```

### Step 3: Configure Environment

Copy the example environment file and update your database credentials.

```bash
cp .env.example .env
```

Open `.env` and set your database connection:

```ini
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### Step 4: Generate App Key

```bash
php artisan key:generate
```

### Step 5: Run Migrations & Seeders

Set up the database tables and initial data.

```bash
php artisan migrate --seed
```

### Step 6: Start the Server

```bash
php artisan serve
```

Access the application at `http://localhost:8000`.

---

## 🔒 Security

* **Authentication**: Secure login system with `RedirectIfAuthenticated` middleware.
* **Authorization**: Role-based middleware (`auth:admin`, `auth:cashier`, `admin-access`) prevents unauthorized access to sensitive modules.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

&copy; 2025 Sinus Galvalum. All Rights Reserved.
