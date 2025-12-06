# Laravel Admin & User Dashboard Application

This is a **Laravel 12** application with **Inertia.js + React** for frontend rendering. The app supports:

* Authentication
* Two user roles: **Admin** and **User**
* Role-based dashboards
* Admin can view user dashboards
* Category CRUD with **nested n-level categories**
* Admin dashboard shows nested categories in a **tree view**

## Features

1. User authentication (login/register)
2. Role-based access control
3. Admin panel to **list all users**
4. Separate dashboards for **Admin** and **User**
5. Admin can view any **User dashboard**
6. **Category CRUD** with nested categories
7. **Tree view** for categories on admin dashboard
8. Inertia.js + React frontend
9. Seeders for initial data (users)
10. Proper migrations and relationships

## Installation

### Prerequisites
* PHP >= 8.2
* Composer
* Node.js & npm 
* MySQL or PostgreSQL or sqlite

### Steps

1. **Clone the repository**
`
[git clone https://github.com/yourusername/laravel-admin-dashboard.git](https://github.com/msaShahid/Laravel-Admin-User-Dashboard-Application.git)
cd Laravel-Admin-User-Dashboard-Application
`

2. **Install PHP dependencies**
`
composer install
`

3. **Install Node dependencies**
`
npm install
`

4. **Copy `.env` file and configure database**
`
cp .env.example .env
`
Update `.env`:

.env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_db_user
DB_PASSWORD=your_db_password
`

5. **Generate application key**
`
php artisan key:generate
`
6. **Run migrations**
`
php artisan migrate
`
7. **Seed the database**
`
php artisan db:seed
`
> This creates default admin and users.

8. **Compile assets**
`
npm run dev
`

9. **Serve the application**
`
php artisan serve
`
Open http://127.0.0.1:8000 in your browser.

## Default Credentials

| Role  | Email           | Password    |
| ----- | ----------------| ----------- |
| Admin | admin@admin.com | password123 |
| User  | user@user.com   | password123 |

## Database Structure

### Users Table

| Column     | Type      | Description         |
| ---------- | --------- | ------------------- |
| id         | int       | Primary key         |
| name       | string    | User's name         |
| email      | string    | User's email        |
| password   | string    | Hashed password     |
| role       | string    | admin or user       |
| created_at | timestamp | Record created time |
| updated_at | timestamp | Record updated time |

### Categories Table

| Column     | Type      | Description                                           |
| ---------- | --------- | ----------------------------------------------------- |
| id         | int       | Primary key                                           |
| name       | string    | Category name                                         |
| parent_id  | int       | References parent id for nested categories (nullable) |
| created_at | timestamp | Record created time                                   |
| updated_at | timestamp | Record updated time                                   |

> Categories support **n-level nesting**.

## Admin Features
* List all users
* View **User dashboards**
* Create / Read / Update / Delete **categories**
* Nested categories tree view on dashboard

## User Features

* View own dashboard
* Cannot access admin pages
* Unauthorized access redirects to **Unauthorized page**

## Middleware & Access Control

* Admin routes protected with AdminMiddleware
* Unauthorized users see the Unauthorized page with a back button to dashboard

## Optimization & Clearing Cache

* After installing the application, you can clear caches and optimize Laravel using the following commands:

* php artisan optimize:clear
* php artisan cache:clear
* php artisan view:clear
* php artisan route:clear
* php artisan config:clear

