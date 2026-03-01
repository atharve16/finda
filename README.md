# 🚀 Service Management System (JWT Based)

A full-stack **Service Management System** built as part of the **Full
Stack Development Internship Technical Assignment**.

This project demonstrates secure authentication using **JWT**, password
hashing with **bcrypt**, and full CRUD operations for managing services.

------------------------------------------------------------------------

## 📌 Project Overview

The application allows users to:

-   Register an account
-   Login securely using JWT authentication
-   Add new services
-   View their own services
-   Edit existing services
-   Delete services

Each user can only access and manage **their own services**, ensuring
secure data handling.

------------------------------------------------------------------------

## 🧰 Tech Stack

### Frontend

-   HTML5
-   CSS3
-   Vanilla JavaScript
-   TailwindCSS (UI Styling)

### Backend

-   Node.js
-   Express.js

### Database

-   MySQL

### Authentication & Security

-   JSON Web Token (JWT)
-   bcrypt (Password Hashing)

------------------------------------------------------------------------

## ✨ Features

✅ Secure User Registration\
✅ JWT-based Login Authentication\
✅ Protected API Routes\
✅ Add / Edit / Delete Services\
✅ Responsive Dashboard UI\
✅ Glassmorphism Modern Design\
✅ User-specific data access

------------------------------------------------------------------------

## 🗂️ Project Structure

    project-root/
    │
    ├── frontend/
    │   ├── index.html
    │   ├── pages/
    │   │   ├── login.html
    │   │   ├── register.html
    │   │   └── dashboard.html
    │   └── js/
    │       ├── api.js
    │       ├── auth.js
    │       ├── authGuard.js
    │       └── services.js
    │
    ├── backend/
    │   ├── server.js
    │   ├── routes/
    │   ├── controllers/
    │   ├── middleware/
    │   └── config/
    │
    ├── database.sql
    └── README.md

------------------------------------------------------------------------

## 🔐 Authentication Flow

1.  User registers with name, email, and password.
2.  Password is hashed using **bcrypt** before storing in MySQL.
3.  User logs in using credentials.
4.  Server generates a **JWT token**.
5.  Token is stored in browser `localStorage`.
6.  All protected routes require token verification.

------------------------------------------------------------------------

## 🗄️ Database Schema

### Users Table

  Field        Type
  ------------ ------------------
  id           INT (PK)
  name         VARCHAR
  email        VARCHAR (Unique)
  password     VARCHAR
  created_at   TIMESTAMP

### Services Table

  Field         Type
  ------------- -----------
  id            INT (PK)
  title         VARCHAR
  description   TEXT
  price         DECIMAL
  user_id       INT (FK)
  created_at    TIMESTAMP

------------------------------------------------------------------------

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

``` bash
git clone <your-repo-link>
cd service-management-system
```

------------------------------------------------------------------------

### 2️⃣ Backend Setup

Install dependencies:

``` bash
npm install
```

Create `.env` file:

    PORT=5000
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=your_password
    DB_NAME=service_db
    JWT_SECRET=your_secret_key

Run backend server:

``` bash
npm start
```

------------------------------------------------------------------------

### 3️⃣ Database Setup

1.  Open MySQL.
2.  Create database:

``` sql
CREATE DATABASE service_db;
```

3.  Import the provided `database.sql` file.

------------------------------------------------------------------------

### 4️⃣ Frontend Setup

Simply open:

    index.html

in your browser.

------------------------------------------------------------------------

## 🧪 API Endpoints

### Authentication

  Method   Endpoint    Description
  -------- ----------- ---------------------
  POST     /register   Create new user
  POST     /login      Login & receive JWT

### Services (Protected)

  Method   Endpoint        Description
  -------- --------------- -------------------
  GET      /services       Get user services
  POST     /services       Add service
  PUT      /services/:id   Update service
  DELETE   /services/:id   Delete service

------------------------------------------------------------------------

## 🔒 Security Practices

-   Password hashing using bcrypt
-   JWT token verification middleware
-   Protected routes
-   User-specific data filtering
-   Environment variables for secrets

------------------------------------------------------------------------

## 📸 Screenshots (Optional)

Add screenshots or demo video here for better presentation.

------------------------------------------------------------------------

## 📈 Evaluation Criteria Covered

✔ JWT Implementation\
✔ Secure Password Storage\
✔ Clean Code Structure\
✔ CRUD Operations\
✔ Frontend-Backend Integration\
✔ Responsive UI Design

------------------------------------------------------------------------

## 👨‍💻 Author

**Atharve Agrawal**\
Full Stack Developer (Internship Assignment)

------------------------------------------------------------------------

## ⭐ Notes

This project was built as part of a technical evaluation to demonstrate
full-stack development skills including authentication, API development,
database integration, and modern UI design.

------------------------------------------------------------------------

💡 *Thank you for reviewing this project!*
